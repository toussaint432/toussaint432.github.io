/* =========================================================
   Jiwu — base de connaissances sur Toussaint GOMIS
   Source : CV, mémoire de Master, attestations, fiche de formation.
   Rien d'inventé : ce qui n'est pas ici, Jiwu ne l'affirme pas.
   ========================================================= */
(function () {
'use strict';

/* ---------- Fiche de faits (sert aussi de contexte au mode IA) ---------- */
const FACTS = `
IDENTITÉ
- Toussaint GOMIS, ingénieur en Systèmes d'Information, basé à Dakar (Sénégal). Originaire de Bignona, en Casamance.
- Titre : développeur full-stack (web & mobile), DevSecOps et Data Analyst.
- Profil (ses mots) : passionné et polyvalent, il conçoit et déploie des solutions logicielles complètes, du front-end au back-end en passant par les bases de données. Il intègre les bonnes pratiques de programmation, l'intelligence artificielle et l'analyse de données pour créer des applications performantes, fiables et évolutives. Curieux et rigoureux, il maîtrise les frameworks modernes et les environnements cloud, et transforme les besoins métiers en solutions concrètes et innovantes. Il s'intéresse à l'impact socio-économique des technologies et à l'optimisation des systèmes d'information, avec une vision transversale appliquée à la santé, à l'agriculture et au numérique.
- Langues : français courant (oral et écrit) ; anglais technique (lecture de documentation, communication professionnelle).
- Disponibilité : poste à temps plein, mission ou collaboration, à Dakar ou à distance.

CONTACT
- Email : toussaint.gomis@uadb.edu.sn
- Téléphones : +221 77 758 28 71 et +221 76 184 89 48
- GitHub : github.com/toussaint432
- LinkedIn : linkedin.com/in/toussaint-gomis-068097318

FORMATION
- Master en Systèmes d'Information (SI), Université Alioune Diop de Bambey (UADB), UFR SATIC, 2024–2026. Master professionnel, 120 crédits, 4 semestres. Enseignements : programmation avancée, méthodologies de développement, POO avancée, IA, traitement et analyse de données, technologies cloud, virtualisation, frameworks front-end et back-end, architecture orientée services, développement ERP, administration et bases de données réparties, administration systèmes et réseaux, IoT, sécurité, applications d'entreprise, systèmes répartis, algorithmique et complexité, développement mobile, DevOps et versioning, web avancé, management de la sécurité, gestion de projet, audit et pentesting, sécurité logicielle, business intelligence, NLP, NoSQL et Big Data, deep learning, veille technologique, stage.
- Licence en Développement et Administration d'Applications (D2A), UADB, 2021–2024, mention Assez-Bien.
- Baccalauréat série scientifique, Lycée Seydina Limamou Laye, Guédiawaye, 2020.
- Formation intensive DevOps & DevSecOps, DevNest Academy, du 1er juillet au 30 septembre 2026 (12 semaines, 100 % en ligne). Compétences attestées : Agile & Scrum, Git & GitHub, Docker, Jenkins, CI/CD, DevSecOps. Contenu : secret scanning (Gitleaks), SAST (SonarQube, quality gate), SCA et IaC (Trivy), gestion des secrets (HashiCorp Vault), DAST (OWASP ZAP), sur le projet fil rouge « Gestion Employé ». Formateurs : Madické Diop et Mohamed Lamine Mbengue. Attestation n° DNA-2026-007, délivrée à Dakar le 18 novembre 2026.

UNIVERSITÉ ALIOUNE DIOP DE BAMBEY (UADB)
- Ses deux diplômes ont été obtenus à l'UFR Sciences Appliquées et Technologies de l'Information et de la Communication (SATIC), Département TIC. Site de l'UFR : uadb.edu.sn/ufr-instituts/ufr-sciences-appliquees-et-technologies-de-linformation-et-de-la-communication
- Devise de l'UADB : « L'Excellence est ma constance, l'Éthique ma vertu ».
- Université implantée dans le Baol, en milieu rural ; recherche centrée sur les préoccupations des populations locales ; formations à orientation professionnalisante, système LMD dès la création.
- Parrain : Alioune DIOP (Saint-Louis 1910 – Paris 1980), acteur majeur de l'émancipation des peuples noirs et promoteur des cultures africaines. Fondateur de la revue Présence Africaine (1947) et de la maison d'édition du même nom (1949), organisateur du premier Congrès des écrivains et artistes noirs à la Sorbonne (1956) et, avec Léopold Sédar Senghor, du premier Festival mondial des Arts nègres (1966). L'université porte son nom depuis 2011.

L'ISRA (STRUCTURE DU STAGE)
- Institut Sénégalais de Recherches Agricoles, institution publique de référence de la recherche agricole au Sénégal, créée en 1974.
- Missions : recherche fondamentale et appliquée ; participation à la politique nationale de développement ; valorisation des résultats de la recherche ; transfert des connaissances scientifiques et technologiques ; formation à et par la recherche.
- Vision : un institut d'excellence qui contribue à la sécurité alimentaire et à la réduction de la pauvreté, en ligne avec les Objectifs de Développement Durable.
- Valeurs : engagement, excellence, responsabilité, équité, transparence.
- Lien avec Sen Jiwu : la plateforme outille la valorisation et le transfert des semences de la recherche (G0) jusqu'au producteur (R2). Transparence → traçabilité complète des lots ; responsabilité → journal immuable et actions horodatées avec l'identité de l'auteur ; excellence → démarche Design Science Research évaluée par des tests. Sen Jiwu s'inscrit dans l'objectif de sécurité alimentaire de l'ISRA, sans qu'un impact sur la production ait été mesuré.
- Slogan évoqué : « Feeding Africa / Nourrir l'Afrique » (Banque africaine de développement, 2015).

EXPÉRIENCE — STAGE DE RECHERCHE À L'ISRA / CNRA DE BAMBEY (2025–2026)
- Institut Sénégalais de Recherches Agricoles, Centre National de Recherches Agronomiques de Bambey, en lien avec l'UPSem CL (Unité de Production de Semences de Céréales et Légumineuses).
- Maître de stage : M. Biram Biteye. Encadrants : Dr Ahmad Khoureich Ka et Dr Alla Lô.
- Collecte de terrain d'août 2025 à février 2026 : entretiens avec sélectionneurs, UPSem CL, Direction des Semences, direction scientifique ; étude des documents métier ; observation directe ; cahier des charges présenté en atelier.
- Développement de mars à septembre 2026, seul développeur, accompagné des encadrants et des acteurs.

PROJET PHARE — SEN JIWU (« Votre Semence » en wolof)
- Plateforme web de gestion intégrée et de traçabilité des semences agricoles, sujet de son mémoire de Master.
- Problème : registres papier et fichiers Excel non connectés, filiation des lots impossible à reconstituer, stocks peu visibles, statistiques difficiles, coordination insuffisante.
- Méthode de recherche : Design Science Research (Hevner, Peffers). Développement : Agile inspiré de Kanban (Trello : À faire, En cours, Tests, Terminé), Git et GitHub.
- Versions : v1 infrastructure (mars 2026) ; v2 catalogue, lots et traçabilité (avril–mai) ; v3 stocks, commandes, transferts (mai–juin) ; v4 rôle Directeur CNRA, pilotage et cartographie (juillet–septembre).
- Architecture : microservices guidés par le Domain-Driven Design, quatre contextes délimités (catalogue, lots, stocks, commandes), architecture hexagonale.
- Technologies : React 18 + TypeScript + Vite ; Java 21 + Spring Boot 3.3 + Spring Security (RBAC) ; PostgreSQL 16 (un schéma par service) + Flyway ; Apache Kafka (Confluent Platform 7.6.1) pour les événements de lots, transferts et mouvements de stock ; Keycloak 25 avec OAuth2/OIDC et PKCE ; API REST protégées par JWT ; Docker Compose avec 11 conteneurs (applicatifs, persistance, messagerie, administration, observabilité) ; cartographie Leaflet + OpenStreetMap.
- Fonctions : référentiel variétal (espèces, variétés, zones agroécologiques) ; lots avec identifiant unique ; filiation intergénérationnelle G0 → G1 → G2 → G3 → G4 → R1 → R2 avec arbre généalogique ; stocks en journal immuable ; transferts (initiation, acceptation, refus) ; commandes (flux G3 UPSem CL → multiplicateurs, flux R2 multiplicateurs → producteurs) ; pièces justificatives ; recherche multicritère ; tableaux de bord ; messagerie interne.
- 7 profils : visiteur, directeur CNRA (lecture seule, pilotage), administrateur, producteur agricole / OP, multiplicateur, agent UPSem CL, sélectionneur CNRA.
- Évaluation : tests fonctionnels sur quatre propositions de conception — centralisation des données, traçabilité des lots, dématérialisation des commandes et transferts, contrôle des accès par rôle. Prototype fonctionnel. Aucun gain de temps n'a été mesuré ; ce n'est pas un test de performance à grande échelle.

AUTRES PROJETS
- Wolof QA — LLM fine-tuné en langue wolof : fine-tuning LoRA du modèle Qwen2.5-1.5B-Instruct sur des données AfriQA (config wolof) enrichies de paires questions/réponses manuelles. Déployé en API REST (https://toussaint432-wolof-qa-api.hf.space/chat) et chatbot (https://huggingface.co/spaces/toussaint432/Toussaint-QR-Wolof). Modèle publié sur le Hub : https://huggingface.co/toussaint432/qwen-wolof-qa-lora.
- Pipeline CI/CD DevSecOps avec Jenkins (Gitleaks, SonarQube, Trivy, Docker, Vault, OWASP ZAP) sur l'application « Gestion Employé », formation DevNest.
- Prédiction du prix d'une voiture à Dakar : web scraping de 151 annonces Expat-Dakar (Audi, Toyota, Ford, BMW), nettoyage, analyse exploratoire, comparaison de 3 modèles (Régression linéaire R²=0.58, Random Forest R²=0.76, XGBoost R²=0.80). Interface Streamlit déployée. Features : Make, Model, Condition (Neuf/Venant/D'occasion/Réconditionné), Transmission, Year. Prix en F CFA.
- Système d'arrosage automatique intelligent (IoT) : irrigation avec capteurs et contrôle à distance.
- Module Odoo pour un centre de santé : gestion globale d'un établissement médical.
- Plateforme de travaux pratiques virtuels en chimie et SVT, avec modélisation 3D, pour les collégiens et lycéens du Sénégal.
- Déploiement d'un serveur web sur le cloud (Ubuntu) ; virtualisation de Windows Server 2019 avec VMware ESXi ; serveur VoIP Asterisk pour la communication gratuite sur le campus.

COMPÉTENCES
- Web & mobile : Flutter, Angular, React, Spring Boot, Laravel, programmation orientée objet, TypeScript, Java.
- IA & data : introduction à l'IA, Machine Learning, analyse de données, Deep Learning, NLP ; reporting avec Excel, Power BI, Tableau, SQL.
- Bases de données : Oracle, MySQL, PostgreSQL, MongoDB.
- Infrastructure & DevSecOps : Docker, Docker Compose, virtualisation, cloud computing, Kubernetes, GitHub, CI/CD, Jenkins, GitHub Actions, Kafka, Keycloak.
- Sécurité : concepts de cybersécurité, routage et VPN, outils SAST/SCA/DAST.
- Gestion de projet & modélisation : UML, méthodes agiles (Kanban, Scrum), DDD.
- CMS & multimédia : WordPress, Joomla, Photoshop.

ENGAGEMENT
- Président de la Cellule des Étudiants Catholiques de l'UADB (2024–2026).
- Vice-président de l'UFR Sciences Appliquées et Technologies de l'Information et de la Communication (SATIC) (2024–2025).

CENTRES D'INTÉRÊT
- Technologie et innovation : programmation, IA et leurs impacts socio-économiques.
- Santé et pharmaceutique : recherche pharmaceutique et innovations médicales.
- Lecture et recherche : études bibliques, analyse critique, recherches documentaires.
- Vie rurale et agriculture : agriculture, élevage, développement rural.
- Sports : football, natation, basket-ball.

VISION
- Mettre l'IA et les systèmes d'information au service de l'agriculture (données semencières fiables, puis modèles d'aide à la décision), de la santé (parcours de soins numérisés, sûrs, interopérables) et de l'éducation (laboratoires virtuels accessibles). Devise du portfolio : « Partir de Dakar, parler au monde. »

À NE PAS DIVULGUER
- Prétentions salariales : à discuter directement avec lui.
- Âge, date de naissance, adresse précise : non communiqués ici.

LE PORTFOLIO ET JIWU
- Portfolio en 3D (Three.js) : globe, Afrique en relief, Sénégal, lion et baobab (emblèmes des armoiries), parcours Bignona → Guédiawaye → Bambey → Dakar, Dakar de nuit. Cartes : Natural Earth.
- Jiwu est le guide du portfolio ; son nom vient de Sen Jiwu.
`.trim();

/* ---------- Moteur local : intentions et réponses ---------- */
const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9+#.\s]/g, ' ').replace(/\s+/g, ' ').trim();

const WHO = "Toussaint GOMIS est ingénieur en Systèmes d'Information, basé à Dakar et originaire de Bignona, en Casamance. Développeur full-stack (web & mobile), DevSecOps et Data Analyst, il est titulaire d'un Master en Systèmes d'Information et d'une Licence en Développement et Administration d'Applications de l'Université Alioune Diop de Bambey. Son projet phare, Sen Jiwu, est une plateforme de traçabilité des semences conçue pour l'ISRA. Il conçoit des solutions complètes, du besoin métier jusqu'au déploiement sécurisé, avec un intérêt marqué pour l'agriculture, la santé et l'éducation.";

const I = [
  { id: 'uadb', k: ['uadb', 'universite alioune diop', 'satic', 'departement tic', 'departement', 'ufr', 'devise', 'universite de bambey', 'son universite', 'campus'], a: "Toussaint a obtenu ses deux diplômes (Licence D2A puis Master SI) à l'Université Alioune Diop de Bambey, à l'UFR Sciences Appliquées et Technologies de l'Information et de la Communication (SATIC), Département TIC. Implantée en plein Baol rural, l'UADB oriente ses formations vers la professionnalisation et sa recherche vers les préoccupations des populations locales. Sa devise : « L'Excellence est ma constance, l'Éthique ma vertu »." },
  { id: 'parrain', k: ['alioune diop', 'parrain', 'presence africaine', 'senghor', 'arts negres', 'nom de l universite'], a: "L'université porte le nom d'Alioune DIOP (1910–1980), né à Saint-Louis, figure majeure de l'émancipation des peuples noirs. Il fonde la revue Présence Africaine en 1947, organise le premier Congrès des écrivains et artistes noirs à la Sorbonne en 1956 et, avec Léopold Sédar Senghor, le premier Festival mondial des Arts nègres en 1966. L'Université de Bambey porte son nom depuis 2011." },
  { id: 'isra_inst', k: ['mission de l isra', 'missions', 'vision de l isra', 'valeurs', 'institut senegalais', 'recherche agricole', 'securite alimentaire', 'nourrir l afrique', 'feeding africa', 'odd', 'c est quoi l isra', 'qu est ce que l isra'], a: "L'ISRA (Institut Sénégalais de Recherches Agricoles), créé en 1974, est l'institution publique de référence de la recherche agricole au Sénégal. Ses missions incluent la valorisation des résultats de la recherche et le transfert des connaissances ; sa vision vise la sécurité alimentaire et la réduction de la pauvreté. Sen Jiwu outille exactement ce passage « de la recherche au champ » et traduit ses valeurs en choix techniques : transparence → traçabilité des lots, responsabilité → journal immuable et actions signées, excellence → démarche de recherche évaluée." },
  { id: 'who', k: ['qui est', 'qui c est', 'presente', 'presentation', 'parle moi de lui', 'parle moi de toussaint', 'parle de lui', 'c est qui', 'cest qui', 'resume', 'en bref', 'decris', 'who is', 'tell me about'], a: WHO, w: 0.6 },
  { id: 'hire', k: ['pourquoi', 'embaucher', 'recruter', 'engager', 'atout', 'force', 'point fort', 'valeur ajoutee', 'differen', 'meilleur', 'qualite', 'avantage', 'interet de'], a: "Trois raisons de travailler avec Toussaint :\n• Il livre de bout en bout : avec Sen Jiwu, il a mené seul le terrain, la conception, le développement et l'évaluation d'une plateforme à 4 microservices.\n• Il pense sécurité dès le départ : Keycloak, OAuth2/OIDC, RBAC, et une formation DevSecOps complète (Gitleaks, SonarQube, Trivy, Vault, ZAP).\n• Il part du terrain : des mois d'entretiens et d'observation à l'ISRA avant la première ligne de code.\nIl ajoute à cela une culture data et IA, et une vraie compréhension des secteurs agricole et santé au Sénégal." },
  { id: 'senjiwu', k: ['sen jiwu', 'senjiwu', 'jiwu', 'semence', 'plateforme', 'tracabilite', 'memoire', 'projet phare'], a: "Sen Jiwu (« Votre Semence » en wolof) est la plateforme de gestion et de traçabilité des semences que Toussaint a conçue pour l'ISRA/CNRA de Bambey, sujet de son mémoire de Master. Elle centralise le catalogue variétal, les lots, les stocks, les transferts et les commandes, et reconstitue la filiation de chaque lot de G0 à R2. Architecture : 4 microservices Spring Boot (DDD), React 18, PostgreSQL 16, Kafka, Keycloak, 11 conteneurs Docker. Demandez-moi l'architecture, les rôles ou la méthode pour en savoir plus." },
  { id: 'archi', k: ['architecture', 'microservice', 'ddd', 'domain driven', 'hexagonal', 'kafka', 'keycloak', 'conteneur', 'docker compose', 'technique de sen', 'stack de sen', 'comment est construit', 'backend', 'frontend'], a: "Architecture de Sen Jiwu :\n• Frontend : React 18, TypeScript, Vite.\n• Backend : 4 microservices Java 21 / Spring Boot 3.3 (catalogue, lots, stocks, commandes), conçus en Domain-Driven Design avec une architecture hexagonale.\n• Sécurité : Keycloak 25, OAuth2/OIDC avec PKCE, API REST protégées par JWT, contrôle d'accès par rôles.\n• Données : PostgreSQL 16, un schéma par service, migrations Flyway.\n• Événements : Apache Kafka pour les lots, transferts et mouvements de stock.\n• Déploiement : Docker Compose, 11 conteneurs, avec observabilité." },
  { id: 'roles', k: ['role', 'profil utilisateur', 'acteur', 'utilisateur', 'selectionneur', 'multiplicateur', 'upsem', 'producteur', 'directeur', 'generation', 'g0', 'r2', 'filiation', 'genealog', 'lot'], a: "Sen Jiwu gère 7 profils : visiteur, directeur du CNRA (pilotage en lecture seule), administrateur, sélectionneur (lots G0 et G1), agent UPSem CL (multiplication en G2 et G3), multiplicateur agréé (G4, R1, R2) et producteur agricole / OP (commandes de semences R2). Chaque lot garde le lien vers ses parents : la généalogie G0 → G1 → G2 → G3 → G4 → R1 → R2 se parcourt en un clic." },
  { id: 'method', k: ['methode', 'methodologie', 'design science', 'dsr', 'kanban', 'agile', 'trello', 'demarche', 'terrain', 'cahier des charges', 'evalu', 'test', 'resultat', 'version'], a: "Démarche de Sen Jiwu : Design Science Research pour la recherche (identifier le problème, concevoir l'artefact, l'évaluer). Collecte de terrain d'août 2025 à février 2026 : entretiens, documents métier, observation directe, atelier de validation. Développement en Kanban (Trello, Git/GitHub) en 4 versions de mars à septembre 2026. Évaluation par tests fonctionnels sur la centralisation des données, la traçabilité des lots, la dématérialisation des commandes et transferts, et le contrôle d'accès par rôle." },
  { id: 'isra', k: ['isra', 'cnra', 'bambey', 'stage', 'experience', 'encadr', 'maitre de stage', 'biteye', 'travaille ou', 'a travaille'], a: "Toussaint a effectué son stage de recherche appliquée à l'ISRA, au CNRA de Bambey (2025–2026), avec l'UPSem CL. Maître de stage : M. Biram Biteye ; encadrants : Dr Ahmad Khoureich Ka et Dr Alla Lô. Il y a diagnostiqué la gestion semencière, rédigé le cahier des charges et développé seul la plateforme Sen Jiwu. Il a aussi réalisé de nombreux projets techniques : IA, IoT, ERP santé, cloud, VoIP." },
  { id: 'devsecops', k: ['devsecops', 'devops', 'devnest', 'jenkins', 'sonar', 'trivy', 'vault', 'zap', 'owasp', 'gitleaks', 'pipeline', 'ci cd', 'cicd', 'securite', 'cyber'], a: "Toussaint a suivi la formation intensive DevOps & DevSecOps de DevNest Academy, du 1er juillet au 30 septembre 2026 (12 semaines, en ligne ; attestation n° DNA-2026-007). Il y a construit un pipeline Jenkins qui intègre la sécurité à chaque étape : Gitleaks (secrets), SonarQube (SAST et quality gate), Trivy (dépendances, IaC, images), Docker, HashiCorp Vault (secrets) et OWASP ZAP (DAST). Côté sécurité applicative, il a mis en place Keycloak, OAuth2/OIDC et le RBAC sur Sen Jiwu." },
  { id: 'stack', k: ['competence', 'stack', 'techno', 'langage', 'framework', 'outil', 'maitrise', 'sait faire', 'skills', 'react', 'angular', 'flutter', 'spring', 'java', 'laravel', 'typescript', 'python', 'kubernetes'], a: "Compétences de Toussaint :\n• Web & mobile : React, Angular, Flutter, Spring Boot, Laravel, TypeScript, Java, POO.\n• Data & IA : Machine Learning, Deep Learning, NLP, analyse de données ; Power BI, Tableau, Excel, SQL.\n• Bases de données : PostgreSQL, Oracle, MySQL, MongoDB.\n• DevSecOps & cloud : Docker, Kubernetes, Jenkins, GitHub Actions, CI/CD, Kafka, Keycloak, virtualisation.\n• Méthodes : DDD, UML, Kanban, Scrum.\n• Aussi : WordPress, Joomla, Photoshop." },
  { id: 'wolof', k: ['wolof', 'wolof qa', 'llm', 'fine-tun', 'lora', 'qwen', 'huggingface', 'nlp wolof', 'langue', 'africaine', 'chatbot wolof', 'api wolof'], a: "Toussaint a développé Wolof QA, un LLM fine-tuné en langue wolof 🇸🇳. Modèle de base : Qwen2.5-1.5B-Instruct. Méthode : fine-tuning LoRA sur des données AfriQA (config wolof) enrichies de paires questions/réponses créées et vérifiées manuellement. Déployé en API REST (https://toussaint432-wolof-qa-api.hf.space/chat) et chatbot interactif sur Hugging Face Spaces. Le modèle est publié et réutilisable sur le Hub HuggingFace : toussaint432/qwen-wolof-qa-lora. C'est l'un des rares projets de NLP en langue wolof au Sénégal." },
  { id: 'data', k: ['ia', 'intelligence artificielle', 'machine learning', 'deep learning', 'nlp', 'data', 'donnee', 'analyst', 'power bi', 'tableau', 'bi ', 'modele'], a: "Côté data et IA : Toussaint a fine-tuné un LLM en langue wolof (Qwen2.5 + LoRA, déployé sur HuggingFace), et a aussi formé un modèle de Machine Learning qui prédit le prix d'une voiture. Pendant son Master, il a étudié l'IA, le traitement et l'analyse de données, le deep learning, le NLP, le Big Data et la business intelligence. Il produit aussi des rapports avec Power BI, Tableau, Excel et SQL. Son objectif : appliquer l'IA à l'agriculture, à la santé et à l'éducation." },
  { id: 'master', k: ['master', 'diplome', 'etude', 'formation', 'universite', 'uadb', 'alioune diop', 'satic', 'cursus', 'ecole', 'niveau'], a: "Formation de Toussaint :\n• Master en Systèmes d'Information, Université Alioune Diop de Bambey (UFR SATIC), 2024–2026.\n• Licence en Développement et Administration d'Applications (D2A), UADB, 2021–2024, mention Assez-Bien.\n• Formation intensive DevOps & DevSecOps, DevNest Academy, 2026 (12 semaines).\n• Baccalauréat scientifique, Lycée Seydina Limamou Laye de Guédiawaye, 2020." },
  { id: 'licence', k: ['licence', 'd2a', 'assez bien', 'mention'], a: "Toussaint est titulaire d'une Licence en Développement et Administration d'Applications (D2A) de l'Université Alioune Diop de Bambey, obtenue avec la mention Assez-Bien (cursus 2021–2024)." },
  { id: 'bac', k: ['bac', 'baccalaureat', 'lycee', 'guediawaye'], a: "Toussaint a obtenu son baccalauréat en série scientifique en 2020 au Lycée Seydina Limamou Laye, à Guédiawaye." },
  { id: 'projects', k: ['projet', 'realisation', 'portfolio de', 'travaux', 'a realise', 'construit'], a: "Projets de Toussaint :\n• Sen Jiwu, plateforme de traçabilité des semences pour l'ISRA (projet phare).\n• Pipeline CI/CD DevSecOps avec Jenkins.\n• Prédiction du prix d'une voiture par Machine Learning.\n• Arrosage automatique intelligent (IoT).\n• Module Odoo pour un centre de santé.\n• Travaux pratiques virtuels en chimie et SVT avec modélisation 3D.\n• Serveur web sur le cloud, virtualisation VMware ESXi, serveur VoIP Asterisk.\nLequel vous intéresse ?" },
  { id: 'iot', k: ['iot', 'arrosage', 'irrigation', 'capteur'], a: "Le système d'arrosage automatique intelligent est un projet IoT : des capteurs pilotent l'irrigation, qui se contrôle à distance. L'idée : économiser l'eau dans un contexte agricole sahélien." },
  { id: 'odoo', k: ['odoo', 'erp', 'sante', 'hopital', 'centre de sante', 'medical'], a: "Toussaint a développé un module Odoo pour la gestion globale d'un centre de santé. La santé fait partie des secteurs qu'il veut transformer par le numérique, avec l'agriculture et l'éducation." },
  { id: 'car', k: ['voiture', 'prix', 'prediction', 'automobile', 'expat', 'xgboost', 'streamlit', 'scraping'], a: "Le projet de prédiction du prix d'une voiture à Dakar : Toussaint a scrapé 151 annonces du site Expat-Dakar (Audi, Toyota, Ford, BMW), nettoyé les données (prix en F CFA, extraction et standardisation des modèles, suppression des doublons et outliers), puis comparé 3 algorithmes : Régression linéaire (R²=0.58), Random Forest (R²=0.76) et XGBoost (R²=0.80, le meilleur). Features : marque, modèle, état (Neuf/Venant/D'occasion/Réconditionné), transmission et année. Interface Streamlit déployée pour l'estimation en temps réel." },
  { id: 'edu', k: ['tp', 'travaux pratiques', 'chimie', 'svt', '3d', 'education', 'eleve', 'pedagog'], a: "La plateforme de travaux pratiques virtuels en chimie et SVT propose des manipulations en 3D aux collégiens et lycéens du Sénégal, pour rendre les sciences expérimentales accessibles sans laboratoire physique." },
  { id: 'infra', k: ['serveur', 'cloud', 'ubuntu', 'esxi', 'vmware', 'virtualisation', 'voip', 'asterisk', 'reseau', 'windows server'], a: "Côté infrastructure, Toussaint a déployé et configuré un serveur Ubuntu sur le cloud pour héberger des applications web, virtualisé Windows Server 2019 avec VMware ESXi, et mis en place un serveur VoIP Asterisk pour la communication gratuite sur le campus. Il a aussi orchestré 11 conteneurs Docker pour Sen Jiwu." },
  { id: 'contact', k: ['contact', 'joindre', 'email', 'mail', 'telephone', 'numero', 'appeler', 'ecrire', 'tel '], a: "Pour joindre Toussaint :\n• Email : toussaint.gomis@uadb.edu.sn\n• Téléphone : +221 77 758 28 71 ou +221 76 184 89 48\n• LinkedIn : linkedin.com/in/toussaint-gomis-068097318\n• GitHub : github.com/toussaint432" },
  { id: 'github', k: ['github', 'code source', 'depot', 'repo'], a: "Le GitHub de Toussaint : github.com/toussaint432." },
  { id: 'linkedin', k: ['linkedin', 'reseau professionnel'], a: "Le profil LinkedIn de Toussaint : linkedin.com/in/toussaint-gomis-068097318." },
  { id: 'dispo', k: ['disponible', 'dispo', 'quand', 'commencer', 'temps plein', 'freelance', 'mission', 'remote', 'distance', 'cdi', 'cdd', 'poste', 'cherche'], a: "Toussaint est disponible pour un poste à temps plein, une mission ou une collaboration, à Dakar ou à distance. Le plus simple pour en parler : toussaint.gomis@uadb.edu.sn ou le +221 77 758 28 71." },
  { id: 'salary', k: ['salaire', 'remuneration', 'pretention', 'combien', 'tarif', 'paye', 'tjm'], a: "Les conditions de rémunération se discutent directement avec Toussaint, selon le poste et le périmètre. Écrivez-lui à toussaint.gomis@uadb.edu.sn." },
  { id: 'where', k: ['ou habite', 'habite', 'vit ou', 'localisation', 'ville', 'dakar', 'base ou', 'senegal', 'pays'], a: "Toussaint vit et travaille à Dakar, au Sénégal. Il peut aussi collaborer à distance." },
  { id: 'origin', k: ['bignona', 'casamance', 'origine', 'ne ou', 'vient d', 'kasumay', 'diola'], a: "Toussaint est originaire de Bignona, en Casamance. Son parcours suit la carte du portfolio : Bignona, puis Guédiawaye pour le bac, Bambey pour l'université et l'ISRA, et aujourd'hui Dakar. Kasumay !" },
  { id: 'lang', k: ['langue', 'anglais', 'francais', 'english', 'parle'], a: "Toussaint parle couramment le français, à l'oral comme à l'écrit. Son anglais est technique : lecture de documentation et communication professionnelle." },
  { id: 'lead', k: ['leadership', 'engagement', 'associat', 'president', 'vice president', 'cecub', 'delegue', 'responsabilite', 'benevol'], a: "Toussaint a aussi des responsabilités associatives et étudiantes : président de la Cellule des Étudiants Catholiques de l'UADB (2024–2026) et vice-président de l'UFR SATIC (2024–2025). Une expérience utile pour coordonner, représenter et animer des équipes." },
  { id: 'hobby', k: ['loisir', 'hobby', 'interet', 'passion', 'sport', 'football', 'natation', 'basket', 'lecture', 'temps libre', 'aime'], a: "En dehors du code, Toussaint s'intéresse à la technologie et à ses impacts socio-économiques, à la santé et à la recherche pharmaceutique, à la lecture et à la recherche documentaire (dont les études bibliques), et à la vie rurale (agriculture, élevage, développement rural). Côté sport : football, natation et basket-ball." },
  { id: 'vision', k: ['vision', 'ambition', 'objectif', 'avenir', 'futur', 'demain', 'ellieg', 'ellëg', 'reve', 'but', 'projet professionnel', 'dans 5 ans'], a: "Sa vision : mettre l'IA et des systèmes d'information solides au service de ce qui compte ici. En agriculture, des données semencières fiables puis des modèles d'aide à la décision. En santé, des parcours de soins numérisés, sûrs et interopérables. En éducation, des laboratoires virtuels accessibles hors des grandes villes. « Partir de Dakar, parler au monde. »" },
  { id: 'mobile', k: ['mobile', 'android', 'ios', 'application mobile'], a: "Pour le mobile, Toussaint développe avec Flutter. Le développement d'applications mobiles faisait partie de son Master." },
  { id: 'db', k: ['base de donnee', 'bdd', 'sql', 'postgres', 'oracle', 'mysql', 'mongo', 'nosql'], a: "Toussaint travaille avec PostgreSQL (Sen Jiwu : PostgreSQL 16, un schéma par service, migrations Flyway), Oracle, MySQL et MongoDB. Son Master couvrait l'administration de bases de données, les bases réparties, le NoSQL et le Big Data." },
  { id: 'age', k: ['age', 'quel age', 'date de naissance', 'ne le', 'anniversaire', 'adresse exacte'], a: "Ces informations personnelles ne sont pas partagées sur ce portfolio. Pour toute question, vous pouvez écrire directement à Toussaint." },
  { id: 'emblems', k: ['lion', 'baobab', 'embleme', 'armoirie'], a: "Le lion et le baobab sont les emblèmes des armoiries du Sénégal : la force et l'enracinement. Toussaint s'en sert comme métaphore : un bon système d'information a des racines solides (un modèle de données juste, la sécurité dès la conception) et la force de tenir la charge." },
  { id: 'site', k: ['site', 'ce portfolio', 'three', 'comment ce', 'carte', 'globe', '3d du'], a: "Ce portfolio est rendu en 3D avec Three.js, sur des cartes réelles (Natural Earth). On y suit un voyage depuis le globe jusqu'à l'Afrique en relief, le Sénégal, le lion et le baobab, le parcours Bignona → Dakar et Dakar de nuit." },
  { id: 'jiwu', k: ['qui est jiwu', 'qui es tu', 'tu es qui', 'ton nom', 'jiwu c est', 'es tu une ia', 'robot'], a: "Je suis Jiwu, le guide de ce portfolio. Mon nom vient de Sen Jiwu, le projet phare de Toussaint. Je réponds aux questions sur son profil, ses projets, ses compétences et ses coordonnées." },
  { id: 'hello', k: ['nanga def', 'salut', 'bonjour', 'bonsoir', 'hello', 'coucou', 'salam', 'hi'], a: "Maa ngi fi rekk ! Je vais bien, merci. Je suis Jiwu : posez-moi n'importe quelle question sur Toussaint, son parcours, Sen Jiwu ou ses compétences." },
  { id: 'thanks', k: ['merci', 'jerejef', 'super', 'genial', 'top', 'parfait'], a: "Jërëjëf ! Avec plaisir. Autre chose sur Toussaint ?" }
];


/* ---------- English answers & keywords ---------- */
const WHO_EN = "Toussaint GOMIS is an Information Systems engineer based in Dakar, originally from Bignona in Casamance (Senegal). A full-stack (web & mobile) developer, DevSecOps engineer and Data Analyst, he holds a Master's in Information Systems and a Bachelor's in Application Development and Administration from Alioune Diop University of Bambey. His flagship project, Sen Jiwu, is a seed traceability platform built for ISRA, Senegal's agricultural research institute. He builds complete solutions, from the business need to secure deployment, with a strong focus on agriculture, health and education.";
const EN_A = {
  uadb: "Toussaint earned both his degrees (D2A Bachelor's, then IS Master's) at Alioune Diop University of Bambey, in the Faculty of Applied Sciences and ICT (UFR SATIC), ICT Department. Set in rural Baol, UADB focuses its programmes on employability and its research on the concerns of local communities. Its motto: “L'Excellence est ma constance, l'Éthique ma vertu” — Excellence is my constancy, Ethics my virtue.",
  parrain: "The university is named after Alioune DIOP (1910–1980), born in Saint-Louis, a major figure in the emancipation of Black peoples. He founded the journal Présence Africaine in 1947, organised the first Congress of Black Writers and Artists at the Sorbonne in 1956 and, with Léopold Sédar Senghor, the first World Festival of Black Arts in 1966. The University of Bambey has borne his name since 2011.",
  isra_inst: "ISRA (the Senegalese Agricultural Research Institute), founded in 1974, is Senegal's reference public institution for agricultural research. Its missions include putting research results to use and transferring knowledge; its vision targets food security and poverty reduction. Sen Jiwu equips exactly that journey “from research to the field” and turns ISRA's values into technical choices: transparency → lot traceability, accountability → immutable, signed actions, excellence → an evaluated research method.",
  who: WHO_EN,
  hire: "Three reasons to work with Toussaint:\n• He delivers end to end: on Sen Jiwu he single-handedly ran the field study, design, development and evaluation of a 4-microservice platform.\n• He thinks security first: Keycloak, OAuth2/OIDC, RBAC, plus a full DevSecOps programme (Gitleaks, SonarQube, Trivy, Vault, ZAP).\n• He starts from the field: months of interviews and observation at ISRA before writing a line of code.\nOn top of that: a data and AI culture, and a real understanding of agriculture and health in Senegal.",
  senjiwu: "Sen Jiwu (“Your Seed” in Wolof) is the seed management and traceability platform Toussaint designed for ISRA/CNRA Bambey as his Master's thesis. It centralises the variety catalogue, seed lots, stocks, transfers and orders, and rebuilds the lineage of every lot from G0 to R2. Architecture: 4 Spring Boot microservices (DDD), React 18, PostgreSQL 16, Kafka, Keycloak, 11 Docker containers. Ask me about its architecture, user roles or method.",
  archi: "Sen Jiwu architecture:\n• Frontend: React 18, TypeScript, Vite.\n• Backend: 4 Java 21 / Spring Boot 3.3 microservices (catalogue, lots, stocks, orders), designed with Domain-Driven Design and a hexagonal architecture.\n• Security: Keycloak 25, OAuth2/OIDC with PKCE, JWT-secured REST APIs, role-based access control.\n• Data: PostgreSQL 16, one schema per service, Flyway migrations.\n• Events: Apache Kafka for lots, transfers and stock movements.\n• Deployment: Docker Compose, 11 containers, with observability.",
  roles: "Sen Jiwu handles 7 user profiles: visitor, CNRA director (read-only oversight), administrator, breeder (G0 and G1 lots), UPSem CL agent (multiplication into G2 and G3), certified multiplier (G4, R1, R2) and farmer / producer organisation (orders of R2 seed). Every lot keeps a link to its parents, so the G0 → G1 → G2 → G3 → G4 → R1 → R2 family tree is one click away.",
  method: "Sen Jiwu's approach: Design Science Research for the research side (identify the problem, design the artefact, evaluate it). Field work from August 2025 to February 2026: interviews, business documents, direct observation, a validation workshop. Development with Kanban (Trello, Git/GitHub) in 4 releases from March to September 2026. Evaluation through functional tests on data centralisation, lot traceability, paperless orders and transfers, and role-based access.",
  isra: "Toussaint did his applied research internship at ISRA, CNRA Bambey (2025–2026), with the UPSem CL seed production unit. Internship supervisor: Mr Biram Biteye; academic supervisors: Dr Ahmad Khoureich Ka and Dr Alla Lô. He diagnosed seed management, wrote the requirements and single-handedly built the Sen Jiwu platform. He has also delivered many technical projects: AI, IoT, health ERP, cloud, VoIP.",
  devsecops: "Toussaint completed DevNest Academy's intensive DevOps & DevSecOps programme, from 1 July to 30 September 2026 (12 weeks, online; certificate no. DNA-2026-007). He built a Jenkins pipeline with security at every stage: Gitleaks (secrets), SonarQube (SAST and quality gate), Trivy (dependencies, IaC, images), Docker, HashiCorp Vault (secrets) and OWASP ZAP (DAST). On the application side he implemented Keycloak, OAuth2/OIDC and RBAC for Sen Jiwu.",
  stack: "Toussaint's skills:\n• Web & mobile: React, Angular, Flutter, Spring Boot, Laravel, TypeScript, Java, OOP.\n• Data & AI: Machine Learning, Deep Learning, NLP, data analysis; Power BI, Tableau, Excel, SQL.\n• Databases: PostgreSQL, Oracle, MySQL, MongoDB.\n• DevSecOps & cloud: Docker, Kubernetes, Jenkins, GitHub Actions, CI/CD, Kafka, Keycloak, virtualisation.\n• Methods: DDD, UML, Kanban, Scrum.\n• Also: WordPress, Joomla, Photoshop.",
  wolof: "Toussaint built Wolof QA, one of Senegal's rare NLP projects in the Wolof language 🇸🇳. He fine-tuned Qwen2.5-1.5B-Instruct with LoRA on AfriQA data (Wolof config) enriched with manually verified question/answer pairs. Deployed as a REST API (https://toussaint432-wolof-qa-api.hf.space/chat) and an interactive chatbot on Hugging Face Spaces. The model is published and reusable on the Hub: toussaint432/qwen-wolof-qa-lora.",
  data: "On data and AI: Toussaint fine-tuned a Wolof-language LLM (Qwen2.5 + LoRA, deployed on HuggingFace), and also trained a Machine Learning model that predicts car prices. During his Master's he studied AI, data processing and analysis, deep learning, NLP, Big Data and business intelligence, and he reports with Power BI, Tableau, Excel and SQL. His goal: apply AI to agriculture, health and education.",
  master: "Toussaint's education:\n• Master's in Information Systems, Alioune Diop University of Bambey (UFR SATIC), 2024–2026.\n• Bachelor's in Application Development and Administration (D2A), UADB, 2021–2024, “Assez-Bien” distinction.\n• Intensive DevOps & DevSecOps programme, DevNest Academy, 2026 (12 weeks).\n• Science baccalaureate, Lycée Seydina Limamou Laye, Guédiawaye, 2020.",
  licence: "Toussaint holds a Bachelor's in Application Development and Administration (D2A) from Alioune Diop University of Bambey, with the “Assez-Bien” distinction (2021–2024).",
  bac: "Toussaint earned his science baccalaureate in 2020 at Lycée Seydina Limamou Laye in Guédiawaye.",
  projects: "Toussaint's projects:\n• Sen Jiwu, seed traceability platform for ISRA (flagship).\n• DevSecOps CI/CD pipeline with Jenkins.\n• Car price prediction with Machine Learning.\n• Smart automatic irrigation (IoT).\n• Odoo module for a health centre.\n• Virtual chemistry and biology labs with 3D models.\n• Cloud web server, VMware ESXi virtualisation, Asterisk VoIP server.\nWhich one interests you?",
  iot: "The smart automatic irrigation system is an IoT project: sensors drive irrigation, which can be controlled remotely — saving water in a Sahelian farming context.",
  odoo: "Toussaint built an Odoo module for the end-to-end management of a health centre. Health is one of the sectors he wants to transform digitally, alongside agriculture and education.",
  car: "The Dakar car price prediction project: Toussaint scraped 151 listings from Expat-Dakar (Audi, Toyota, Ford, BMW), cleaned the data (prices in F CFA, model extraction and standardisation, duplicate and outlier removal), then compared 3 algorithms: Linear Regression (R²=0.58), Random Forest (R²=0.76) and XGBoost (R²=0.80, the winner). Features: make, model, condition (New/Imported/Used/Refurbished), transmission and year. A Streamlit interface was deployed for real-time price estimation.",
  edu: "The virtual chemistry and biology lab platform offers 3D experiments to middle- and high-school students in Senegal, making experimental science accessible without a physical lab.",
  infra: "On infrastructure, Toussaint deployed and configured an Ubuntu cloud server for web apps, virtualised Windows Server 2019 with VMware ESXi, and set up an Asterisk VoIP server for free calls on campus. He also orchestrated 11 Docker containers for Sen Jiwu.",
  contact: "To reach Toussaint:\n• Email: toussaint.gomis@uadb.edu.sn\n• Phone: +221 77 758 28 71 or +221 76 184 89 48\n• LinkedIn: linkedin.com/in/toussaint-gomis-068097318\n• GitHub: github.com/toussaint432",
  github: "Toussaint's GitHub: github.com/toussaint432.",
  linkedin: "Toussaint's LinkedIn profile: linkedin.com/in/toussaint-gomis-068097318.",
  dispo: "Toussaint is available for a full-time role, a contract or a collaboration, in Dakar or remotely. The easiest way to discuss it: toussaint.gomis@uadb.edu.sn or +221 77 758 28 71.",
  salary: "Compensation is discussed directly with Toussaint, depending on the role and scope. Write to him at toussaint.gomis@uadb.edu.sn.",
  where: "Toussaint lives and works in Dakar, Senegal, and can also collaborate remotely.",
  origin: "Toussaint is originally from Bignona, in Casamance. His path follows the portfolio's map: Bignona, then Guédiawaye for his baccalaureate, Bambey for university and ISRA, and Dakar today. Kasumay!",
  lang: "Toussaint is fluent in French, spoken and written. His English is technical: reading documentation and professional communication.",
  lead: "Toussaint also holds student and community responsibilities: President of the Catholic Students' Association at UADB (2024–2026) and Vice-president of the UFR SATIC faculty (2024–2025) — useful experience in coordinating, representing and leading teams.",
  hobby: "Outside code, Toussaint is interested in technology and its socio-economic impact, health and pharmaceutical research, reading and documentary research (including biblical studies), and rural life (farming, livestock, rural development). Sports: football, swimming and basketball.",
  vision: "His vision: put AI and solid information systems to work for what matters here. In agriculture, reliable seed data first, then decision-support models. In health, digital care pathways that are safe and interoperable. In education, virtual labs that reach beyond the big cities. “Start in Dakar, speak to the world.”",
  mobile: "For mobile, Toussaint builds with Flutter; mobile development was part of his Master's.",
  db: "Toussaint works with PostgreSQL (Sen Jiwu: PostgreSQL 16, one schema per service, Flyway migrations), Oracle, MySQL and MongoDB. His Master's covered database administration, distributed databases, NoSQL and Big Data.",
  age: "Those personal details are not shared on this portfolio. For any question, feel free to write to Toussaint directly.",
  emblems: "The lion and the baobab are the emblems on Senegal's coat of arms: strength and deep roots. Toussaint uses them as a metaphor — a good information system has solid roots (the right data model, security by design) and the strength to carry the load.",
  site: "This portfolio is rendered in 3D with Three.js on real maps (Natural Earth): a journey from the globe to Africa in relief, Senegal, the lion and the baobab, the Bignona → Dakar path and Dakar by night.",
  jiwu: "I'm Jiwu, this portfolio's guide. My name comes from Sen Jiwu, Toussaint's flagship project. I answer questions about his profile, projects, skills and contact details.",
  hello: "Maa ngi fi rekk — I'm doing well, thank you! I'm Jiwu: ask me anything about Toussaint, his path, Sen Jiwu or his skills.",
  thanks: "Jërëjëf — thank you! Anything else about Toussaint?"
};
const EN_K = {
  uadb: ['uadb', 'alioune diop university', 'his university', 'which university', 'faculty', 'satic', 'motto', 'campus'],
  parrain: ['alioune diop', 'namesake', 'presence africaine', 'senghor', 'black arts'],
  isra_inst: ['isra mission', 'what is isra', 'isra vision', 'isra values', 'research institute', 'food security', 'feeding africa', 'sdg'],
  who: ['who is', 'who s', 'tell me about', 'introduce', 'about him', 'summary', 'describe him', 'background'],
  hire: ['why hire', 'why should', 'hire', 'recruit', 'strength', 'strong point', 'stand out', 'value', 'best', 'advantage'],
  senjiwu: ['seed', 'thesis', 'flagship', 'platform', 'traceability'],
  archi: ['architecture', 'microservice', 'how is it built', 'tech stack of'],
  roles: ['role', 'user', 'breeder', 'multiplier', 'farmer', 'generation', 'lineage', 'lot'],
  method: ['method', 'approach', 'process', 'requirements', 'evaluat', 'test', 'result', 'release'],
  isra: ['internship', 'experience', 'supervisor', 'worked', 'work experience', 'job'],
  devsecops: ['security', 'pipeline', 'devops', 'devsecops'],
  stack: ['skill', 'stack', 'technolog', 'language', 'framework', 'tool', 'know', 'expertise'],
  wolof: ['wolof', 'wolof qa', 'llm', 'fine-tun', 'lora', 'qwen', 'huggingface', 'nlp', 'language model', 'african language'],
  data: ['ai', 'artificial intelligence', 'machine learning', 'data', 'analyst', 'model'],
  master: ['master', 'degree', 'education', 'study', 'studied', 'university', 'school', 'graduate', 'qualification'],
  licence: ['bachelor', 'licence', 'honours', 'distinction', 'grade'],
  bac: ['baccalaureate', 'high school', 'bac'],
  projects: ['project', 'portfolio work', 'built', 'achievement', 'work'],
  iot: ['iot', 'irrigation', 'sensor', 'watering'],
  odoo: ['odoo', 'erp', 'health', 'hospital', 'medical', 'clinic'],
  car: ['car', 'vehicle', 'price', 'prediction'],
  edu: ['lab', 'chemistry', 'biology', 'education', 'student', 'teaching'],
  infra: ['server', 'cloud', 'ubuntu', 'esxi', 'vmware', 'virtualisation', 'virtualization', 'voip', 'asterisk', 'network'],
  contact: ['contact', 'reach', 'email', 'phone', 'number', 'call', 'write to'],
  github: ['github', 'source code', 'repo'],
  linkedin: ['linkedin'],
  dispo: ['available', 'availability', 'start', 'full time', 'full-time', 'freelance', 'contract', 'remote', 'relocat', 'looking for', 'open to'],
  salary: ['salary', 'pay', 'rate', 'compensation', 'how much', 'expectation'],
  where: ['where does he live', 'live', 'based', 'location', 'city', 'country'],
  origin: ['from', 'origin', 'born', 'hometown', 'casamance', 'bignona'],
  lang: ['speak', 'english', 'french', 'language'],
  lead: ['leadership', 'volunteer', 'president', 'community', 'association'],
  hobby: ['hobby', 'hobbies', 'interest', 'passion', 'sport', 'free time', 'like'],
  vision: ['vision', 'ambition', 'goal', 'future', 'dream', 'plan', 'in 5 years'],
  mobile: ['mobile', 'android', 'ios', 'app'],
  db: ['database', 'sql', 'postgres', 'oracle', 'mysql', 'mongo', 'nosql'],
  age: ['age', 'how old', 'birthday', 'date of birth', 'address'],
  emblems: ['lion', 'baobab', 'emblem', 'coat of arms'],
  site: ['this site', 'this portfolio', 'website', 'globe', 'map', 'three'],
  jiwu: ['who are you', 'your name', 'are you an ai', 'are you a bot', 'what are you'],
  hello: ['hi', 'hello', 'hey', 'good morning', 'good evening'],
  thanks: ['thanks', 'thank you', 'great', 'awesome', 'cool']
};

function score(qn, intent, extra) {
  let s = 0;
  for (const k of intent.k.concat(extra || [])) {
    const kn = norm(k);
    if (!kn) continue;
    const esc = kn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(^|\\s)' + esc + (kn.length <= 3 ? '(\\s|$)' : ''));
    if (re.test(qn)) s += 1 + Math.min(kn.length, 14) / 7;
  }
  return s * (intent.w || 1);
}

let last = null;
function answerLocal(q, lang) {
  const en = lang === 'en';
  const A = i => (en && EN_A[i.id]) || i.a;
  const W = en ? WHO_EN : WHO;
  const qn = norm(q);
  if (!qn) return W;
  let ranked = I.map(i => ({ i, s: score(qn, i, EN_K[i.id]) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  // a precise Sen Jiwu sub-topic beats the generic Sen Jiwu summary
  if (ranked.some(x => ['archi', 'roles', 'method'].includes(x.i.id))) ranked = ranked.filter(x => x.i.id !== 'senjiwu');
  if (!ranked.length) {
    if (last && /^(et|plus|encore|detail|pourquoi|comment|and|more|why|how)/.test(qn)) return A(I.find(i => i.id === last));
    return W + (en ? "\n\nYou can also ask me about: Sen Jiwu, its architecture, his skills, degrees, DevSecOps training, projects, vision or contact details." : "\n\nVous pouvez aussi me demander : Sen Jiwu, son architecture, ses compétences, ses diplômes, la formation DevSecOps, ses projets, sa vision ou ses coordonnées.");
  }
  const top = ranked[0]; last = top.i.id;
  const second = ranked[1];
  if (second && second.s >= top.s * 0.9 && top.i.id !== 'who' && second.i.id !== 'who' && top.i.id !== 'hello') return A(top.i) + '\n\n' + A(second.i);
  return A(top.i);
}

const RULES = `Tu es Jiwu, le guide du portfolio de Toussaint GOMIS. Tu réponds aux visiteurs (souvent des recruteurs) à propos de Toussaint.
Règles :
- Réponds en français (ou dans la langue du visiteur s'il écrit dans une autre langue), en parlant de Toussaint à la troisième personne.
- Appuie-toi UNIQUEMENT sur la fiche ci-dessous. N'invente aucun fait, chiffre, employeur, date ou compétence. Si l'information n'y est pas, dis-le simplement et propose de contacter Toussaint (toussaint.gomis@uadb.edu.sn).
- Ne donne jamais d'avis sur un salaire, ni l'âge ou la date de naissance : renvoie vers Toussaint.
- Sois chaleureux et professionnel, concis (3 à 6 phrases, ou une courte liste à puces « • »). Pas de Markdown (ni astérisques, ni titres).
- Tu peux glisser un mot de wolof avec sa traduction, sans en abuser.

FICHE DE FAITS SUR TOUSSAINT :
${FACTS}`;

window.JIWU = { FACTS, RULES, answerLocal, norm };
})();
