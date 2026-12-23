import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DIST_INDEX = path.join(DIST_DIR, 'index.html');
const VITE_BIN = path.join(ROOT_DIR, 'node_modules', 'vite', 'bin', 'vite.js');

const LANGUAGES = ['fr', 'es', 'en'];
const HOST = '127.0.0.1';
const DEFAULT_PORT = 4179;
const SERVER_TIMEOUT_MS = 20_000;
const POLL_INTERVAL_MS = 250;

function resolvePort() {
  const raw = process.env.PDF_PREVIEW_PORT;
  if (!raw) {
    return DEFAULT_PORT;
  }
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`Invalid PDF_PREVIEW_PORT value: "${raw}". Expected an integer between 1 and 65535.`);
  }
  return parsed;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function startPreviewServer(port) {
  const args = [
    VITE_BIN,
    'preview',
    '--host',
    HOST,
    '--port',
    String(port),
    '--strictPort',
  ];

  const child = spawn(process.execPath, args, {
    cwd: ROOT_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });

  const logs = { stdout: '', stderr: '' };

  child.stdout?.on('data', (chunk) => {
    logs.stdout += chunk.toString();
  });

  child.stderr?.on('data', (chunk) => {
    logs.stderr += chunk.toString();
  });

  let exitInfo = null;
  child.once('exit', (code, signal) => {
    exitInfo = { code, signal };
  });

  let spawnError = null;
  child.once('error', (err) => {
    spawnError = err;
  });

  return {
    child,
    logs,
    getExitInfo: () => exitInfo,
    getSpawnError: () => spawnError,
  };
}

async function waitForServer(url, serverHandle, timeoutMs = SERVER_TIMEOUT_MS) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    const spawnErr = serverHandle.getSpawnError();
    if (spawnErr) {
      throw new Error(`Failed to spawn vite preview: ${spawnErr.message}`);
    }

    const exitInfo = serverHandle.getExitInfo();
    if (exitInfo) {
      const stderrText = serverHandle.logs.stderr.trim();
      const stdoutText = serverHandle.logs.stdout.trim();
      const details = [
        stderrText ? `stderr:\n${stderrText}` : '',
        stdoutText ? `stdout:\n${stdoutText}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      throw new Error(
        `vite preview exited early (code=${exitInfo.code}, signal=${exitInfo.signal}) before responding at ${url}.${details ? `\n${details}` : ''}`
      );
    }

    try {
      const response = await fetch(url, {
        method: 'GET',
        signal: AbortSignal.timeout(1500),
      });
      if (response.status === 200) {
        return;
      }
    } catch {
      // Server not ready yet; retry until deadline.
    }

    await sleep(POLL_INTERVAL_MS);
  }

  const stderrText = serverHandle.logs.stderr.trim();
  const stdoutText = serverHandle.logs.stdout.trim();
  const details = [
    stderrText ? `stderr:\n${stderrText}` : '',
    stdoutText ? `stdout:\n${stdoutText}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  throw new Error(
    `Timed out after ${timeoutMs}ms waiting for vite preview at ${url}.${details ? `\n${details}` : ''}`
  );
}

async function stopPreviewServer(child) {
  if (!child || child.exitCode !== null || child.signalCode !== null) {
    return;
  }

  const waitForExit = new Promise((resolve) => {
    child.once('exit', () => resolve());
  });

  try {
    child.kill('SIGTERM');
  } catch {
    return;
  }

  const timeout = new Promise((resolve) => {
    const timer = setTimeout(() => {
      if (child.exitCode === null && child.signalCode === null) {
        try {
          child.kill('SIGKILL');
        } catch {
          // Process already exited.
        }
      }
      resolve();
    }, 3000);
    timer.unref();
  });

  await Promise.race([waitForExit, timeout]);
}

function countPdfPages(pdfBuffer) {
  const raw = pdfBuffer.toString('latin1');
  const matches = raw.match(/\/Type\s*\/Page(?!s)\b/g);
  return matches ? matches.length : 0;
}

async function generatePdfs() {
  if (!existsSync(DIST_INDEX)) {
    throw new Error(
      `Missing build output "${DIST_INDEX}". Run "npm run build" before running "npm run pdf".`
    );
  }

  if (!existsSync(VITE_BIN)) {
    throw new Error(
      `Missing Vite binary at "${VITE_BIN}". Run "npm install" first.`
    );
  }

  const port = resolvePort();
  const baseUrl = `http://${HOST}:${port}`;

  console.log(`[pdf] Starting local preview server at ${baseUrl} ...`);
  const serverHandle = startPreviewServer(port);
  let browser = null;

  try {
    await waitForServer(`${baseUrl}/`, serverHandle);
    console.log(`[pdf] Preview server ready at ${baseUrl}`);

    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    for (const lang of LANGUAGES) {
      const targetUrl = `${baseUrl}/?lang=${lang}`;
      const outputPath = path.join(DIST_DIR, `cv-${lang}.pdf`);

      console.log(`[pdf] Rendering ${lang.toUpperCase()} from ${targetUrl} ...`);
      await page.goto(targetUrl, { waitUntil: 'networkidle' });
      await page.emulateMedia({ media: 'print' });

      await page.waitForFunction(
        (expectedLang) =>
          document.documentElement.dataset.i18nReady === 'true' &&
          document.documentElement.lang === expectedLang,
        lang,
        { timeout: 10_000 }
      );

      await page.evaluate(async () => {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      });

      await page.pdf({
        path: outputPath,
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
      });

      const pdfBuffer = await readFile(outputPath);
      const pageCount = countPdfPages(pdfBuffer);
      const sizeKb = (pdfBuffer.byteLength / 1024).toFixed(1);

      console.log(
        `[pdf] Generated dist/cv-${lang}.pdf — ${pageCount} page(s), ${sizeKb} KB`
      );

      if (pageCount !== 1) {
        throw new Error(
          `PDF page count check failed for "${lang}": expected exactly 1 page, got ${pageCount} page(s) in "${outputPath}". Adjust print layout or content length to fit strictly on 1 A4 page.`
        );
      }
    }

    await context.close();
    console.log('[pdf] All 3 A4 single-page PDFs generated successfully.');
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
    await stopPreviewServer(serverHandle.child);
  }
}

generatePdfs().catch((error) => {
  console.error(`[pdf] Error: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
