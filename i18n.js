/* =========================================================
   i18n — FR (source dans le HTML) / EN
   Le wolof reste dans les deux langues.
   ========================================================= */
(function () {
'use strict';
const EN = {
  t045: 'journey <b>01 / 06</b> · yoon wi — the path',
  t049: 'journey <b>02 / 06</b> · dalal ak jàmm',
  t052: 'journey <b>03 / 06</b> · sunu senegaal',
  t056: 'journey <b>04 / 06</b> · git log --graph',
  t066: 'journey <b>06 / 06</b> · 14°41′N 17°26′W',
  t216: 'Alioune Diop University of Bambey · UFR SATIC · ICT Department · 2024 – 2026 · <a href="https://uadb.edu.sn/ufr-instituts/ufr-sciences-appliquees-et-technologies-de-linformation-et-de-la-communication">faculty website ↗</a>',
  t228: 'UADB · UFR SATIC · ICT Department · 2021 – 2024 · graduated with “Assez-Bien” distinction',
  t300: 'journey <b>05 / 06</b> · jàng — learning',
  t301: 'Bambey, <span class="grad">a university rooted in the field</span>.',
  t302: '<strong>Alioune Diop University of Bambey</strong> — Faculty of Applied Sciences and Information &amp; Communication Technologies (UFR SATIC), ICT Department. A university set in the heart of rural Baol, whose research starts from the concerns of local communities.',
  t303: 'There I completed the <strong>Bachelor’s in D2A</strong> and then the <strong>Master’s in IS</strong>: two branches of one path, merged into a field project at ISRA, in the same town.',
  t304: '“L\'Excellence est ma constance, l\'Éthique ma vertu.”<small>UADB motto — Excellence is my constancy, Ethics my virtue</small>',
  t305: '↳ The open book: <em>Présence Africaine</em>, the journal founded by Alioune DIOP, the university’s namesake.',
  t310: '~/field $ <b>isra --mission</b>',
  t311: 'From research <span class="grad">to the field</span>.',
  t312: '<strong>ISRA</strong> — the Senegalese Agricultural Research Institute, the country’s reference public institution since 1974 — is tasked with <em>putting research results to use</em> and <em>transferring knowledge</em> to those who produce.',
  t313: 'A seed bred at CNRA Bambey travels through a whole chain before it reaches the field. <strong>Sen Jiwu digitises that journey.</strong>',
  t314: 'G0–G1 · breeder', t315: 'G2–G3 · UPSem CL', t316: 'G4–R1 · multiplier', t317: 'R2 · farmer',
  t318: '“Feeding Africa” starts with traceable seeds.',
  t319: 'Sen Jiwu is part of ISRA’s food-security mission. “Feeding Africa” slogan: African Development Bank, 2015. Map: illustration of the flows.',
  t320: 'ISRA values → technical choices', t321: 'Turning an institution’s requirements into architecture.',
  t322: 'Transparency', t323: 'Full lot traceability: the G0 → R2 family tree is open to every authorised stakeholder.',
  t324: 'Accountability', t325: 'Immutable stock ledger; every action is time-stamped with its author’s identity.',
  t326: 'Excellence', t327: 'Design Science Research: an artefact designed from field work, then evaluated through functional tests.',
  t330: 'Our university’s namesake: <b>Alioune DIOP</b> (1910 – 1980)',
  t331: 'Born in Saint-Louis, he was a major figure in the emancipation of Black peoples and a tireless promoter of African cultures. He founded the journal <em>Présence Africaine</em> in 1947 and the publishing house of the same name; he organised the first Congress of Black Writers and Artists at the Sorbonne (1956) and, with Léopold Sédar Senghor, the first World Festival of Black Arts (1966). The University of Bambey has borne his name since 2011.',
  t332: 'NLP · Artificial Intelligence · 🇸🇳 Wolof',
  t333: 'Fine-tuned LLM in Wolof language — Wolof QA',
  t334: 'LoRA fine-tuning of the Qwen2.5-1.5B-Instruct model on AfriQA data (Wolof config) enriched with manually created and verified question/answer pairs. Deployed as a REST API and chatbot interface on Hugging Face Spaces.',
  t335: '🤖 Chatbot demo',
  t336: '⚡ API Swagger',
  t337: '🧠 Model Hub',

  t001: 'Profile', t002: 'Journey', t006: 'Career',
  t008: '<i></i>Available · Dakar',
  t010: 'Dakar · available · <a href="https://github.com/toussaint432">GitHub</a> · <a href="https://www.linkedin.com/in/toussaint-gomis-068097318">LinkedIn</a>',
  t014: 'Information Systems Engineer<span class="hero-sub">Full-stack developer (web &amp; mobile) · DevSecOps · Data &amp; AI</span>',
  t015: 'I design robust, secure information systems built for the realities of Africa — <em>from the seed to the data</em>, from business need to production deployment.',
  t016: 'Start the journey <span>↓</span>', t017: 'See Sen Jiwu',
  t018: 'MSc IS', t021: 'ISRA platform · 4 microservices', t023: 'DevNest · 12 weeks',
  t025: '~/toussaint $ <b>cat profile.md</b>',
  t027: 'Information Systems Engineer',
  t030: 'I am a <span class="grad">full-stack</span> developer, DevSecOps engineer and Data &amp; AI.',
  t031: '« Ma ngi tudd Toussaint » — my name is Toussaint.',
  t032: "Master's degree in Information Systems (IS)",
  t033: "Bachelor's degree in Application Development and Administration (D2A)",
  t034: 'A passionate and versatile <strong>full-stack (web &amp; mobile)</strong> developer, <strong>DevSecOps</strong> engineer and <strong>Data &amp; AI</strong>, I design and deploy complete software solutions, from front-end to back-end through databases. I combine sound programming practices, <em>artificial intelligence</em> and <em>data analysis</em> to build applications that are fast, reliable and scalable.',
  t035: 'Curious and rigorous, I master modern frameworks and cloud environments, which lets me turn business needs into concrete, innovative solutions. I am especially interested in the <strong>socio-economic impact of technology</strong> and in optimising information systems, with a cross-cutting vision applied to <strong>health</strong>, <strong>agriculture</strong> and <strong>digital</strong>.',
  t036: 'Born in <strong>Bignona</strong>, trained in <strong>Bambey</strong>, based in <strong>Dakar</strong>.',
  t040: 'Microservices · DDD · Hexagonal · Kafka', t043: 'Data &amp; AI',

  t046: 'Africa, in relief.',
  t047: 'Every country rises from the map: a continent of more than one and a half billion people where almost everything is still to be digitised — farm supply chains, care pathways, schools.',
  t048: '↳ Far to the west, one country rises higher than the others.',

  t050: 'Senegal, land of <span class="grad">Teranga</span>.',
  t051: 'Welcome to my homeland. From the river to Casamance, fourteen regions, farming sectors that feed the country — and a generation that codes.',

  t053: 'The Lion and the Baobab.',
  t054: 'The two emblems on Senegal’s coat of arms. The <strong>lion</strong>, for strength and courage. The <strong>baobab</strong>, for deep roots and longevity.',
  t055: 'That is how I design an information system: <em>deep roots</em> — the right data model, security built in from day one — and <em>the strength</em> to carry the load as usage grows.',

  t059: 'Kasumay! The roots, in Casamance.',
  t061: 'Science baccalaureate, 2020.',
  t063: "Bachelor's then Master's in IS at UADB · research internship at ISRA/CNRA.",
  t065: 'Engineer, today. The next chapter is written here.',

  t067: 'Dakar, <span class="grad">the tip of Africa</span>.',
  t068: 'The Cap-Vert peninsula and Pointe des Almadies, the westernmost point of mainland Africa. A city facing the Atlantic — and the world.',
  t069: 'This is where I build: systems that start in Dakar and speak to the rest of the continent.',
  t070: '~/projects $ <b>cat sen-jiwu/README.md</b>',
  t071: '★ Flagship project',
  t072: "Master's thesis · ISRA/CNRA Bambey · 2025–2026",
  t073: 'Sen Jiwu <span class="muted">— “Your Seed”</span>',
  t074: 'A web platform for integrated management and traceability of agricultural seeds, built for the Senegalese Agricultural Research Institute (ISRA). It follows every seed lot from the breeder all the way to the farmer.',
  t075: "Master's thesis · “Agricultural seed management platform” · 2025–2026",
  t076: 'Spring Boot<br/>microservices', t077: 'generations traced<br/>G0 → R2', t078: 'user profiles and<br/>access rights', t079: 'Docker Compose<br/>containers', t080: 'releases shipped<br/>Mar → Sept 2026',
  t081: '01 · The problem', t082: 'Scattered data',
  t083: 'Paper registers and disconnected Excel files: no way to rebuild a lot’s full lineage, poor stock visibility, statistics that are hard to produce.',
  t084: '02 · The approach', t085: 'Field work first',
  t086: 'Design Science Research: interviews with breeders, the UPSem CL seed unit and the national seed directorate, review of business documents and direct observation, then a workshop to validate the requirements.',
  t087: '03 · The solution', t088: 'A single source of truth',
  t089: 'Variety catalogue, seed lots, stocks as an immutable ledger, transfers, orders, Leaflet mapping, internal messaging and dashboards for the CNRA director.',
  t090: 'Intergenerational traceability',
  t091: 'Every lot knows its parents: the family tree is rebuilt in one click.',
  t092: 'CNRA breeder', t094: 'Certified multiplier', t102: '→ Farmer / producer organisation',
  t104: 'Domain-driven microservices',
  t105: '<b>Domain-Driven Design</b>: four bounded contexts — catalogue, lots, stocks, orders — and a hexagonal architecture in each service.',
  t106: '<b>Security</b>: Keycloak, OAuth2/OIDC with PKCE, REST APIs secured with JWT, role-based access control.',
  t107: '<b>Events</b>: Apache Kafka for lots, transfers and stock movements.',
  t108: '<b>Data</b>: PostgreSQL 16, one schema per service, versioned migrations with Flyway.',
  t109: '<b>Method</b>: Kanban on Trello, Git/GitHub, four incremental releases.',
  t110: 'Evaluation: a working prototype validated by functional tests covering data centralisation, lot traceability, paperless orders and transfers, and role-based access control.',
  t111: '~/projects $ <b>ls -la</b>',
  t112: 'Liggéey <span class="muted">— the work</span>',
  t113: 'Six more projects, from a secure pipeline to a connected device.',
  t114: 'DevNest Academy · July → September 2026',
  t115: 'DevSecOps CI/CD pipeline — “Employee Management” app',
  t116: 'Building security into every stage of a Jenkins pipeline, following the <em>shift left</em> principle: detect secrets, analyse the code, scan dependencies and images, keep secrets in a vault, and attack the deployed application.',
  t125: ‘Machine Learning · Dakar car market’, t126: ‘Car price prediction — Dakar’,
  t127: ‘Web scraping of 151 listings from Expat-Dakar (Audi, Toyota, Ford, BMW), data cleaning and exploratory analysis, then comparison of 3 models (Linear Regression, Random Forest, XGBoost). Best score: <strong>XGBoost R² = 0.80</strong>. Streamlit interface deployed for real-time estimation.’,
  t131: 'IoT · agriculture', t132: 'Smart automatic irrigation',
  t133: 'Sensor-driven irrigation, controllable remotely: saving water where it is most precious.',
  t135: 'Sensors', t136: 'Automation',
  t137: 'ERP · health', t138: 'Odoo module for a health centre',
  t139: 'End-to-end management of a medical facility within the Odoo ecosystem.',
  t143: 'Education · 3D', t144: 'Virtual chemistry and biology labs',
  t145: 'An interactive learning tool with 3D models for middle- and high-school students in Senegal.',
  t150: 'Cloud web server and virtualisation',
  t151: 'Ubuntu server configured to host web applications; Windows Server 2019 virtualised with VMware ESXi.',
  t155: 'Networks', t156: 'VoIP server with Asterisk',
  t157: 'Free calls across the university campus thanks to an IP telephony server.',
  t160: 'Networks',
  t162: 'Xam-xam <span class="muted">— knowledge</span>',
  t163: 'Technologies tagged <span class="sj">Sen Jiwu</span> were used end to end on that project.',
  t176: 'Advanced OOP', t185: 'ai/', t189: 'Data analysis', t200: 'methods/', t202: 'Hexagonal arch.',
  t208: 'Explore from the command line.',
  t209: 'Type <code>help</code>. Developers will find a few surprises.',
  t213: 'Jàng <span class="muted">— learning</span>',
  t215: "Master's in Information Systems",

  t217: 'Software engineering, cloud and virtualisation, security and audit, DevOps, business intelligence, big data, deep learning, NLP. Thesis: <strong>Sen Jiwu</strong>, at ISRA/CNRA Bambey.',
  t219: 'Intensive DevOps &amp; DevSecOps programme',
  t220: 'DevNest Academy · 1 July – 30 September 2026 · 12 weeks',
  t221: 'Agile &amp; Scrum, Git &amp; GitHub, Docker, Jenkins, CI/CD, DevSecOps (Gitleaks, SonarQube, Trivy, Vault, OWASP ZAP). Certificate no. DNA-2026-007.',
  t223: 'Applied research internship',
  t224: 'ISRA / CNRA Bambey · 2025 – 2026',
  t225: 'Diagnosis of the seed supply chain, requirements presented in a stakeholder workshop, design and development of Sen Jiwu from March to September 2026.',
  t227: "Bachelor's in Application Development and Administration",

  t229: 'Programming, databases, networks and systems, web and mobile development.',
  t231: 'Science baccalaureate',
  t233: 'Leadership &amp; community',
  t234: 'President', t235: 'Catholic Students’ Association, UADB · 2024 – 2026',
  t236: 'Vice-president', t237: 'Faculty of Applied Sciences and ICT (SATIC) · 2024 – 2025',
  t238: 'Languages', t239: 'Fluent French · Technical English',
  t240: '~/future $ <b>./ellieg --vision</b>',
  t241: 'Ëllëg <span class="muted">— tomorrow</span>',
  t242: 'AI is changing how information systems are built. My ambition is to put it to work for what matters here:',
  t243: 'Agriculture', t244: 'Reliable seed data first, then models that help anticipate demand and monitor quality.',
  t245: 'Health', t246: 'Digital care pathways that are safe and interoperable.',
  t247: 'Education', t248: 'Virtual labs and tools that reach beyond the big cities.',
  t249: '“Start in Dakar, speak to the world.”',
  t251: 'Let’s build something <span class="grad">that lasts</span>.',
  t252: 'Available for a full-time role, a contract or a collaboration — in Dakar or remotely.',
  t255: 'Copy', t256: 'phone', t257: 'Copy', t258: 'phone 2', t259: 'Copy', t262: 'Copy', t265: 'Copy', t266: 'location', t267: 'Dakar, Senegal',
  t268: '<svg viewBox="0 0 64 64"><use href="#logo"></use></svg> Jërëjëf — thank you for visiting. © 2026 Toussaint GOMIS · Made in Dakar.',
  t270: 'Maps: Natural Earth · Rendering: Three.js',
  t271: 'Ask a question',
  a001: 'Portrait of Toussaint GOMIS',
  a002: "Toussaint GOMIS holding his Master's thesis on the agricultural seed management platform",
  a003: 'Terminal command', a004: 'Portfolio guide', a005: 'Hide the bubble', a006: 'Jiwu, your guide', a007: 'Close',
  a008: 'E.g. Who is Toussaint? Why hire him?'
};

const FR = {}, FRA = {};
const ATTRS = ['placeholder', 'alt', 'aria-label', 'title'];
function capture() {
  document.querySelectorAll('[data-i18n]').forEach(el => { FR[el.dataset.i18n] = el.innerHTML; });
  ATTRS.forEach(a => document.querySelectorAll('[data-i18n-' + a + ']').forEach(el => { FRA[el.getAttribute('data-i18n-' + a)] = el.getAttribute(a); }));
}
let lang = 'fr';
const listeners = [];
function apply(l) {
  lang = l === 'en' ? 'en' : 'fr';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.dataset.i18n; const v = lang === 'en' && EN[k] !== undefined ? EN[k] : FR[k]; if (v !== undefined && el.innerHTML !== v) el.innerHTML = v; });
  ATTRS.forEach(a => document.querySelectorAll('[data-i18n-' + a + ']').forEach(el => { const k = el.getAttribute('data-i18n-' + a); const v = lang === 'en' && EN[k] !== undefined ? EN[k] : FRA[k]; if (v !== undefined) el.setAttribute(a, v); }));
  document.title = lang === 'en' ? 'Toussaint GOMIS — Information Systems Engineer' : "Toussaint GOMIS — Ingénieur en Systèmes d'Information";
  document.querySelectorAll('.lang-switch button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  try { localStorage.setItem('tg-lang', lang); } catch (e) { /* stockage indisponible */ }
  listeners.forEach(f => { try { f(lang); } catch (e) { console.error(e); } });
}
function initial() {
  let saved = null; try { saved = localStorage.getItem('tg-lang'); } catch (e) { }
  if (saved) return saved;
  return /^en\b/i.test(navigator.language || '') ? 'en' : 'fr';
}
window.I18N = {
  get lang() { return lang; },
  t: (fr, en) => lang === 'en' ? en : fr,
  onChange: f => listeners.push(f),
  set: apply,
  init() {
    capture();
    document.querySelectorAll('.lang-switch button').forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));
    apply(initial());
  }
};
})();
