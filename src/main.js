import './styles/main.css';
import './styles/print.css';
import { initI18n } from './i18n.js';
import { initScrollTheme } from './scroll-theme.js';

function bootstrap() {
  initI18n();
  initScrollTheme();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
