export const SUPPORTED_LANGS = ['fr', 'es', 'en'];
export const DEFAULT_LANG = 'fr';

const STORAGE_KEY = 'cv-lang';

export const TRANSLATIONS = {
  fr: {
    'meta.title': 'Alberto IYASE — CV Stage Ouvrier | IMT Atlantique',
    'meta.description':
      'CV d’Alberto IYASE, élève-ingénieur en 1re année à IMT Atlantique (Nantes), en recherche d’un stage ouvrier du 7 juin au 18 juillet 2027.',

    'ui.skip': 'Aller au contenu principal',
    'ui.langNav': 'Sélecteur de langue',
    'ui.secNav': 'Navigation des sections',
    'ui.pdf': 'Télécharger le PDF',
    'ui.explore': 'Parcourir le CV',
    'ui.copy': 'Copier',
    'ui.copied': 'Email copié !',
    'ui.copyErr': 'Copie impossible — sélectionnez l’adresse.',
    'ui.top': 'Haut de page',

    'nav.profil': 'Profil',
    'nav.formation': 'Formation',
    'nav.experiences': 'Expériences',
    'nav.competences': 'Compétences',
    'nav.vie': 'Vie étudiante',
    'nav.actuel': 'En ce moment',

    'profil.eyebrow': 'Stage ouvrier · 7 juin – 18 juillet 2027',
    'profil.name': 'Alberto IYASE',
    'profil.title': 'Élève-ingénieur 1re année — IMT Atlantique (Campus de Nantes)',
    'profil.stageTitle': 'Recherche de stage ouvrier (6 semaines)',
    'profil.stageMeta':
      'Du 7 juin au 18 juillet 2027 · Tous secteurs industriels, production, logistique ou terrain · Nantes, Côtes-d’Armor & France',
    'profil.stagePitch':
      'Sérieux, endurant et habitué au travail en équipe à rythme soutenu (2 saisons en restauration), je souhaite découvrir les réalités du terrain et m’investir pleinement dans un poste d’opérateur.',
    'profil.city': 'Nantes (44) & Guingamp (22)',

    'formation.title': 'Formation',
    'formation.e1.degree': 'Diplôme d’Ingénieur Généraliste (1re année)',
    'formation.e1.period': '2026 – 2029',
    'formation.e1.school': 'IMT Atlantique — Campus de Nantes',
    'formation.e1.details':
      'Tronc commun d’ingénierie générale : sciences du numérique, télécommunications, informatique, IA et ouverture industrielle.',
    'formation.e1.award':
      'Lauréat de la Fondation Georges Besse (depuis 2026) — soutien d’excellence aux élèves-ingénieurs.',

    'formation.e2.degree': 'CPGE PCSI, PSI puis PSI* — Physique et Sciences de l’Ingénieur',
    'formation.e2.period': '2023 – 2026',
    'formation.e2.school': 'Lycée Janson de Sailly — Paris',
    'formation.e2.details':
      'Sciences industrielles de l’ingénieur, physique, mathématiques, algorithmique (Python) et rigueur de travail intensive.',

    'formation.e3.degree': 'Baccalauréat Général',
    'formation.e3.period': '2023',
    'formation.e3.school': 'Lycée François Rabelais — Saint-Brieuc (Côtes-d’Armor)',
    'formation.e3.details':
      'Parcours scientifique solide préparant à l’admission en classes préparatoires aux grandes écoles (CPGE).',

    'experiences.title': 'Expériences & projets',
    'experiences.p1.title': 'Serveur saisonnier (2 étés consécutifs)',
    'experiences.p1.period': 'Étés 2023 & 2024',
    'experiences.p1.context': 'La P’tite Crêperie — Callac (Côtes-d’Armor)',
    'experiences.p1.desc':
      'Service en salle en période de forte affluence, mise en place, coordination cuisine-salle, entretien et respect des normes d’hygiène.',
    'experiences.p1.result':
      'Résultat : autonomie rapide en coup de feu, endurance debout, ponctualité et reconduction sur deux étés.',

    'experiences.p2.title': 'Projets d’ingénierie & travaux pratiques',
    'experiences.p2.period': '2024 – 2026',
    'experiences.p2.context': 'IMT Atlantique (Nantes) & CPGE PSI/PSI* (Paris)',
    'experiences.p2.desc':
      'Analyse et modélisation de systèmes industriels, mesures expérimentales en TP et projets collectifs en informatique et sciences de l’ingénieur.',
    'experiences.p2.result':
      'Résultat : démarche méthodique, travail efficace en équipe et respect strict des délais et protocoles.',

    'experiences.p3.title': 'Conception de ce CV web & PDF multilingue',
    'experiences.p3.period': 'Décembre 2026',
    'experiences.p3.context': 'Projet personnel',
    'experiences.p3.desc':
      'Création d’un CV web léger en HTML, CSS et JavaScript, couplé à un export PDF A4 propre et synchronisé en trois langues (FR, ES, EN).',
    'experiences.p3.result':
      'Résultat : support de candidature clair, rapide et lisible aussi bien sur navigateur que sur papier.',

    'experiences.p4.title': 'Membre du Conseil Régional des Jeunes (CRJ)',
    'experiences.p4.period': '2020 – 2022',
    'experiences.p4.context': 'Région Bretagne (Première – Terminale)',
    'experiences.p4.desc':
      'Participation aux sessions et groupes de travail collectifs pour porter des propositions concrètes au service des jeunes de la région.',
    'experiences.p4.result':
      'Résultat : prise de parole en public, écoute active, travail en collectif et suivi de projets jusqu’à leur présentation.',

    'skills.title': 'Compétences',
    'skills.langs.title': 'Langues',
    'skills.langs.i1': 'Français — Niveau natif (C2)',
    'skills.langs.i2': 'Espagnol — Niveau natif (C2)',
    'skills.langs.i3': 'Anglais — Niveau natif (C2)',

    'skills.field.title': 'Opérationnel & terrain',
    'skills.field.i1': 'Travail en cadence soutenue & polyvalence',
    'skills.field.i2': 'Respect des consignes, hygiène & sécurité',
    'skills.field.i3': 'Organisation de poste & rigueur d’exécution',
    'skills.field.i4': 'Accueil, relation client & coordination d’équipe',

    'skills.digital.title': 'Numérique & technique',
    'skills.digital.i1': 'Bases en cybersécurité, télécoms & IA',
    'skills.digital.i2': 'Python, HTML / CSS / JavaScript',
    'skills.digital.i3': 'Git & outils bureautiques',

    'skills.soft.title': 'Qualités',
    'skills.soft.i1': 'Esprit d’équipe (sports collectifs & terrain)',
    'skills.soft.i2': 'Ponctualité, sérieux & sens des responsabilités',
    'skills.soft.i3': 'Endurance physique & sang-froid en rush',
    'skills.soft.i4': 'Communication fluide trilingue (FR / ES / EN)',

    'vie.title': 'Vie étudiante & centres d’intérêt',
    'vie.assoc.title': 'Engagements étudiants',
    'vie.assoc.a1.role': 'Membre engagé du BDS (Bureau des Sports) — IMT Atlantique',
    'vie.assoc.a1.desc':
      'Participation à l’organisation des activités sportives, tournois et événements étudiants du campus.',
    'vie.assoc.a2.role': 'Vie associative & campus — IMT Atlantique Nantes',
    'vie.assoc.a2.desc':
      'Implication dans la logistique, l’animation et la cohésion de promotion tout au long de l’année.',

    'vie.hobbies.title': 'Sports & passions',
    'vie.hobbies.h1.name': 'Handball & Volley-ball',
    'vie.hobbies.h1.desc':
      'Sports collectifs pratiqués régulièrement : cohésion d’équipe, réactivité et persévérance.',
    'vie.hobbies.h2.name': 'Intelligence Artificielle',
    'vie.hobbies.h2.desc':
      'Intérêt actif pour les applications concrètes de l’IA, l’automatisation et les outils numériques.',

    'actuel.title': 'En ce moment',
    'actuel.label': 'Mis à jour :',
    'actuel.date': 'Décembre 2026',
    'actuel.i1':
      'Recherche active d’un stage ouvrier de 6 semaines (7 juin – 18 juillet 2027), ouvert à tout secteur industriel, logistique ou de production.',
    'actuel.i2':
      'Immersion en 1re année d’ingénieur à IMT Atlantique (Nantes) et implication au sein du BDS et de la vie étudiante.',
  },

  es: {
    'meta.title': 'Alberto IYASE — CV Prácticas de Taller | IMT Atlantique',
    'meta.description':
      'CV de Alberto IYASE, estudiante de 1.er año de ingeniería en IMT Atlantique (Nantes), en búsqueda de prácticas obreras del 7 de junio al 18 de julio de 2027.',

    'ui.skip': 'Ir al contenido principal',
    'ui.langNav': 'Selector de idioma',
    'ui.secNav': 'Navegación de secciones',
    'ui.pdf': 'Descargar PDF',
    'ui.explore': 'Ver el CV',
    'ui.copy': 'Copiar',
    'ui.copied': '¡Correo copiado!',
    'ui.copyErr': 'No se pudo copiar — seleccione la dirección.',
    'ui.top': 'Volver arriba',

    'nav.profil': 'Perfil',
    'nav.formation': 'Formación',
    'nav.experiences': 'Experiencia',
    'nav.competences': 'Competencias',
    'nav.vie': 'Vida estudiantil',
    'nav.actuel': 'Ahora mismo',

    'profil.eyebrow': 'Prácticas obreras · 7 junio – 18 julio 2027',
    'profil.name': 'Alberto IYASE',
    'profil.title': 'Estudiante de 1.er año de Ingeniería — IMT Atlantique (Campus de Nantes)',
    'profil.stageTitle': 'Búsqueda de prácticas obreras en planta o terreno (6 semanas)',
    'profil.stageMeta':
      'Del 7 de junio al 18 de julio de 2027 · Todos los sectores industriales, producción, logística o terreno · Nantes, Côtes-d’Armor y Francia',
    'profil.stagePitch':
      'Responsable, resistente y acostumbrado al trabajo en equipo a ritmo intenso (2 veranos en hostelería), busco conocer de primera mano el trabajo operativo e implicarme plenamente como operario.',
    'profil.city': 'Nantes (44) y Guingamp (22), Francia',

    'formation.title': 'Formación',
    'formation.e1.degree': 'Ingeniería Generalista (1.er año)',
    'formation.e1.period': '2026 – 2029',
    'formation.e1.school': 'IMT Atlantique — Campus de Nantes',
    'formation.e1.details':
      'Tronco común de ingeniería general: ciencias digitales, telecomunicaciones, informática, IA y cultura industrial.',
    'formation.e1.award':
      'Laureado de la Fondation Georges Besse (desde 2026) — beca de excelencia para estudiantes de ingeniería.',

    'formation.e2.degree': 'Clases Preparatorias PCSI, PSI y PSI* — Física e Ingeniería',
    'formation.e2.period': '2023 – 2026',
    'formation.e2.school': 'Lycée Janson de Sailly — París',
    'formation.e2.details':
      'Ciencias industriales de la ingeniería, física, matemáticas, programación en Python y alta exigencia de trabajo.',

    'formation.e3.degree': 'Bachillerato General (Baccalauréat Général)',
    'formation.e3.period': '2023',
    'formation.e3.school': 'Lycée François Rabelais — Saint-Brieuc (Côtes-d’Armor)',
    'formation.e3.details':
      'Base científica sólida enfocada al acceso a las clases preparatorias de grandes escuelas de ingeniería (CPGE).',

    'experiences.title': 'Experiencia y proyectos',
    'experiences.p1.title': 'Camarero de temporada (2 veranos consecutivos)',
    'experiences.p1.period': 'Veranos 2023 y 2024',
    'experiences.p1.context': 'La P’tite Crêperie — Callac (Côtes-d’Armor)',
    'experiences.p1.desc':
      'Servicio en sala en horas punta, preparación previa, coordinación cocina-sala, limpieza y cumplimiento estricto de higiene.',
    'experiences.p1.result':
      'Resultado: autonomía rápida bajo presión, resistencia física, puntualidad y renovación durante dos veranos seguidos.',

    'experiences.p2.title': 'Proyectos de ingeniería y prácticas de laboratorio',
    'experiences.p2.period': '2024 – 2026',
    'experiences.p2.context': 'IMT Atlantique (Nantes) y CPGE PSI/PSI* (París)',
    'experiences.p2.desc':
      'Análisis y modelización de sistemas industriales, ensayos experimentales y proyectos en equipo de informática e ingeniería.',
    'experiences.p2.result':
      'Resultado: método riguroso, cooperación eficaz en equipo y cumplimiento puntual de plazos y protocolos.',

    'experiences.p3.title': 'Diseño de este CV web y PDF multilingüe',
    'experiences.p3.period': 'Diciembre 2026',
    'experiences.p3.context': 'Proyecto personal',
    'experiences.p3.desc':
      'Creación de un CV web ligero en HTML, CSS y JavaScript, conectado a una exportación PDF A4 limpia y sincronizada en tres idiomas (FR, ES, EN).',
    'experiences.p3.result':
      'Resultado: presentación clara, rápida y legible tanto en navegador como en papel.',

    'experiences.p4.title': 'Miembro del Consejo Regional de Jóvenes (CRJ)',
    'experiences.p4.period': '2020 – 2022',
    'experiences.p4.context': 'Región de Bretaña (1.º – 2.º de Bachillerato)',
    'experiences.p4.desc':
      'Participación en sesiones y grupos de trabajo colectivos para elaborar propuestas concretas dirigidas a la juventud de la región.',
    'experiences.p4.result':
      'Resultado: expresión en público, escucha activa, trabajo en equipo y seguimiento de proyectos hasta su presentación.',

    'skills.title': 'Competencias',
    'skills.langs.title': 'Idiomas',
    'skills.langs.i1': 'Español — Nivel nativo (C2)',
    'skills.langs.i2': 'Francés — Nivel nativo (C2)',
    'skills.langs.i3': 'Inglés — Nivel nativo (C2)',

    'skills.field.title': 'Operativo y terreno',
    'skills.field.i1': 'Ritmo de trabajo sostenido y polivalencia',
    'skills.field.i2': 'Cumplimiento de normas, higiene y seguridad',
    'skills.field.i3': 'Organización del puesto y rigor de ejecución',
    'skills.field.i4': 'Atención al cliente y coordinación de equipo',

    'skills.digital.title': 'Digital y técnico',
    'skills.digital.i1': 'Bases en ciberseguridad, telecomunicaciones e IA',
    'skills.digital.i2': 'Python, HTML / CSS / JavaScript',
    'skills.digital.i3': 'Git y herramientas ofimáticas',

    'skills.soft.title': 'Cualidades',
    'skills.soft.i1': 'Espíritu de equipo (deportes colectivos y terreno)',
    'skills.soft.i2': 'Puntualidad, seriedad y compromiso',
    'skills.soft.i3': 'Resistencia física y calma en picos de actividad',
    'skills.soft.i4': 'Comunicación fluida trilingüe (FR / ES / EN)',

    'vie.title': 'Vida estudiantil e intereses',
    'vie.assoc.title': 'Compromiso estudiantil',
    'vie.assoc.a1.role': 'Miembro activo del BDS (Oficina de Deportes) — IMT Atlantique',
    'vie.assoc.a1.desc':
      'Colaboración en la organización de actividades deportivas, torneos y eventos estudiantiles del campus.',
    'vie.assoc.a2.role': 'Vida asociativa y campus — IMT Atlantique Nantes',
    'vie.assoc.a2.desc':
      'Participación en la logística, dinamización y cohesión estudiantil durante todo el curso.',

    'vie.hobbies.title': 'Deportes y pasiones',
    'vie.hobbies.h1.name': 'Balonmano y Voleibol',
    'vie.hobbies.h1.desc':
      'Deportes de equipo practicados con regularidad: cohesión, rapidez de reacción y constancia.',
    'vie.hobbies.h2.name': 'Inteligencia Artificial',
    'vie.hobbies.h2.desc':
      'Interés práctico por aplicaciones reales de la IA, automatización y herramientas digitales.',

    'actuel.title': 'Ahora mismo',
    'actuel.label': 'Actualizado:',
    'actuel.date': 'Diciembre 2026',
    'actuel.i1':
      'Búsqueda activa de prácticas obreras de 6 semanas (7 junio – 18 julio 2027), abierto a cualquier sector industrial, logístico o productivo.',
    'actuel.i2':
      'Primer año de ingeniería en IMT Atlantique (Nantes) y participación activa en el BDS y la vida del campus.',
  },

  en: {
    'meta.title': 'Alberto IYASE — Shop-Floor Internship Resume | IMT Atlantique',
    'meta.description':
      'Resume of Alberto IYASE, 1st-year engineering student at IMT Atlantique (Nantes, France), seeking a 6-week shop-floor internship from June 7 to July 18, 2027.',

    'ui.skip': 'Skip to main content',
    'ui.langNav': 'Language switcher',
    'ui.secNav': 'Section navigation',
    'ui.pdf': 'Download PDF',
    'ui.explore': 'Explore Resume',
    'ui.copy': 'Copy',
    'ui.copied': 'Email copied!',
    'ui.copyErr': 'Copy failed — please select the address.',
    'ui.top': 'Back to top',

    'nav.profil': 'Profile',
    'nav.formation': 'Education',
    'nav.experiences': 'Experience',
    'nav.competences': 'Skills',
    'nav.vie': 'Campus Life',
    'nav.actuel': 'Right Now',

    'profil.eyebrow': 'Shop-Floor Internship · June 7 – July 18, 2027',
    'profil.name': 'Alberto IYASE',
    'profil.title': '1st-Year Engineering Student — IMT Atlantique (Nantes Campus)',
    'profil.stageTitle': 'Seeking a Hands-On Operator / Shop-Floor Internship (6 Weeks)',
    'profil.stageMeta':
      'June 7 – July 18, 2027 · Open to all industrial, production, logistics, or field sectors · Nantes, Brittany & France',
    'profil.stagePitch':
      'Reliable, resilient, and used to fast-paced teamwork (two summers in hospitality), I want to experience day-to-day operational work firsthand and contribute fully as part of a field team.',
    'profil.city': 'Nantes & Guingamp, France',

    'formation.title': 'Education',
    'formation.e1.degree': 'M.Eng. in General Engineering (Year 1)',
    'formation.e1.period': '2026 – 2029',
    'formation.e1.school': 'IMT Atlantique — Nantes, France',
    'formation.e1.details':
      'Core engineering curriculum spanning digital systems, telecommunications, computer science, AI, and industrial fundamentals.',
    'formation.e1.award':
      'Fondation Georges Besse Laureate (since 2026) — merit fellowship for engineering students.',

    'formation.e2.degree': 'Preparatory Classes (PCSI, PSI & PSI*) — Physics & Engineering',
    'formation.e2.period': '2023 – 2026',
    'formation.e2.school': 'Lycée Janson de Sailly — Paris, France',
    'formation.e2.details':
      'Intensive training in industrial engineering sciences, physics, mathematics, and Python programming for French Grandes Écoles.',

    'formation.e3.degree': 'French General Baccalaureate (Scientific Track)',
    'formation.e3.period': '2023',
    'formation.e3.school': 'Lycée François Rabelais — Saint-Brieuc, France',
    'formation.e3.details':
      'Strong scientific foundation leading to admission into selective engineering preparatory classes (CPGE).',

    'experiences.title': 'Experience & Projects',
    'experiences.p1.title': 'Seasonal Server (2 Consecutive Summers)',
    'experiences.p1.period': 'Summers 2023 & 2024',
    'experiences.p1.context': 'La P’tite Crêperie — Callac, Brittany',
    'experiences.p1.desc':
      'High-volume table service, station prep, kitchen-to-floor coordination, cleanup, and strict adherence to hygiene procedures.',
    'experiences.p1.result':
      'Outcome: fast autonomy during peak rushes, on-foot stamina, punctuality, and re-hired for a second consecutive summer.',

    'experiences.p2.title': 'Engineering Labs & Team Coursework',
    'experiences.p2.period': '2024 – 2026',
    'experiences.p2.context': 'IMT Atlantique (Nantes) & CPGE PSI/PSI* (Paris)',
    'experiences.p2.desc':
      'Modeling industrial systems, hands-on physics and engineering lab measurements, and collaborative software/engineering assignments.',
    'experiences.p2.result':
      'Outcome: structured problem-solving, dependable team execution, and strict respect for specifications and deadlines.',

    'experiences.p3.title': 'Multilingual Web & PDF Resume Build',
    'experiences.p3.period': 'December 2026',
    'experiences.p3.context': 'Personal project',
    'experiences.p3.desc':
      'Built a lightweight HTML, CSS, and JavaScript web resume paired with a clean, synchronized single-page A4 PDF in three languages (FR, ES, EN).',
    'experiences.p3.result':
      'Outcome: clear, fast application support readable both online and in print.',

    'experiences.p4.title': 'Member, Regional Youth Council (CRJ)',
    'experiences.p4.period': '2020 – 2022',
    'experiences.p4.context': 'Brittany Region (High School Years 11–12)',
    'experiences.p4.desc':
      'Participated in plenary sessions and collaborative working groups to design concrete initiatives for regional youth.',
    'experiences.p4.result':
      'Outcome: public speaking, active listening, teamwork, and seeing group proposals through to presentation.',

    'skills.title': 'Skills',
    'skills.langs.title': 'Languages',
    'skills.langs.i1': 'English — Native (C2)',
    'skills.langs.i2': 'French — Native (C2)',
    'skills.langs.i3': 'Spanish — Native (C2)',

    'skills.field.title': 'Field & Operations',
    'skills.field.i1': 'Fast-paced teamwork & versatility',
    'skills.field.i2': 'Strict compliance with safety & hygiene rules',
    'skills.field.i3': 'Workstation organization & execution rigor',
    'skills.field.i4': 'Customer service & floor coordination',

    'skills.digital.title': 'Digital & Technical',
    'skills.digital.i1': 'Foundations in cybersecurity, telecoms & AI',
    'skills.digital.i2': 'Python, HTML / CSS / JavaScript',
    'skills.digital.i3': 'Git & office productivity tools',

    'skills.soft.title': 'Strengths',
    'skills.soft.i1': 'Team spirit (team sports & floor experience)',
    'skills.soft.i2': 'Punctuality, reliability & accountability',
    'skills.soft.i3': 'Physical stamina & composure under rush pressure',
    'skills.soft.i4': 'Native trilingual communication (EN / FR / ES)',

    'vie.title': 'Campus Life & Interests',
    'vie.assoc.title': 'Student Involvement',
    'vie.assoc.a1.role': 'Active Member, Sports Office (BDS) — IMT Atlantique',
    'vie.assoc.a1.desc':
      'Helping organize campus sports activities, tournaments, and student athletic events.',
    'vie.assoc.a2.role': 'Campus & Student Association Life — IMT Atlantique Nantes',
    'vie.assoc.a2.desc':
      'Contributing to event logistics, community initiatives, and student cohort cohesion.',

    'vie.hobbies.title': 'Sports & Interests',
    'vie.hobbies.h1.name': 'Handball & Volleyball',
    'vie.hobbies.h1.desc':
      'Regular competitive team sports: communication, quick reflexes, and collective grit.',
    'vie.hobbies.h2.name': 'Artificial Intelligence',
    'vie.hobbies.h2.desc':
      'Hands-on curiosity for practical AI workflows, automation, and modern digital tools.',

    'actuel.title': 'Right Now',
    'actuel.label': 'Updated:',
    'actuel.date': 'December 2026',
    'actuel.i1':
      'Actively seeking a 6-week shop-floor internship (June 7 – July 18, 2027), open to all industrial, production, or logistics sectors.',
    'actuel.i2':
      'Settling into Year 1 at IMT Atlantique (Nantes) while contributing to the Sports Office (BDS) and student life.',
  },
};

let currentLang = DEFAULT_LANG;
let copyTimer = null;
let ready = false;

function cleanLang(value) {
  if (!value || typeof value !== 'string') return null;
  const code = value.trim().toLowerCase().slice(0, 2);
  return SUPPORTED_LANGS.includes(code) ? code : null;
}

function getText(lang, key) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
  if (key in dict) return dict[key];
  return TRANSLATIONS[DEFAULT_LANG][key] ?? null;
}

export function detectLanguage() {
  try {
    const param = cleanLang(new URLSearchParams(window.location.search).get('lang'));
    if (param) return param;
  } catch {}
  try {
    const saved = cleanLang(window.localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch {}
  return DEFAULT_LANG;
}

export function applyLanguage(lang, { updateUrl = false } = {}) {
  const next = cleanLang(lang) || DEFAULT_LANG;
  currentLang = next;
  document.documentElement.lang = next;

  const title = getText(next, 'meta.title');
  if (title) document.title = title;

  const desc = getText(next, 'meta.description');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && desc) metaDesc.setAttribute('content', desc);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const text = getText(next, el.dataset.i18n);
    if (text !== null) el.textContent = text;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const label = getText(next, el.dataset.i18nAria);
    if (label !== null) el.setAttribute('aria-label', label);
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === next;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('.js-pdf').forEach((link) => {
    link.setAttribute('href', `./cv-${next}.pdf`);
    link.setAttribute('download', `cv-${next}.pdf`);
  });

  const copyMsg = document.getElementById('etat-copie');
  if (copyMsg) copyMsg.textContent = '';

  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {}

  if (updateUrl && window.history?.replaceState) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url.toString());
    } catch {}
  }

  document.documentElement.dataset.i18nReady = 'true';
  return next;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  try {
    area.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(area);
  }
}

export function initI18n() {
  const initial = detectLanguage();
  applyLanguage(initial);

  if (ready) return initial;
  ready = true;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang, { updateUrl: true }));
  });

  const copyBtn = document.getElementById('copier-email');
  const copyMsg = document.getElementById('etat-copie');
  if (copyBtn && copyMsg) {
    copyBtn.addEventListener('click', async () => {
      const email = (copyBtn.dataset.email || document.getElementById('email')?.textContent || '').trim();
      if (!email) return;
      const ok = await copyText(email);
      copyMsg.textContent = getText(currentLang, ok ? 'ui.copied' : 'ui.copyErr') || '';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyMsg.textContent = '';
      }, 2500);
    });
  }

  return initial;
}
