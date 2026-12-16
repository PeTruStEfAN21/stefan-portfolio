export type Lang = 'ro' | 'en';

export type ProjectCategory = 'all' | 'ai' | 'fullstack' | 'mobile-iot' | 'systems';

export type FormationId =
  | 'icosa-shell'
  | 'kalman-helix'
  | 'arch-strata'
  | 'synapse-knot'
  | 'festival-galaxy'
  | 'tensor-hypercube'
  | 'acoustic-wave'
  | 'brutalist-monolith'
  | 'tactical-court'
  | 'hex-solar-grid'
  | 'zenith-ring'
  | 'event-horizon';

export interface LocalizedText {
  ro: string;
  en: string;
}

export interface ProjectItem {
  id: string;
  flagshipIndex?: number;
  title: string;
  tagline: LocalizedText;
  period: string;
  badge: LocalizedText;
  categories: Exclude<ProjectCategory, 'all'>[];
  accent: string;
  liveUrl?: string;
  githubUrl?: string;
  metrics: { label: LocalizedText; value: string }[];
  summary: LocalizedText;
  problem: LocalizedText;
  architectureNodes: string[];
  highlights: { ro: string[]; en: string[] };
  stack: string[];
}

export interface NarrativeStage {
  index: number;
  id: string;
  code: string;
  kind: 'hero' | 'story' | 'flagship' | 'archive' | 'contact';
  alignment: 'center' | 'left' | 'right';
  formation: FormationId;
  accent: string;
  secondaryAccent: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  coreScale: number;
  telemetry: string;
  navLabel: LocalizedText;
  kicker: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  stats?: { value: string; label: LocalizedText }[];
  pills?: string[];
  projectId?: string;
}

export const PROFILE = {
  name: 'Ștefan Petru-Stoiciu',
  shortName: 'PETRU-STOICIU // SYS.26',
  email: 'stefanpetru2018@gmail.com',
  location: {
    ro: 'București, România · FMI Unibuc (CTI, Anul III)',
    en: 'Bucharest, Romania · Univ. of Bucharest CS & Engineering (Year 3)',
  },
  github: 'https://github.com/PeTruStEfAN21',
  linkedin: 'https://linkedin.com/in/stefan-petru-stoiciu-985a213b7',
  cvUrl: '/CV_Stefan_Petru_Stoiciu.pdf',
  status: {
    ro: 'DISPONIBIL PENTRU INTERNSHIP · SOFTWARE / AI / FULL-STACK',
    en: 'OPEN FOR INTERNSHIP · SOFTWARE / AI / FULL-STACK',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wavez',
    flagshipIndex: 1,
    title: 'WAVEZ — Cyber-Physical Festival Galaxy',
    tagline: {
      ro: 'Ecosistem multi-rol Web + Mobile + AI + poartă hardware RFID/ESP32 & mesh Bluetooth offline',
      en: 'Multi-role Web + Mobile + AI ecosystem + physical Arduino RFID/ESP32 gate & offline BLE mesh',
    },
    period: 'Dec 2026 · Hackstage',
    badge: {
      ro: 'LIVE + HARDWARE RFID',
      en: 'LIVE + RFID HARDWARE',
    },
    categories: ['mobile-iot', 'fullstack', 'ai'],
    accent: '#f43f5e',
    liveUrl: 'https://valuri.onrender.com',
    githubUrl: 'https://github.com/selimayann/hackstage-baietiibuni',
    metrics: [
      { value: '< 1s', label: { ro: 'Alertă RFID Poartă -> Părinte', en: 'RFID Gate -> Parent Alert' } },
      { value: '4 Roluri', label: { ro: 'Fan · Părinte · Artist · Org', en: 'Fan · Parent · Artist · Org' } },
      { value: 'WCAG 2.2', label: { ro: 'AA · Zero Trackere · Minor-Safe', en: 'AA · Zero Trackers · Minor-Safe' } },
    ],
    summary: {
      ro: 'Platformă completă dezvoltată la HACKSTAGE 2026 în care fiecare festival este o planetă conectată la un singur cont și portofel digital: combină aplicație web & APK mobil, asistent AI (Claude/Helios), hartă live a mulțimii, găsirea telefonului fără semnal prin coduri Bluetooth rotative și o poartă fizică reală cu Arduino, cititor RFID MFRC522, ESP32 și barieră laser.',
      en: 'Full ecosystem built for HACKSTAGE 2026 turning festivals into a connected galaxy under one account & smart wallet: unites Web + Mobile APK, Claude/Helios AI assistant, live crowd telemetry, zero-signal offline BLE mesh phone-finding, and a physical gate powered by Arduino, MFRC522 RFID wristbands, ESP32, and a laser barrier.',
    },
    problem: {
      ro: 'La un festival cu 30.000+ oameni, rețeaua mobilă pică lângă scena principală, experiența e fragmentată în 5 aplicații diferite, iar părinții nu știu când minorii au intrat pe poartă sau pe ce cheltuie banii.',
      en: 'At a 30,000-attendee festival, cell towers saturate near main stages, tools are split across 5 apps, and parents lack real-time entry visibility and age-safe spending controls for minors.',
    },
    architectureNodes: [
      'RFID Wristband + Laser Gate',
      'Arduino MFRC522 -> ESP32',
      'Dockerized API + Claude AI',
      'Offline Rotating BLE Mesh',
      'Web + Mobile APK Live Map',
    ],
    highlights: {
      ro: [
        'Poartă hardware fizică (Arduino + RFID MFRC522 + ESP32 + barieră laser) care notifică telefonul părintelui în ~1 secundă la intrare/ieșire.',
        'Portofel smart pe brățară cu protecție automată pentru minori (refuză pe loc produse 18+ și elimină reclamele restricționate).',
        'Protocol offline de localizare: telefoanele emit coduri Bluetooth anonime rotative recepționate de alte noduri WAVEZ fără internet.',
        'Coș unificat transparent (bilete, camping, transport, revânzare la preț corect) + asistent AI conversațional și conformitate WCAG 2.2 AA.',
      ],
      en: [
        'Physical hardware gate (Arduino + MFRC522 RFID + ESP32 + laser barrier) pushing ~1s entry/exit notifications to linked parent accounts.',
        'Minor-safe smart wristband wallet automatically blocking age-restricted purchases at POS and stripping 18+ ads.',
        'Zero-internet phone recovery using rotating anonymous Bluetooth beacons relayed peer-to-peer by nearby WAVEZ nodes and gates.',
        'Transparent all-in-one checkout, fair-cap ticket resale, live crowd congestion alerts for organizers, and WCAG 2.2 AA accessibility.',
      ],
    },
    stack: ['React / Vite', 'Mobile APK', 'Python / FastAPI', 'Arduino C++', 'ESP32 / RFID', 'Claude AI', 'Docker', 'Render'],
  },
  {
    id: 'petru-ai',
    flagshipIndex: 2,
    title: 'PetruAI — Offline Coding Agent & QLoRA Pipeline',
    tagline: {
      ro: 'Agent autonom de programare în terminal, 100% offline pe 6 GB VRAM @ 34.5 tok/s + pipeline nocturn QLoRA',
      en: 'Offline-first terminal coding agent running on 6 GB laptop VRAM @ 34.5 tok/s + nightly QLoRA fine-tuning',
    },
    period: 'Oct – Dec 2026',
    badge: {
      ro: '34.5 TOK/S · 250+ TESTE',
      en: '34.5 TOK/S · 250+ TESTS',
    },
    categories: ['ai', 'systems'],
    accent: '#38bdf8',
    githubUrl: 'https://github.com/PeTruStEfAN21/PetruAI',
    metrics: [
      { value: '34.5 tok/s', label: { ro: 'Qwen 9B GGUF pe 6 GB VRAM', en: 'Qwen 9B GGUF on 6 GB VRAM' } },
      { value: '250+', label: { ro: 'Teste Automate Pytest', en: 'Automated Pytest Assertions' } },
      { value: '15+ Unelte', label: { ro: 'JSON Schema + Auto-Repair', en: 'JSON Schema + Auto-Repair' } },
    ],
    summary: {
      ro: 'Agent local de inginerie software pentru terminal care rulează modele open-weight prin llama.cpp direct pe un GPU de laptop de 6 GB (RTX 4050). Pune întrebări de arhitectură înainte să scrie cod, editează fișiere determinist, indexează semantic codul cu FTS5 + sqlite-vec și se auto-îmbunătățește printr-un pipeline nocturn de fine-tuning QLoRA -> GGUF.',
      en: 'Local-first terminal coding agent running open-weight LLMs via llama.cpp on a 6 GB laptop GPU (RTX 4050). Enforces architectural Q&A before writing code, executes schema-repaired tools, indexes repos via hybrid FTS5 + sqlite-vec embeddings, and improves nightly through an automated QLoRA -> GGUF fine-tuning pipeline.',
    },
    problem: {
      ro: 'Agenții cloud necesită conexiune permanentă și abonamente costisitoare, iar modelele locale mici eșuează frecvent la apeluri complexe de tool-uri JSON fără un motor riguros de reparație și faze impuse.',
      en: 'Cloud coding agents require constant connectivity and paid APIs, while small local models break on malformed tool calls unless paired with deterministic phase gates and JSON repair.',
    },
    architectureNodes: [
      'REPL: DESIGN -> PLAN -> BUILD',
      'llama.cpp Server (Qwen 4B/9B/35B)',
      'JSON Tool Parser & Repairer',
      'Tree-Sitter + FTS5 + sqlite-vec',
      'Nightly QLoRA -> Eval Gate -> GGUF',
    ],
    highlights: {
      ro: [
        'Două faze impuse arhitectural: faza DESIGN (doar citire + ask_user + salvare decizii în DECISIONS.md) deblochează uneltele de scriere abia după aprobarea planului.',
        'Motor robust de tool-calling pentru modele compacte: parsare nativă + fallback <tool_call>, reparare JSON corupt, validare JSON Schema și sandbox de securitate pe căi și shell.',
        'Căutare hibridă în cod și documentație cu Tree-Sitter, SQLite FTS5 și vectori sqlite-vec generați pe CPU prin EmbeddingGemma.',
        'Benchmark complet pe 4B, 9B și 35B MoE + pipeline QLoRA pe corpus GitHub verificat după licență, cu poartă automată de evaluare înainte de promovarea în GGUF Q4_K_M.',
      ],
      en: [
        'Two enforced execution phases: DESIGN phase restricts agent to read-only inspection & ask_user prompts (logged to DECISIONS.md) before unlocking file-mutation tools.',
        'Fault-tolerant local tool calling: native + XML/fence fallback parser, malformed JSON argument repair, strict JSON Schema validation, and path/process-tree sandboxing.',
        'Hybrid code intelligence combining Tree-Sitter AST chunking, SQLite FTS5 lexical search, and CPU-offloaded EmbeddingGemma vector retrieval via sqlite-vec.',
        'Benchmarked 4B, 9B (34.5 tok/s default) & 35B MoE models; built end-to-end QLoRA fine-tuning pipeline with license filtering, deduplication, and regression eval gates.',
      ],
    },
    stack: ['Python 3.14', 'llama.cpp', 'Qwen GGUF', 'QLoRA / PyTorch', 'Tree-Sitter', 'sqlite-vec / FTS5', 'Prompt Toolkit', 'Pytest'],
  },
  {
    id: 'echo',
    flagshipIndex: 3,
    title: 'Echo — On-Device Deaf Accessibility Platform',
    tagline: {
      ro: 'Subtitrare live cu recunoașterea vorbitorului pentru ședințe fizice + detecție TFLite a sunetelor de pericol',
      en: 'Speaker-aware live captions for physical meetings + on-device TFLite danger-sound radar',
    },
    period: 'Oct 2026 · Accessibility Hackathon',
    badge: {
      ro: '745 TESTE · 0.8% FALSE ALARMS',
      en: '745 TESTS · 0.8% FALSE ALARMS',
    },
    categories: ['ai', 'mobile-iot', 'fullstack'],
    accent: '#2dd4bf',
    liveUrl: 'https://pjr-accesibility.onrender.com',
    githubUrl: 'https://github.com/PeTruStEfAN21/PJR-Accesibility',
    metrics: [
      { value: '745', label: { ro: 'Teste Automate Passing', en: 'Automated Passing Tests' } },
      { value: '0.8%', label: { ro: 'Alarme False (475 clipuri)', en: 'False Alarms (475 bg clips)' } },
      { value: '100% Local', label: { ro: 'Audio Procesat On-Device', en: 'On-Device Audio Privacy' } },
    ],
    summary: {
      ro: 'Platformă premiabilă de accesibilitate pentru persoane surde și hipoacuzice: transformă laptopul prezentatorului într-un ascultător inteligent al sălii și telefonul participantului (împerecheat instant prin QR) într-o interfață bidirecțională cu subtitrare pe roluri, coadă silențioasă de întrebări și alerte vizuale TFLite pentru sunete periculoase.',
      en: 'Live accessibility suite for deaf and hard-of-hearing participants: pairs the presenter laptop and attendee phone via QR to deliver speaker-diarized physical meeting captions, a two-way question queue with automatic answer detection, and on-device TFLite visual alerts for critical safety sounds.',
    },
    problem: {
      ro: 'Subtitrarea clasică funcționează doar la 30–60 cm de microfon sau pe apeluri video; într-o ședință fizică în sală, persoana hipoacuzică nu știe cine vorbește, când vine o întrebare din public sau cum să intervină natural.',
      en: 'Conventional live captioning fails in physical conference rooms with a front presenter and room audience: deaf attendees lose speaker identity, audience Q&A context, and an unobtrusive way to ask questions.',
    },
    architectureNodes: [
      'On-Device Mic & Speaker ID',
      'YAMNet + TFLite Danger Classifier',
      'Zero-Audio Network Boundary',
      'FastAPI Realtime Session Relay',
      'Supabase Postgres + Strict RLS',
    ],
    highlights: {
      ro: [
        'Confidențialitate prin arhitectură: tot semnalul audio și ML rulează strict pe dispozitiv (TFLite + ONNX); doar textul criptat traversează rețeaua.',
        'Clasificator neural antrenat pe embedding-uri YAMNet + date sintetizate de alarme (incendiu, sirenă, claxon, geam spart), rulat pe telefon cu doar 0.8% alarme false pe 475 mostre ambientale.',
        'Interacțiune bidirecțională în sală: buton „Vreau să întreb” cu redare TTS pe laptopul vorbitorului și detecție automată „Ți s-a răspuns”, plus sumar și action items la final.',
        'Schemă completă Supabase cu Row Level Security (conturi, companii, ședințe salvate), autentificare Google & cod email și 745 de teste automate.',
      ],
      en: [
        'Privacy-first edge ML: every audio model runs strictly on-device (TFLite + ONNX); raw audio never leaves the room hardware.',
        'Custom danger-sound classifier trained on YAMNet embeddings + synthesized alarm acoustics (fire alarm, siren, horn, breaking glass) with 0.8% false-alarm rate across 475 background clips.',
        'Two-way meeting flow: QR pairing, Speaker vs. Room diarization, tap-to-ask TTS relay, automatic "You’ve been answered" highlight, and post-meeting action items.',
        'Multi-tenant Supabase Postgres architecture with Row Level Security, Google + OTP auth, Docker deployment on Render, and 745 passing tests.',
      ],
    },
    stack: ['Flutter 3.47', 'Dart 3.11', 'FastAPI', 'PyTorch (CUDA)', 'TensorFlow Lite', 'ONNX', 'Supabase (RLS)', 'Docker'],
  },
  {
    id: 'ubc',
    flagshipIndex: 4,
    title: 'UBC.ro — Commercial Industrial Web Platform',
    tagline: {
      ro: 'Unic dezvoltator al platformei comerciale în producție pentru stație automatizată de betoane & flotă grea',
      en: 'Sole developer of the live commercial production platform for an automated concrete plant & heavy fleet',
    },
    period: 'Jul 2026 – Prezent · Producție Comercială',
    badge: {
      ro: ' ÎN PRODUCȚIE · UBC.RO',
      en: 'LIVE PRODUCTION · UBC.RO',
    },
    categories: ['fullstack'],
    accent: '#f59e0b',
    liveUrl: 'https://www.ubc.ro/',
    githubUrl: 'https://github.com/PeTruStEfAN21/SITE-UBC',
    metrics: [
      { value: '100%', label: { ro: 'Unic Dezvoltator (End-to-End)', en: 'Sole Developer (End-to-End)' } },
      { value: '0 FOUC', label: { ro: 'Sistem Dual-Theme Industrial', en: 'Zero-FOUC Dual Theme Engine' } },
      { value: 'Live B2B', label: { ro: 'Trafic Comercial Real pe ubc.ro', en: 'Real Commercial Traffic @ ubc.ro' } },
    ],
    summary: {
      ro: 'Experiență comercială freelance ca unic dezvoltator pentru Union Business Company (ubc.ro): am proiectat, securizat și lansat în producție întreaga platformă web — de la calculatorul hidraulic interactiv de volum beton și curse de autobetonieră până la panoul admin, arhitectura SCSS modulară și SEO local Schema.org.',
      en: 'Commercial freelance engagement as sole full-stack developer for Union Business Company (ubc.ro): architected, hardened, and shipped the production web platform featuring a real-time hydraulic concrete & mixer-fleet calculator, admin dashboard, modular SCSS dual-theme system, and Schema.org local SEO.',
    },
    problem: {
      ro: 'Clienții B2B și rezidențiali din construcții aveau nevoie de estimări instantanee de cubaj și transport pe șantier (inclusiv pe mobil în lumină puternică), plus un catalog clar de clase de beton C8/10–C35/45 și utilaje grele.',
      en: 'Construction contractors and residential buyers needed instant on-site concrete volume and mixer-truck fleet calculations readable in bright sunlight on mobile, alongside clear C8/10–C35/45 technical specs.',
    },
    architectureNodes: [
      'Node.js + Express Hardened Core',
      'Helmet + Rate-Limit + GeoIP',
      'Interactive Hydraulic Calculator',
      'Modular SCSS Zero-FOUC Themes',
      'Schema.org JSON-LD + Admin Panel',
    ],
    highlights: {
      ro: [
        'Calculator interactiv în timp real pentru fundații, planșee și stâlpi, cu pilon hidraulic animat și estimarea automată a numărului de curse de autobetonieră (8 m³).',
        'Arhitectură SCSS modulară cu comutare instantanee Light High-Contrast / Dark Industrial Neon și script sincron în <head> pentru zero Flash of Unstyled Content (FOUC).',
        'Securitate de producție cu Helmet HTTP headers, rate limiting anti-abuz, panou de administrare cu scurtături mobile și metadate Schema.org JSON-LD (LocalBusiness).',
      ],
      en: [
        'Real-time concrete volume calculator for foundations, slabs, and columns with animated hydraulic fill visualization and 8m³ mixer-truck trip estimation.',
        'Modular SCSS design architecture with High-Contrast Light & Industrial Dark themes engineered with synchronous head preloading for zero FOUC.',
        'Production security hardening via Helmet headers, Express rate-limiting, admin dashboard with mobile quick-actions, and Schema.org LocalBusiness JSON-LD SEO.',
      ],
    },
    stack: ['Node.js', 'Express.js', 'EJS', 'Modular SCSS', 'Helmet & Rate-Limit', 'Schema.org JSON-LD', 'Render'],
  },
  {
    id: 'sideout',
    flagshipIndex: 5,
    title: 'SIDEOUT — Tactical Volleyball Simulation Engine',
    tagline: {
      ro: 'Motor tactic 6v6 cu fizică 3D calibrată pe statistici pro (.NET 10 + Godot 4.7, evoluat din 7.000+ linii C++23)',
      en: '6v6 tactical volleyball physics & decision engine (.NET 10 + Godot 4.7, evolved from 7,000+ LoC C++23)',
    },
    period: '2025 – Dec 2026',
    badge: {
      ro: '.NET 10 + GODOT 4.7 + C++23',
      en: '.NET 10 + GODOT 4.7 + C++23',
    },
    categories: ['systems'],
    accent: '#a78bfa',
    githubUrl: 'https://github.com/PeTruStEfAN21/Volleyball-Manager',
    metrics: [
      { value: '7,000+', label: { ro: 'Linii de Cod Motor Simulare', en: 'Lines of Core Simulation Code' } },
      { value: '6v6 Fizic', label: { ro: 'Decizii Tactice per Contact', en: 'Per-Contact Tactical Physics' } },
      { value: 'Zero-Dep', label: { ro: 'Nucleu Simulare Decuplat de UI', en: 'Headless Engine Decoupled UI' } },
    ],
    summary: {
      ro: 'Proiect pornit ca simulator desktop de 7.000+ linii în C++23, SFML 3 și SQLite (RAII, GoF Strategy, CI cross-platform) și evoluat în SIDEOUT („FIFA voleiului”): un motor tactic 6v6 în .NET 10 complet decuplat de motorul grafic Godot 4.7, cu rezolvare probabilistică skill+hazard la fiecare atingere și fizică reală a zborului mingii.',
      en: 'Started as a 7,000+ LoC C++23 / SFML 3 / SQLite sports manager (RAII, Strategy pattern, multi-OS GitHub Actions CI) and evolved into SIDEOUT: a 6v6 per-contact tactical volleyball game coupling a headless .NET 10 physics/stat simulation core with a Godot 4.7 renderer.',
    },
    problem: {
      ro: 'Simulatoarele sportive fie reduc meciul la un zar statistic opac, fie leagă fizica direct de frame-rate-ul grafic, făcând imposibilă calibrarea matematică pe mii de meciuri în CLI.',
      en: 'Sports games either reduce matches to opaque RNG tables or tightly couple ball physics to rendering frames, preventing headless statistical calibration across thousands of simulated rallies.',
    },
    architectureNodes: [
      'Volleyball.Sim (.NET 10 Headless)',
      '3D Ball Flight & Contact Solver',
      'Volleyball.Sim.Cli Stat Calibrator',
      'Volleyball.Client.Core Session',
      'Godot 4.7 .NET Renderer + D3D11',
    ],
    highlights: {
      ro: [
        'Arhitectură curată pe 3 straturi: motor pur de simulare (.NET 10 fără dependențe grafice), nucleu de sesiune/decizii și client vizual Godot 4.7 cu fallback automat ANGLE Direct3D 11.',
        'Decizii tactice la fiecare contact (serviciu, ridicare, atac, blocaj) calibrate pe statistici din voleiul profesionist, verificabile prin suita CLI și teste unitare.',
        'Fundație solidă C++23 în modulul legacy: polimorfism, smart pointers, RAII, ierarhie proprie de excepții, persistență SQLite și build-uri automate GitHub Actions.',
      ],
      en: [
        'Strict 3-tier separation: pure headless .NET 10 simulation engine, engine-agnostic client session core, and Godot 4.7 visual shell with automatic Direct3D 11 ANGLE fallback.',
        'Per-contact tactical decision tree (serve target, setter distribution, spike vector) governed by pro-calibrated skill + hazard physics and CLI batch simulation tools.',
        'Original 7,000+ LoC C++23 / SFML 3 / SQLite foundation showcasing polymorphic hierarchies, GoF Strategy pattern, deterministic RAII memory safety, and multi-OS CI.',
      ],
    },
    stack: ['C# / .NET 10', 'Godot 4.7', 'C++23', 'SFML 3', 'SQLite', 'CMake', 'GitHub Actions CI'],
  },
  {
    id: 'loki-energy',
    flagshipIndex: 6,
    title: 'Loki Green-Energy Commerce & AI Procurement',
    tagline: {
      ro: 'Platformă B2C/B2B fotovoltaice (Next.js 16 + Drizzle + PGlite) & negociator AI de achiziții pe cost total',
      en: 'B2C/B2B solar & battery commerce (Next.js 16 + Drizzle + PGlite) & total-landed-cost AI procurement suite',
    },
    period: 'Oct – Dec 2026',
    badge: {
      ro: 'NEXT.JS 16 + DRIZZLE + E2E',
      en: 'NEXT.JS 16 + DRIZZLE + E2E',
    },
    categories: ['fullstack', 'ai'],
    accent: '#34d399',
    githubUrl: 'https://github.com/PeTruStEfAN21/site-baterii',
    metrics: [
      { value: 'Next 16', label: { ro: 'React 19 + Strict TypeScript', en: 'React 19 + Strict TypeScript' } },
      { value: 'PGlite/PG', label: { ro: 'Postgres WASM Local + Cloud', en: 'WASM Local + Cloud Postgres' } },
      { value: 'ADR + E2E', label: { ro: 'Vitest + Playwright + Audit Log', en: 'Vitest + Playwright + Audit Log' } },
    ],
    summary: {
      ro: 'Ecosistem comercial dual pentru stocare de energie și echipamente fotovoltaice: magazin full-stack B2C/B2B construit cu Next.js 16, React 19, Drizzle ORM (PostgreSQL / PGlite WASM), Better Auth RBAC și Playwright E2E, completat de Loki Negotiator — aplicație AI care compară oferte de furnizori pe cost total cu trimitere exactă la sursă.',
      en: 'Dual green-energy commercial platform: a B2C/B2B solar & battery store engineered with Next.js 16, React 19, Drizzle ORM (PostgreSQL & zero-install WASM PGlite), Better Auth RBAC, and Playwright E2E, paired with Loki Negotiator for source-cited supplier offer comparison.',
    },
    problem: {
      ro: 'Comerțul tehnic cu baterii și invertoare cere filtrare fațetată pe parametri electrici dinamici, ledger auditabil de stoc/TVA și compararea ofertelor externe pe cost real adus la depozit (Incoterms, vamă, transport).',
      en: 'Photovoltaic distribution demands dynamic electrical-spec faceting, auditable variant stock ledgers, multi-rate VAT logic, and landed-cost procurement validation across messy supplier quotes.',
    },
    architectureNodes: [
      'Next.js 16 + React 19 Storefront',
      'Dynamic Spec Registry & Facets',
      'Drizzle ORM (Postgres 17 / PGlite)',
      'Better Auth RBAC + Audit Journal',
      'Vitest Integration + Playwright E2E',
    ],
    highlights: {
      ro: [
        'Catalog tehnic cu fațete generate dinamic din registrul de specificații pe tip de produs (baterii, panouri, invertoare), variante, preț cu/fără TVA și JSON-LD Product.',
        'Ledger tranzacțional de mișcări de stoc pe variantă, jurnal de audit pe setări, autentificare cu roluri (Better Auth) și pornire locală în 15 secunde prin PGlite (Postgres în WebAssembly).',
        'Decizii arhitecturale documentate în ADR-uri, pipeline CI complet cu teste unitare, de integrare (Vitest) și end-to-end (Playwright), plus Dockerizare pentru VPS/Render.',
      ],
      en: [
        'Dynamic technical specification registry driving faceted category filtering, SKU variants, dual VAT pricing, permanent slug redirects, and Schema.org Product JSON-LD.',
        'Immutable variant stock-movement ledger, admin audit journal, Better Auth role-based access control, and instant zero-Docker local dev via WebAssembly PGlite.',
        'ADR-documented engineering decisions backed by strict TypeScript, Vitest unit/integration suites, Playwright E2E browser tests, and production Docker compose manifests.',
      ],
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Drizzle ORM', 'PostgreSQL / PGlite', 'Better Auth', 'Vitest', 'Playwright'],
  },
  {
    id: 'crewd',
    title: 'Crewd — Realtime Social Events Monorepo',
    tagline: {
      ro: 'Monorepo Flutter 3.47 + Melos 8 cu 2 aplicații, design system Material 3 și 342 aserțiuni pgTAP pe Supabase',
      en: 'Flutter 3.47 + Melos 8 monorepo with mobile & organizer apps, Material 3 UI kit, and 342 pgTAP DB assertions',
    },
    period: 'Nov 2026 · Hackathon Team of 5',
    badge: {
      ro: 'MONOREPO · 342 pgTAP',
      en: 'MONOREPO · 342 pgTAP',
    },
    categories: ['mobile-iot', 'fullstack'],
    accent: '#818cf8',
    githubUrl: 'https://github.com/PeTruStEfAN21/crewd',
    metrics: [
      { value: '342', label: { ro: 'Aserțiuni SQL pgTAP', en: 'pgTAP SQL Assertions' } },
      { value: '5 Pachete', label: { ro: 'Dart Workspace + Melos 8', en: 'Dart Workspace + Melos 8' } },
      { value: 'RLS + Edge', label: { ro: 'Supabase Realtime & Deno', en: 'Supabase Realtime & Deno' } },
    ],
    summary: {
      ro: 'Aplicație socială pentru evenimente live („vezi unde ies prietenii tăi diseară”): feed în timp real cu niveluri granulare de confidențialitate, check-in prin QR sau geolocație și album foto comun deblocat exclusiv pentru participanții verificați la fața locului.',
      en: 'Social event discovery platform with granular attendance visibility, live friend feeds, QR/location check-in, and shared event photo albums unlocked exclusively for verified attendees.',
    },
    problem: {
      ro: 'Coordonarea ieșirilor în grup se pierde în chat-uri fragmentate, iar partajarea locației și a pozelor necesită politici stricte de confidențialitate verificate direct la nivelul bazei de date.',
      en: 'Group event coordination gets lost across group chats, while attendance visibility and unlocked albums require mathematically verified database-level privacy policies.',
    },
    architectureNodes: [
      'Melos 8 Dart Pub Workspace',
      'apps/mobile + apps/organizer Web',
      'crewd_core (Freezed + Riverpod 3)',
      'Supabase RLS + RPCs + Deno Edge',
      'Dockerless Postgres + 342 pgTAP',
    ],
    highlights: {
      ro: [
        'Arhitectură monorepo gestionată cu Dart Workspaces și Melos 8: aplicație mobilă, panou web pentru organizatori, pachet UI Material 3 și nucleu domain cu Freezed & Riverpod 3.',
        '342 de aserțiuni automate pgTAP care validează politicile Row Level Security, triggerele și RPC-urile pe un harness PostgreSQL portabil fără Docker.',
        'Workflow riguros cu Conventional Commits impuse prin git hooks, CODEOWNERS, ADR-uri și analiză statică zero-warning (--fatal-infos).',
      ],
      en: [
        'Clean Melos 8 Dart pub workspace splitting apps/mobile, apps/organizer (Flutter Web), packages/crewd_ui, and packages/crewd_core (Freezed + Riverpod 3).',
        '342 automated pgTAP database assertions verifying Row Level Security policies, triggers, and RPCs against a portable Dockerless PostgreSQL test harness.',
        'Strict engineering discipline: enforced Conventional Commits hooks, ADR documentation, Deno Edge Functions tests, and --fatal-infos static analysis.',
      ],
    },
    stack: ['Flutter 3.47', 'Dart 3.13', 'Riverpod 3', 'Melos 8', 'Supabase (RLS / Realtime)', 'Deno Edge Functions', 'pgTAP'],
  },
  {
    id: 'nxp-robotics',
    title: 'NXP Cup — Kalman Autonomous Line-Follower & Simulator',
    tagline: {
      ro: 'Regulator embedded C pur (ARM GCC) cu filtru Kalman fără encodere + simulator fizic C++ cu 1.040+ curse Monte-Carlo',
      en: 'Encoderless pure-C ARM firmware with Kalman filter + C++ Monte-Carlo physics simulator (1,040+ stress runs)',
    },
    period: 'Dec 2026 · Robotics Hackathon',
    badge: {
      ro: 'ARM C + KALMAN + SIM C++',
      en: 'ARM C + KALMAN + C++ SIM',
    },
    categories: ['systems', 'mobile-iot'],
    accent: '#22d3ee',
    metrics: [
      { value: '1,040+', label: { ro: 'Curse Simulare Cazuri Limită', en: 'Edge-Case Monte-Carlo Runs' } },
      { value: '0 Encodere', label: { ro: 'Estimare Cinematică Kalman', en: 'Encoderless Kalman Estimator' } },
      { value: 'C / C++', label: { ro: 'Același Nucleu pe Placă & Sim', en: 'Shared Core Firmware & Sim' } },
    ],
    summary: {
      ro: 'Sistem autonom de control de mare viteză pentru mașina de concurs NXP Cup: același nucleu scris în C pur (`lf_core.c`) rulează atât în firmware-ul ARM MCUXpresso cât și într-un simulator fizic C++ cu optimizare CMA și redare vizuală în browser.',
      en: 'High-speed autonomous control stack for the NXP Cup race car: shares an identical pure-C regulator (`lf_core.c`) between bare-metal ARM GCC firmware and a custom C++ vehicle dynamics simulator with CMA parameter tuning.',
    },
    problem: {
      ro: 'Kitul hardware nu are encodere pe roți, nici IMU și are punte H asimetrică (fast/slow decay) și 8 senzori digitali discreți — la viteză mare în viraje strânse sau întreruperi de linie, un PID clasic pierde trasa.',
      en: 'The hardware chassis lacks wheel encoders and IMU while using an asymmetric H-bridge and 8 binary optical sensors—causing standard PID controllers to derail on blind gaps and 90° corners at speed.',
    },
    architectureNodes: [
      '8-Sensor Optical Bar + Asymmetric PWM',
      'Kalman State Estimator (Pos/Angle/Curv)',
      'Virtual-Line Reconstruction (TRACK/GAP/TURN)',
      'C++ Friction Physics + 26 Edge Tracks',
      'CMA Optimizer + HTML5 Telemetry Replay',
    ],
    highlights: {
      ro: [
        'Filtru Kalman fără encodere care estimează poziția, unghiul, curbura și lățimea liniei direct din comenzile motoarelor și modelul limitei de aderență.',
        'Reconstrucție de „linie virtuală” când marcajul iese de sub senzori, cu mașină de stări (TRACK, GAP, TURN cu frânare + pivotare pe loc, SEARCH) și autocalibrare.',
        'Baterie de testare C++ pe 26 de cazuri limită × 40 de mașini cu parametri fizici perturbați aleator (baterie, aderență, motoare) + trasee procedurale nevăzute și replay vizual HTML.',
      ],
      en: [
        'Encoderless Kalman estimator deducing velocity, yaw rate, line angle, and curvature from commanded motor duty cycles and tire-grip physics.',
        'Virtual-line trajectory reconstruction across blind track gaps and sharp 90° brake-and-pivot corners via deterministic state machine (TRACK, GAP, TURN, SEARCH).',
        'C++ Monte-Carlo validation harness running 26 adversarial edge cases across 40 randomized car physics profiles plus unseen procedural tracks and browser replay export.',
      ],
    },
    stack: ['Embedded C', 'ARM GCC / MCUXpresso', 'C++20 Simulator', 'Kalman Filter', 'CMA Optimization', 'Python / Matplotlib', 'HTML5 Canvas'],
  },
  {
    id: 'loki-negotiator',
    title: 'Loki Negotiator — B2B AI Supplier Negotiation Engine',
    tagline: {
      ro: 'Asistent AI de achiziții B2B care extrage oferte din email/PDF, compară costul total și citează sursa fiecărei cifre',
      en: 'B2B AI procurement engine extracting vendor quotes, comparing total landed cost, and citing every figure’s source',
    },
    period: 'Nov – Dec 2026',
    badge: {
      ro: 'AI PROCUREMENT · AUDITAT',
      en: 'AI PROCUREMENT · AUDITED',
    },
    categories: ['ai', 'fullstack'],
    accent: '#10b981',
    metrics: [
      { value: '100% Sursă', label: { ro: 'Trimitere la Email/Atașament', en: 'Source-Linked Every Number' } },
      { value: 'Landed Cost', label: { ro: 'Vamă + Transport + Incoterms', en: 'Customs + Freight + Incoterms' } },
      { value: 'EU / GDPR', label: { ro: 'Audit Legal & Plafon Cost API', en: 'Legal Audit & Per-Client Cap' } },
    ],
    summary: {
      ro: 'Aplicație web multi-client pentru importatori și distribuitori de echipamente de energie verde și utilaje: citește ofertele dezordonate ale furnizorilor, normalizează specificațiile, calculează costul total de achiziție și pregătește răspunsurile de negociere cu control uman.',
      en: 'Hosted B2B procurement assistant for green-energy and machinery importers: parses unstructured supplier emails and datasheets, computes landed total cost, flags missing specs or fraud anomalies, and drafts grounded negotiation replies.',
    },
    problem: {
      ro: 'Ofertele furnizorilor externi ascund costuri critice (Incoterms diferite, transport, taxe vamale, specificații neechivalente), iar halucinația unei singure cifre într-o negociere B2B produce pierderi directe.',
      en: 'International vendor quotes obscure true landed costs behind varying Incoterms, missing specs, and non-equivalent SKUs—where a single unverified AI number is unacceptable.',
    },
    architectureNodes: [
      'Email & PDF Offer Ingestion',
      'Source-Linked Extraction Engine',
      'Landed Cost & Equivalence Solver',
      'Market Margin & Fraud Detector',
      'Client Portal + API Budget Guard',
    ],
    highlights: {
      ro: [
        'Regulă zero-halucinații: fiecare preț, cantitate sau parametru tehnic are link „Vezi sursa” către paragraful sau pagina exactă din oferta furnizorului.',
        'Comparație pe cost total real (preț unitar, transport, taxe vamale, TVA, termeni de plată) și semnalarea explicită a informațiilor absente sau a produselor neechivalente.',
        'Arhitectură cu izolare pe client, plafon lunar de cost API cu oprire automată și documentație juridică verificată la nivel de articol de lege.',
      ],
      en: [
        'Strict provenance guarantee: every extracted price, quantity, and technical spec links directly back to its exact source email, attachment, or page ("See Source").',
        'True landed-cost comparison (freight, customs, VAT, Incoterms) that explicitly flags missing vendor clauses and refuses false equivalence across mismatched specs.',
        'Multi-tenant architecture featuring per-client API spend caps, human-in-the-loop confirmation gates, and statute-referenced EU legal/privacy documentation.',
      ],
    },
    stack: ['Python', 'Claude API / Ollama', 'Web Portal', 'PDF & Email Parsing', 'Pytest Mock Harness', 'EU Cloud Architecture'],
  },
  {
    id: 'alacarte-os',
    title: 'ALaCarteOS — Realtime QR Restaurant Platform',
    tagline: {
      ro: 'Comenzi la masă prin QR fără cont, ospătar AI (Gemini) și sincronizare live prin WebSockets cu bucătăria',
      en: 'Accountless QR table ordering, Gemini AI waiter, and real-time WebSocket Kitchen Display System',
    },
    period: 'Apr – Jun 2026 · Team of 3',
    badge: {
      ro: 'DJANGO + WEBSOCKETS + AI',
      en: 'DJANGO + WEBSOCKETS + AI',
    },
    categories: ['fullstack', 'ai'],
    accent: '#fb923c',
    githubUrl: 'https://github.com/ALaCarteOS-ORG/ALaCarteOS',
    metrics: [
      { value: '18+ PRs', label: { ro: 'Workflow Agile pe Tichete', en: 'Ticket-Driven Feature PRs' } },
      { value: 'Realtime', label: { ro: 'WebSockets masă <-> KDS', en: 'Table <-> KDS WebSockets' } },
      { value: '3NF SQL', label: { ro: 'PostgreSQL pe Supabase', en: 'Normalized Supabase Postgres' } },
    ],
    summary: {
      ro: 'Platformă completă de operare pentru restaurante: clienții scanează codul QR de pe masă, primesc recomandări personalizate de la un agent AI (în funcție de preferințe și alergeni) și comandă fără cont, în timp ce bucătăria și ospătarii primesc fluxul în timp real.',
      en: 'End-to-end digital restaurant OS: guests scan a table QR code, consult an allergen-aware Gemini AI waiter, and order without creating an account while orders stream live to kitchen and staff screens.',
    },
    problem: {
      ro: 'Aplicațiile care obligă clientul să-și creeze cont la masă au abandon mare, iar lipsa sincronizării bidirecționale între sală, stoc și bucătărie blochează servirea la orele de vârf.',
      en: 'Mandatory account signups kill QR table conversion, while polling-based kitchen dashboards cause stale stock and delayed order handoffs during peak hours.',
    },
    architectureNodes: [
      'QR Table Session (Zero Account)',
      'Gemini AI Dietary & Allergen Waiter',
      'Django Backend + Role Decorators',
      'Bidirectional WebSockets Engine',
      'Supabase PostgreSQL + Live KDS',
    ],
    highlights: {
      ro: [
        'Contribuție directă majoră: proiectarea schemei SQL relaționale pe Supabase, configurarea backend-ului Django, Kitchen Display System (KDS), logica meselor, gestiunea stocului și filtrarea produselor.',
        'Comunicare bidirecțională prin WebSockets între telefonul clientului, ecranul bucătarilor și dashboard-ul ospătarilor, cu decoratori custom de control al accesului pe roluri.',
      ],
      en: [
        'Owned core backend & data engineering: designed normalized PostgreSQL schema on Supabase, built the Kitchen Display System (KDS), table state machine, stock deduction, and search/category filtering.',
        'Real-time WebSocket state sync across guest phones, kitchen screens, and waiter dashboards protected by custom role-based Django decorators.',
      ],
    },
    stack: ['Python', 'Django', 'PostgreSQL (Supabase)', 'WebSockets', 'Gemini AI', 'JavaScript', 'HTML/CSS'],
  },
  {
    id: 'ghost-backend',
    title: 'GhostBackend — Prompt-to-Contract FastAPI Materializer',
    tagline: {
      ro: 'Descrii aplicația într-o frază -> primești API REST stateful instant, teste pytest din trafic și backend FastAPI real',
      en: '1-sentence prompt -> instant stateful fake REST API, recorded pytest contracts, and materialized FastAPI backend',
    },
    period: 'Oct 2026',
    badge: {
      ro: 'ZERO-DEP PYTHON -> FASTAPI',
      en: 'ZERO-DEP PYTHON -> FASTAPI',
    },
    categories: ['ai', 'systems', 'fullstack'],
    accent: '#c084fc',
    metrics: [
      { value: '0 Deps', label: { ro: 'Nucleu în Python Stdlib Pur', en: 'Pure Python Stdlib Core' } },
      { value: '4 Pași', label: { ro: 'Init -> Serve -> Contracts -> Code', en: 'Init -> Serve -> Contracts -> Code' } },
      { value: '100%', label: { ro: 'Trece Contractele Înregistrate', en: 'Passes Recorded Pytest Suite' } },
    ],
    summary: {
      ro: 'Unealtă CLI pentru dezvoltatori: generează din descriere naturală o schemă tipizată cu detecție de cicluri (`ghost.json`), pornește instant un server REST stateful (cu fallback LLM pe rute custom), înregistrează traficul frontend-ului în teste `pytest` și generează automat un proiect real FastAPI + SQLite care trece toate testele.',
      en: 'Developer CLI workflow: infers a cycle-checked relational schema (`ghost.json`) from one sentence, serves an instant stateful REST API with LLM fallback routes, compiles recorded HTTP traffic into pytest contract tests, and materializes a real FastAPI + SQLite codebase passing every contract.',
    },
    problem: {
      ro: 'Echipele frontend stau blocate după backend la început de proiect sau construiesc pe mock-uri statice care se rup imediat la integrarea reală.',
      en: 'Frontend development stalls waiting for backend endpoints or relies on stateless mocks that drift from real database constraints and break during integration.',
    },
    architectureNodes: [
      'NL Prompt -> Cycle-Safe ghost.json',
      'Threaded Stdlib Stateful CRUD + LLM',
      'JSONL HTTP Interaction Recorder',
      'Standalone Pytest Contract Compiler',
      'FastAPI + SQLite Code Materializer',
    ],
    highlights: {
      ro: [
        'Nucleul `ghostbackend/` este scris exclusiv cu biblioteca standard Python (zero dependențe externe), incluzând validare tipizată, chei străine și detecție DFS a ciclurilor de referințe.',
        ' Compilator de contracte: traficul real făcut de UI este transformat într-un fișier `test_contracts.py` rulabil pe backend-ul FastAPI + SQLite materializat.',
      ],
      en: [
        'Core runtime built entirely on the Python standard library (zero external dependencies), complete with typed schema validation, relational refs, and DFS reference-cycle detection.',
        'Traffic-to-contract compilation turns live frontend interactions into deterministic pytest suites verified against the generated FastAPI + SQLite server.',
      ],
    },
    stack: ['Python 3.11+ Stdlib', 'FastAPI', 'SQLite', 'OpenAI-Compatible LLM', 'Pytest', 'HTTPX'],
  },
  {
    id: 'web-tech-detector',
    title: 'Web Technology Detector — Profiled Multi-Threaded Scraper',
    tagline: {
      ro: 'Motor concurent de amprentare tehnologică web (200 domenii Parquet în ~25s) cu dashboard interactiv Streamlit',
      en: 'Mathematically profiled 25-worker Python web-stack fingerprinter (200 Parquet domains in ~25s) + Streamlit UI',
    },
    period: 'Oct 2026',
    badge: {
      ro: '200 DOMENII ÎN ~25s',
      en: '200 DOMAINS IN ~25s',
    },
    categories: ['systems', 'fullstack'],
    accent: '#38bdf8',
    githubUrl: 'https://github.com/PeTruStEfAN21/Website-Technologies-Scraper',
    metrics: [
      { value: '~25 sec', label: { ro: '200 Domenii (vs. minute)', en: '200 Domains (vs. minutes)' } },
      { value: '25 Workers', label: { ro: 'Calibrat I/O (1.2s) vs CPU (50ms)', en: 'Sized via 1.2s I/O : 50ms CPU' } },
      { value: '4 Straturi', label: { ro: 'Headers · Cookies · DOM · Scripts', en: 'Headers · Cookies · DOM · Scripts' } },
    ],
    summary: {
      ro: 'Motor de detecție bazat pe semnături JSON decuplate care identifică CMS-uri, servere web, CDN-uri și framework-uri frontend din headere HTTP, cookie-uri, meta tag-uri și scripturi, cu extracție din fișiere Snappy Parquet și dashboard live în Streamlit.',
      en: 'Signature-driven fingerprinting engine identifying CMS platforms, web servers, CDNs, and frontend stacks across HTTP headers, cookies, meta tags, and DOM scripts, backed by Snappy Parquet ingestion and a live Streamlit dashboard.',
    },
    problem: {
      ro: 'Scanarea secvențială durează minute, iar un număr excesiv de thread-uri (60+) sufocă rezoluția DNS locală și pierde domenii valide; în plus, domeniile reale prezintă erori DNS, WAF-uri 403 și certificate SSL expirate.',
      en: 'Sequential scanning takes minutes while naive over-threading (60+ workers) saturates local DNS resolution; real-world domains also throw DNS failures, WAF 403 blocks, and hostname-mismatched SSL certs.',
    },
    architectureNodes: [
      'Snappy Parquet Domain Extractor',
      '25-Worker Profiled ThreadPool',
      'Resilient HTTP/SSL Fallback Fetcher',
      'JSON Signature Matching Engine',
      'Interactive Streamlit Live Scanner',
    ],
    highlights: {
      ro: [
        'Dimensionare matematică a concurenței: raportul măsurat între latența rețelei (~1200 ms) și parsarea CPU BeautifulSoup sub GIL (~50 ms) a condus la optimul de 25 de workeri fără pierderi DNS.',
        'Reziliență pe internetul real: extrage semnături CDN/server chiar și din pagini WAF 403/404 și aplică fallback controlat pentru certificate SSL invalide.',
      ],
      en: [
        'Profiled concurrency sizing: measured 1,200ms average I/O wait vs. 50ms GIL-bound HTML parsing (`1 + 1200/50 = 25` workers) to maximize throughput without local DNS packet drops.',
        'Real-world fault tolerance handling dead DNS, timeouts, SSL hostname mismatches, and extracting CDN/platform fingerprints even from 403/404 WAF block responses.',
      ],
    },
    stack: ['Python', 'ThreadPoolExecutor', 'BeautifulSoup4', 'Pandas / PyArrow Parquet', 'Requests', 'Streamlit'],
  },
  {
    id: 'universal-workflow',
    title: 'Universal Workflow — 4-Agent Sequential UI Pipeline',
    tagline: {
      ro: 'Motor multi-agent (UI Architect -> Visual Designer -> Frontend Coder -> QA Reviewer) pentru generare de dashboard-uri',
      en: 'Sequential 4-agent AI engineering pipeline (Architect -> Designer -> Coder -> QA) with FastAPI studio',
    },
    period: 'Oct 2026',
    badge: {
      ro: '4 AGENȚI AI SECVENȚIALI',
      en: '4 SEQUENTIAL AI AGENTS',
    },
    categories: ['ai', 'fullstack'],
    accent: '#f472b6',
    githubUrl: 'https://github.com/PJR-AC/Universal-Workflow',
    metrics: [
      { value: '4 Agenți', label: { ro: 'Arhitect · Design · Cod · QA', en: 'Architect · Design · Code · QA' } },
      { value: 'Cost-Opt', label: { ro: 'Routing Hibrid Modele LLM', en: 'Hybrid Model Routing' } },
      { value: 'CLI + Web', label: { ro: 'FastAPI Live Studio & Presets', en: 'FastAPI Live Studio & Presets' } },
    ],
    summary: {
      ro: 'Pipeline multi-agent care descompune generarea unei interfețe complexe în 4 roluri specializate (arhitectură informațională, sistem de tokeni vizuali, implementare cod și audit QA de accesibilitate), optimizând latența și costul prin rutarea modelelor.',
      en: 'Multi-agent dashboard generator decomposing UI synthesis across four specialized stages—UI Architect, Visual Designer, Frontend Coder, and QA Accessibility Reviewer—exposed via both CLI and FastAPI web server.',
    },
    problem: {
      ro: 'Generarea unui dashboard complex dintr-un singur prompt monolitic amestecă structura datelor cu stilizarea și omite contrastul și accesibilitatea.',
      en: 'Single-shot UI generation conflates layout planning, design tokens, and markup quality while skipping accessibility verification.',
    },
    architectureNodes: [
      '1. UI Architect (Layout & Schema)',
      '2. Visual Designer (Design Tokens)',
      '3. Frontend Coder (Production UI)',
      '4. QA Reviewer (A11y & Polish)',
      'FastAPI Studio + PDF Spec Export',
    ],
    highlights: {
      ro: [
        'Rutare inteligentă pe modele: agenții rapizi (GPT-4o-mini) gestionează planificarea, tokenii și verificarea QA, iar modelul principal (GPT-4o) scrie codul final de producție.',
        'Include mod interactiv în browser (FastAPI), mod CLI cu preset-uri (fintech, analytics etc.) și generator automat de documentație PDF.',
      ],
      en: [
        'Cost-and-latency optimized model routing pairing lightweight planning/QA agents with a frontier coding model for production output.',
        'Ships with a live FastAPI web studio, CLI preset runner, and automated PDF report generation.',
      ],
    },
    stack: ['Python', 'FastAPI', 'Multi-Agent Orchestration', 'OpenAI API', 'Uvicorn', 'HTML5 / CSS3 / JS'],
  },
  {
    id: 'site-ank',
    title: 'ANK — Dark Streetwear Brand Experience',
    tagline: {
      ro: 'Vitrina web dark-minimalistă cu lookbook video și arhitectură Express + EJS pentru un brand streetwear',
      en: 'Dark-minimalist streetwear brand showcase & catalog built on Node.js, Express, EJS, and video lookbooks',
    },
    period: 'Sep – Dec 2026',
    badge: {
      ro: 'BRAND & E-COMMERCE UI',
      en: 'BRAND & E-COMMERCE UI',
    },
    categories: ['fullstack'],
    accent: '#94a3b8',
    githubUrl: 'https://github.com/ankfaction27/site-ank',
    metrics: [
      { value: 'v4 Release', label: { ro: '4 Iterații Complete de Design', en: '4 Iterative Visual Releases' } },
      { value: 'SSR EJS', label: { ro: 'Randare Rapidă pe Server', en: 'Fast Server-Rendered Views' } },
      { value: 'Video Hero', label: { ro: 'Direcție Artistică Streetwear', en: 'Streetwear Art Direction' } },
    ],
    summary: {
      ro: 'Platformă de prezentare și catalog pentru brandul urban ANK Dark Streetwear, rafinată prin 4 iterații vizuale complete, cu accent pe tipografie editorială, redare video fluidă și încărcare rapidă SSR prin Express + EJS.',
      en: 'Editorial dark-streetwear web showcase refined across 4 visual iterations, combining server-rendered Express + EJS templates, structured catalog data, and atmospheric video storytelling.',
    },
    problem: {
      ro: 'Un brand vestimentar independent are nevoie de o identitate vizuală memorabilă, mult peste un template generic de magazin, fără încărcare greoaie pe mobil.',
      en: 'Independent fashion labels need bespoke visual identity and instant mobile load times rather than bloated generic store templates.',
    },
    architectureNodes: [
      'Node.js + Express SSR Server',
      'Structured JSON Product Data',
      'EJS Modular View Partials',
      'Atmospheric Video Lookbook',
    ],
    highlights: {
      ro: [
        '4 versiuni iterative de direcție artistică dark-minimalistă, cu focus pe ierarhie tipografică și micro-interacțiuni fluide.',
        'Arhitectură Express + EJS curată, ușor de extins și optimizată pentru mobil.',
      ],
      en: [
        'Four documented visual design iterations focusing on editorial dark-mode aesthetics and fluid product presentation.',
        'Lightweight server-rendered Express + EJS architecture with modular data-driven views.',
      ],
    },
    stack: ['Node.js', 'Express.js', 'EJS', 'CSS3 Custom Properties', 'HTML5 Video'],
  },
  {
    id: 'foundations-suite',
    title: 'Systems Lab — Robotics, Oracle 3NF DBMS & 3D CAD',
    tagline: {
      ro: 'Colecție de inginerie FMI Unibuc: proiecte hardware Arduino/ESP-IDF, SGBD Oracle PL/SQL + C# și modelare 3D AutoCAD',
      en: 'FMI Unibuc engineering suite: Arduino/ESP-IDF robotics, Oracle PL/SQL 3NF + C# DBMS, and 3D AutoCAD scooter assembly',
    },
    period: '2024 – 2026 · FMI Unibuc',
    badge: {
      ro: 'HARDWARE + ORACLE SQL + CAD',
      en: 'HARDWARE + ORACLE SQL + CAD',
    },
    categories: ['systems', 'mobile-iot'],
    accent: '#60a5fa',
    githubUrl: 'https://github.com/PeTruStEfAN21/IntroductionToRobotics',
    metrics: [
      { value: '5+ Sisteme', label: { ro: 'Arduino / ESP-IDF Embedded', en: 'Arduino / ESP-IDF Embedded' } },
      { value: '3NF + PL/SQL', label: { ro: 'Oracle DB + Client C# .NET', en: 'Oracle DB + C# .NET Client' } },
      { value: '2D & 3D', label: { ro: 'Ansamblu Solid AutoCAD', en: 'Solid Assembly AutoCAD' } },
    ],
    summary: {
      ro: 'Fundația inginerească construită la CTI (Universitatea din București): sisteme embedded pe microcontrolere (Smart Lamp, Sensor Arcade: SPIKE!, Fan Control Panel, ESP-IDF), bază de date relațională 3NF în Oracle SQL/PL/SQL cu interfață desktop C# pentru o platformă de streaming, magazinul web SportX și proiectarea 3D completă a unei trotinete electrice în AutoCAD.',
      en: 'Core computer-engineering portfolio at University of Bucharest (CTI): hardware microcontroller systems (Smart Lamp, Sensor Arcade: SPIKE!, PWM Fan Controller, ESP-IDF), a 3NF Oracle SQL/PL/SQL movie-streaming DBMS with a C# desktop admin client, SportX web store, and a full 3D solid-modeled electric scooter in AutoCAD.',
    },
    problem: {
      ro: 'Stăpânirea reală a ingineriei software pornește de la înțelegerea întregului stivă: circuite și întreruperi hardware, integritate referențială în baza de date și geometrie 3D de precizie.',
      en: 'True systems engineering requires fluency across physical circuits and interrupts, database referential integrity, and spatial 3D geometry.',
    },
    architectureNodes: [
      'Arduino & ESP-IDF Interrupt Firmware',
      'Oracle 3NF Schema + PL/SQL Triggers',
      'C# (.NET) Parameterized CRUD Client',
      'SportX Vanilla Web Storefront',
      'AutoCAD 3D Solid Scooter Assembly',
    ],
    highlights: {
      ro: [
        'Robotică & Embedded (`IntroductionToRobotics` + PlatformIO ESP-IDF): control PWM ventilatoare, lampă inteligentă cu senzori, joc arcade pe senzori ultrasonici/optici.',
        'Bază de date Oracle SQL în forma normală 3 (3NF) cu triggere PL/SQL, view-uri `CHECK OPTION`, ștergeri în cascadă și rapoarte analitice (`LISTAGG`) conectate la o aplicație desktop C#.',
        'Modelare tehnică 2D și ansamblu solid 3D complet al unei trotinete electrice în AutoCAD + magazinul SportX (`Proiect-Tehnici-Web`).',
      ],
      en: [
        'Embedded hardware controllers (`IntroductionToRobotics` & PlatformIO ESP-IDF): PWM fan & status panel, smart ambient lamp, and Sensor Arcade: SPIKE!.',
        '3NF Oracle Database & PL/SQL triggers/views paired with a C# (.NET) desktop management client for a movie-streaming ecosystem.',
        'Full 2D drafting & 3D solid assembly of an electric scooter in AutoCAD plus the SportX e-commerce frontend (`Proiect-Tehnici-Web`).',
      ],
    },
    stack: ['C / C++', 'Arduino / ESP-IDF', 'Oracle SQL & PL/SQL', 'C# (.NET)', 'HTML / CSS / JS', 'AutoCAD 3D'],
  },
];

export const STAGES: NarrativeStage[] = [
  {
    index: 0,
    id: 'genesis',
    code: 'SYS.00 // GENESIS',
    kind: 'hero',
    alignment: 'center',
    formation: 'icosa-shell',
    accent: '#38bdf8',
    secondaryAccent: '#818cf8',
    cameraPos: [0, 0.2, 8.8],
    cameraTarget: [0, 0, 0],
    coreScale: 1.05,
    telemetry: 'KERNEL: ONLINE // 15 SYSTEMS INDEXED // RTX-READY WEBGL',
    navLabel: { ro: '00 · Geneză', en: '00 · Genesis' },
    kicker: {
      ro: 'INGINERIE FULL-STACK · AGENȚI AI LOCALI · SISTEME & EMBEDDED',
      en: 'FULL-STACK ENGINEERING · ON-DEVICE AI · SYSTEMS & EMBEDDED',
    },
    title: {
      ro: 'ȘTEFAN PETRU-STOICIU',
      en: 'ȘTEFAN PETRU-STOICIU',
    },
    subtitle: {
      ro: 'Construiesc sisteme complete — de la firmware C cu filtru Kalman și motoare fizice de 7.000+ linii, până la agenți LLM offline și platforme web comerciale în producție.',
      en: 'Building end-to-end systems — from Kalman-filtered ARM C firmware and 7,000+ LoC physics engines to offline LLM coding agents and live commercial web platforms.',
    },
    description: {
      ro: 'Student în anul III la Calculatoare și Tehnologia Informației (CTI), Facultatea de Matematică și Informatică — Universitatea din București. Derulează prin povestea 3D a proiectelor mele.',
      en: '3rd-year Computer Science & Engineering (CTI) student at the University of Bucharest. Scroll topilot through an interactive 3D story of my engineering work.',
    },
    stats: [
      { value: '15+', label: { ro: 'Sisteme Construite', en: 'Engineered Systems' } },
      { value: '3 Live', label: { ro: 'Aplicații în Producție', en: 'Live Production Apps' } },
      { value: '1,330+', label: { ro: 'Teste Automate (Pytest/pgTAP)', en: 'Automated Test Assertions' } },
      { value: 'Anul III', label: { ro: 'CTI · FMI Unibuc', en: 'CS & Eng · Univ. Bucharest' } },
    ],
  },
  {
    index: 1,
    id: 'silicon-physics',
    code: 'ACT.01 // SILICON & PHYSICS',
    kind: 'story',
    alignment: 'left',
    formation: 'kalman-helix',
    accent: '#22d3ee',
    secondaryAccent: '#6366f1',
    cameraPos: [3.1, 0.9, 6.9],
    cameraTarget: [1.35, 0.05, 0],
    coreScale: 0.92,
    telemetry: 'LAYER.01: C / C++23 / .NET 10 // KALMAN EKF // RAII MEMORY',
    navLabel: { ro: '01 · Fizică & C++', en: '01 · Silicon & C++' },
    kicker: {
      ro: 'CAPITOLUL I · RĂDĂCINI LOW-LEVEL & SIMULARE FIZICĂ',
      en: 'CHAPTER I · LOW-LEVEL ROOTS & PHYSICS SIMULATION',
    },
    title: {
      ro: 'Înainte de framework-uri, vine precizia matematică.',
      en: 'Before frameworks, comes mathematical precision.',
    },
    subtitle: {
      ro: 'C++23, C pe microcontrolere ARM fără encodere, filtre Kalman și motoare de simulare decuplate de grafică.',
      en: 'C++23, encoderless ARM microcontroller C firmware, Kalman state estimators, and headless physics engines.',
    },
    description: {
      ro: 'Am început prin a scrie aplicații de peste 7.000 de linii în C++ cu gestiune deterministă a memoriei (RAII), apoi am coborât până la punți H, RFID, ESP32 și regulatoare Kalman testate pe peste 1.040 de curse Monte-Carlo și am scalat în motoare tactice 6v6 în .NET 10 + Godot.',
      en: 'My foundation started in 7,000+ line C++ applications with strict RAII memory safety—diving down to bare-metal H-bridges, RFID gates, ESP32 nodes, and Kalman controllers stress-tested across 1,040+ Monte-Carlo runs, and scaling up to .NET 10 + Godot 6v6 physics.',
    },
    stats: [
      { value: '7,000+ LoC', label: { ro: 'Arhitectură C++23 / .NET 10', en: 'C++23 / .NET 10 Engine Code' } },
      { value: '1,040+', label: { ro: 'Simulări Fizice Monte-Carlo', en: 'Monte-Carlo Physics Runs' } },
      { value: '25 Workers', label: { ro: 'Concurență Profilată I/O:CPU', en: 'Profiled Concurrency Pool' } },
    ],
    pills: ['C++23', 'Pure Embedded C', 'ARM GCC', 'Kalman Filter', '.NET 10', 'ESP32 / Arduino', 'CMake'],
  },
  {
    index: 2,
    id: 'production-web',
    code: 'ACT.02 // PRODUCTION ARCHITECTURE',
    kind: 'story',
    alignment: 'right',
    formation: 'arch-strata',
    accent: '#f59e0b',
    secondaryAccent: '#38bdf8',
    cameraPos: [-3.2, 1.15, 7.1],
    cameraTarget: [-1.4, 0.0, 0],
    coreScale: 0.95,
    telemetry: 'LAYER.02: UBC.RO LIVE // NEXT.JS 16 + DRIZZLE // 342 pgTAP',
    navLabel: { ro: '02 · Producție Web', en: '02 · Production Web' },
    kicker: {
      ro: 'CAPITOLUL II · PLATFORME ÎN PRODUCȚIE & FULL-STACK',
      en: 'CHAPTER II · COMMERCIAL PRODUCTION & FULL-STACK',
    },
    title: {
      ro: 'Cod care rulează în producție pentru afaceri reale.',
      en: 'Code shipping to real businesses and live users.',
    },
    subtitle: {
      ro: 'De la unic dezvoltator al platformei comerciale ubc.ro la arhitecturi Next.js 16, Drizzle, Django WebSockets și monorepo-uri Flutter.',
      en: 'From sole developer of ubc.ro in commercial production to Next.js 16 + Drizzle commerce, Django WebSockets, and Flutter monorepos.',
    },
    description: {
      ro: 'Nu construiesc doar demo-uri de weekend: livrez aplicații securizate cu Helmet și politici RLS verificate prin 342 de teste SQL pgTAP, ledgere tranzacționale de stoc, calculatoare industriale în timp real și pipeline-uri CI/CD complete cu Playwright E2E.',
      en: 'Beyond prototypes, I ship hardened systems with Helmet security, Row Level Security verified by 342 pgTAP SQL assertions, transactional stock ledgers, real-time industrial calculators, and full Vitest + Playwright E2E pipelines.',
    },
    stats: [
      { value: 'ubc.ro', label: { ro: 'Unic Dev în Producție (Iul 2026–AzI)', en: 'Sole Dev in Production (Jul 2026–Now)' } },
      { value: '342 pgTAP', label: { ro: 'Aserțiuni Securitate Postgres RLS', en: 'Postgres RLS Security Assertions' } },
      { value: 'Next 16', label: { ro: 'React 19 + Drizzle + PGlite WASM', en: 'React 19 + Drizzle + WASM PGlite' } },
    ],
    pills: ['Next.js 16', 'TypeScript', 'Node.js / Express', 'Django + WebSockets', 'PostgreSQL / Supabase', 'Drizzle ORM', 'Flutter 3.47'],
  },
  {
    index: 3,
    id: 'neural-edge',
    code: 'ACT.03 // AUTONOMOUS & EDGE AI',
    kind: 'story',
    alignment: 'left',
    formation: 'synapse-knot',
    accent: '#a855f7',
    secondaryAccent: '#2dd4bf',
    cameraPos: [2.95, -0.45, 6.8],
    cameraTarget: [1.3, 0, 0],
    coreScale: 0.96,
    telemetry: 'LAYER.03: LLAMA.CPP 34.5 T/S // TFLITE 0.8% FA // QLORA GATE',
    navLabel: { ro: '03 · AI & Edge ML', en: '03 · AI & Edge ML' },
    kicker: {
      ro: 'CAPITOLUL III · INTELIGENȚĂ AUTONOMĂ & ON-DEVICE ML',
      en: 'CHAPTER III · AUTONOMOUS AGENTS & ON-DEVICE ML',
    },
    title: {
      ro: 'Inteligență locală, verificabilă și fără dependență de cloud.',
      en: 'Local, verifiable intelligence without cloud handcuffs.',
    },
    subtitle: {
      ro: 'Agenți de codare pe 6 GB VRAM cu fine-tuning nocturn QLoRA, clasificatoare acustice TFLite pe telefon și sisteme multi-agent.',
      en: 'Coding agents on 6 GB VRAM with nightly QLoRA training, on-device TFLite acoustic radar, and source-grounded B2B AI.',
    },
    description: {
      ro: 'Fie că antrenez un clasificator YAMNet/TFLite pentru persoane hipoacuzice cu 0.8% alarme false, rulez Qwen 9B la 34.5 tokeni/s cu auto-reparare JSON Schema în PetruAI sau construiesc motoare de negociere B2B în care fiecare cifră trimite la documentul sursă — pun inginerie riguroasă în jurul modelelor AI.',
      en: 'Whether training an on-device TFLite danger-sound model with 0.8% false alarms, running Qwen 9B locally at 34.5 tok/s with JSON-schema tool repair in PetruAI, or enforcing source citations on every number in B2B procurement — I wrap AI in deterministic engineering.',
    },
    stats: [
      { value: '34.5 tok/s', label: { ro: 'Inferență Locală pe 6 GB GPU', en: 'Offline Inference on 6 GB GPU' } },
      { value: '745 + 250', label: { ro: 'Teste Automate pe Proiectele AI', en: 'Automated Tests on AI Suites' } },
      { value: '0.8% FA', label: { ro: 'Rată Alarme False Audio TFLite', en: 'On-Device TFLite False Alarms' } },
    ],
    pills: ['llama.cpp / GGUF', 'QLoRA Fine-Tuning', 'PyTorch CUDA', 'TensorFlow Lite', 'sqlite-vec', 'Multi-Agent Systems', 'FastAPI'],
  },
  {
    index: 4,
    id: 'flagship-wavez',
    code: 'VAULT.01 // FLAGSHIP [1/6]',
    kind: 'flagship',
    alignment: 'left',
    formation: 'festival-galaxy',
    accent: '#f43f5e',
    secondaryAccent: '#38bdf8',
    cameraPos: [3.25, 0.65, 6.5],
    cameraTarget: [1.45, 0.05, 0],
    coreScale: 0.85,
    telemetry: 'NODE: WAVEZ // RFID->ESP32->API <1S // BLE OFFLINE MESH',
    navLabel: { ro: '04 · ★ WAVEZ', en: '04 · ★ WAVEZ' },
    kicker: { ro: 'PROIECT FLAGSHIP 01 / 06 · HACKSTAGE 2026', en: 'FLAGSHIP SYSTEM 01 / 06 · HACKSTAGE 2026' },
    title: { ro: 'WAVEZ', en: 'WAVEZ' },
    subtitle: {
      ro: 'Univers conectat de festivaluri cu poartă fizică Arduino RFID/ESP32, protecție smart-wallet pentru minori și mesh Bluetooth fără semnal.',
      en: 'Connected festival galaxy uniting a physical Arduino RFID/ESP32 laser gate, minor-safe smart wallets, and zero-signal Bluetooth mesh recovery.',
    },
    description: {
      ro: 'O singură aplicație pentru fani, părinți, artiști și organizatori — live pe valuri.onrender.com, cu APK mobil, asistent AI Claude și hardware real la poartă.',
      en: 'One unified platform for fans, parents, artists, and organizers — live at valuri.onrender.com with mobile APK, Claude AI, and physical gate hardware.',
    },
    projectId: 'wavez',
  },
  {
    index: 5,
    id: 'flagship-petruai',
    code: 'VAULT.02 // FLAGSHIP [2/6]',
    kind: 'flagship',
    alignment: 'right',
    formation: 'tensor-hypercube',
    accent: '#38bdf8',
    secondaryAccent: '#818cf8',
    cameraPos: [-3.25, 0.55, 6.4],
    cameraTarget: [-1.45, 0.05, 0],
    coreScale: 0.88,
    telemetry: 'NODE: PETRU.AI // QWEN 9B @ 34.5 TOK/S // 250+ PYTEST PASS',
    navLabel: { ro: '05 · ★ PetruAI', en: '05 · ★ PetruAI' },
    kicker: { ro: 'PROIECT FLAGSHIP 02 / 06 · LOCAL AI ENGINEERING', en: 'FLAGSHIP SYSTEM 02 / 06 · LOCAL AI ENGINEERING' },
    title: { ro: 'PetruAI', en: 'PetruAI' },
    subtitle: {
      ro: 'Agent de codare 100% offline în terminal (6 GB VRAM) cu faze DESIGN -> PLAN -> BUILD, căutare vectorială sqlite-vec și pipeline QLoRA propriu.',
      en: '100% offline terminal coding agent (6 GB VRAM) enforcing DESIGN -> PLAN -> BUILD phases, sqlite-vec code search, and nightly QLoRA fine-tuning.',
    },
    description: {
      ro: 'Construiește și verifică cap-coadă proiecte Python, TypeScript și Flutter dintr-un singur prompt, reparând automat apelurile de unelte JSON.',
      en: 'Builds, tests, and commits end-to-end Python, TypeScript, and Flutter codebases offline while validating and repairing malformed JSON tool calls.',
    },
    projectId: 'petru-ai',
  },
  {
    index: 6,
    id: 'flagship-echo',
    code: 'VAULT.03 // FLAGSHIP [3/6]',
    kind: 'flagship',
    alignment: 'left',
    formation: 'acoustic-wave',
    accent: '#2dd4bf',
    secondaryAccent: '#38bdf8',
    cameraPos: [3.2, -0.35, 6.5],
    cameraTarget: [1.4, 0, 0],
    coreScale: 0.86,
    telemetry: 'NODE: ECHO // 745 TESTS PASSING // ON-DEVICE TFLITE + ONNX',
    navLabel: { ro: '06 · ★ Echo', en: '06 · ★ Echo' },
    kicker: { ro: 'PROIECT FLAGSHIP 03 / 06 · ACCESSIBILITY HACKATHON', en: 'FLAGSHIP SYSTEM 03 / 06 · ACCESSIBILITY HACKATHON' },
    title: { ro: 'Echo', en: 'Echo' },
    subtitle: {
      ro: 'Accesibilitate live on-device pentru ședințe fizice: știe cine vorbește în sală, permite întrebări fără întrerupere și detectează alarme cu 0.8% erori.',
      en: 'On-device accessibility for physical meetings: speaker-aware captions, seamless Q&A relay, and TFLite danger-sound alerts at 0.8% false-alarm rate.',
    },
    description: {
      ro: '745 de teste automate, procesare audio 100% locală pe dispozitiv pentru confidențialitate totală, backend FastAPI + Supabase RLS.',
      en: 'Backed by 745 passing tests, zero-audio network boundary for complete room privacy, and FastAPI + Supabase RLS cloud sync.',
    },
    projectId: 'echo',
  },
  {
    index: 7,
    id: 'flagship-ubc',
    code: 'VAULT.04 // FLAGSHIP [4/6]',
    kind: 'flagship',
    alignment: 'right',
    formation: 'brutalist-monolith',
    accent: '#f59e0b',
    secondaryAccent: '#fb7185',
    cameraPos: [-3.3, 0.8, 6.6],
    cameraTarget: [-1.45, 0.05, 0],
    coreScale: 0.9,
    telemetry: 'NODE: UBC.RO // COMMERCIAL PRODUCTION // ZERO-FOUC ENGINE',
    navLabel: { ro: '07 · ★ UBC.ro', en: '07 · ★ UBC.ro' },
    kicker: { ro: 'PROIECT FLAGSHIP 04 / 06 · EXPERIENȚĂ COMERCIALĂ LIVE', en: 'FLAGSHIP SYSTEM 04 / 06 · LIVE COMMERCIAL PRODUCTION' },
    title: { ro: 'UBC.ro Platform', en: 'UBC.ro Platform' },
    subtitle: {
      ro: 'Unic dezvoltator full-stack pentru Union Business Company: calculator hidraulic de volum beton & autobetoniere, admin dashboard și SEO local.',
      en: 'Sole full-stack developer for Union Business Company: hydraulic concrete & mixer-fleet calculator, admin panel, security hardening, and local SEO.',
    },
    description: {
      ro: 'Platformă industrială comercială activă pe www.ubc.ro din iulie 2026, construită de la zero și menținută în producție.',
      en: 'Live commercial industrial platform serving customers at www.ubc.ro since July 2026 — designed, secured, and deployed solo from scratch.',
    },
    projectId: 'ubc',
  },
  {
    index: 8,
    id: 'flagship-sideout',
    code: 'VAULT.05 // FLAGSHIP [5/6]',
    kind: 'flagship',
    alignment: 'left',
    formation: 'tactical-court',
    accent: '#a78bfa',
    secondaryAccent: '#38bdf8',
    cameraPos: [3.15, 0.95, 6.6],
    cameraTarget: [1.4, 0, 0],
    coreScale: 0.86,
    telemetry: 'NODE: SIDEOUT // .NET 10 SIM + GODOT 4.7 // 7,000+ LOC C++',
    navLabel: { ro: '08 · ★ SIDEOUT', en: '08 · ★ SIDEOUT' },
    kicker: { ro: 'PROIECT FLAGSHIP 05 / 06 · GAME ENGINE & SIMULATION', en: 'FLAGSHIP SYSTEM 05 / 06 · GAME ENGINE & SIMULATION' },
    title: { ro: 'SIDEOUT · Volleyball Sim', en: 'SIDEOUT · Volleyball Sim' },
    subtitle: {
      ro: 'Joc tactic 6v6 cu decizii la fiecare atingere și fizică reală a mingii în .NET 10 + Godot 4.7, evoluat dintr-un simulator C++23 / SFML de 7.000+ linii.',
      en: 'Per-contact 6v6 tactical volleyball game with real ball-flight physics in .NET 10 + Godot 4.7, evolved from a 7,000+ LoC C++23 / SFML engine.',
    },
    description: {
      ro: 'Separare arhitecturală strictă între motorul matematic headless calibrat pe statistici profesioniste și renderer-ul grafic.',
      en: 'Clean architectural separation between a pro-calibrated headless simulation core, CLI analytics suite, and Direct3D/OpenGL renderer.',
    },
    projectId: 'sideout',
  },
  {
    index: 9,
    id: 'flagship-loki',
    code: 'VAULT.06 // FLAGSHIP [6/6]',
    kind: 'flagship',
    alignment: 'right',
    formation: 'hex-solar-grid',
    accent: '#34d399',
    secondaryAccent: '#38bdf8',
    cameraPos: [-3.2, 0.5, 6.5],
    cameraTarget: [-1.45, 0, 0],
    coreScale: 0.88,
    telemetry: 'NODE: LOKI SUITE // NEXT.JS 16 + DRIZZLE + AI PROCUREMENT',
    navLabel: { ro: '09 · ★ Loki Suite', en: '09 · ★ Loki Suite' },
    kicker: { ro: 'PROIECT FLAGSHIP 06 / 06 · E-COMMERCE & B2B AI', en: 'FLAGSHIP SYSTEM 06 / 06 · E-COMMERCE & B2B AI' },
    title: { ro: 'Loki Energy & Negotiator', en: 'Loki Energy & Negotiator' },
    subtitle: {
      ro: ' E-commerce B2C/B2B de stocare energie în Next.js 16 + Drizzle + PGlite WASM + Playwright E2E, cuplat cu asistent AI de negociere cu furnizorii.',
      en: 'Next.js 16 + Drizzle + WASM PGlite photovoltaic e-commerce with Playwright E2E, paired with a source-cited B2B supplier negotiation AI.',
    },
    description: {
      ro: 'Fațetare dinamică pe specificații tehnice, ledger auditabil de stoc/TVA și calcul de cost total de import cu sursă pe fiecare cifră.',
      en: 'Dynamic electrical-spec faceting, immutable variant stock ledgers, RBAC audit trails, and source-verified landed-cost procurement.',
    },
    projectId: 'loki-energy',
  },
  {
    index: 10,
    id: 'archive',
    code: 'SYS.10 // COMPLETE MATRIX [15]',
    kind: 'archive',
    alignment: 'center',
    formation: 'zenith-ring',
    accent: '#38bdf8',
    secondaryAccent: '#a78bfa',
    cameraPos: [0, 5.2, 8.6],
    cameraTarget: [0, 0, 0],
    coreScale: 0.68,
    telemetry: 'ARCHIVE: ALL 15 LOCAL & GITHUB SYSTEMS // STACK // TIMELINE',
    navLabel: { ro: '10 · Toate (15)', en: '10 · Archive (15)' },
    kicker: {
      ro: 'ARHIVA COMPLETĂ · TOATE CELE 15 PROIECTE, STACK TEHNIC & PARCURS',
      en: 'COMPLETE ENGINEERING MATRIX · ALL 15 PROJECTS, STACK & TIMELINE',
    },
    title: {
      ro: 'Toată munca mea, indexată.',
      en: 'The Complete Engineering Archive.',
    },
    subtitle: {
      ro: 'Filtrează toate cele 15 proiecte construite până acum și deschide oricare sistem pentru arhitectură, metrici și linkuri.',
      en: 'Filter all 15 engineered projects across AI, Full-Stack, Mobile/IoT, and Systems — click any card for full architecture & links.',
    },
    description: {
      ro: 'Derulează în interiorul arhivei pentru a explora proiectele, stack-ul tehnic și experiența; continuă scroll-ul la capăt pentru terminalul de contact.',
      en: 'Scroll inside the matrix to explore every project, technical skill cluster, and milestone; scroll past the end to enter the contact portal.',
    },
  },
  {
    index: 11,
    id: 'contact',
    code: 'SYS.11 // TRANSMISSION',
    kind: 'contact',
    alignment: 'center',
    formation: 'event-horizon',
    accent: '#38bdf8',
    secondaryAccent: '#2dd4bf',
    cameraPos: [0, 0.1, 7.2],
    cameraTarget: [0, 0, 0],
    coreScale: 1.12,
    telemetry: 'CHANNEL: OPEN // INTERNSHIP READY // BUCHAREST, RO',
    navLabel: { ro: '11 · Contact', en: '11 · Contact' },
    kicker: {
      ro: 'CAPITOLUL FINAL · PREGĂTIT PENTRU INTERNSHIP',
      en: 'FINAL TRANSMISSION · READY FOR INTERNSHIP IMPACT',
    },
    title: {
      ro: 'Hai să construim ceva memorabil.',
      en: 'Let’s build high-impact software.',
    },
    subtitle: {
      ro: 'Caut un rol de Software Engineering / Full-Stack / AI Intern în care să aduc aceeași energie, rigoare tehnică și viteză de execuție.',
      en: 'Seeking a Software Engineering / Full-Stack / AI Internship where I can bring strong systems fundamentals, ownership, and fast execution.',
    },
    description: {
      ro: 'Disponibil în București sau remote/hibrid. Descarcă CV-ul complet în PDF sau scrie-mi direct cu un singur click.',
      en: 'Available in Bucharest or hybrid/remote. Download my 1-page ATS resume PDF or reach out directly in one click.',
    },
  },
];

export const SKILL_CLUSTERS = [
  {
    id: 'languages',
    title: { ro: 'Limbaje de Programare', en: 'Core Languages' },
    accent: '#38bdf8',
    items: ['Python (3.11–3.14)', 'C++ (C++17/20/23)', 'TypeScript', 'JavaScript (ES6+)', 'C# (.NET 10)', 'Dart', 'Embedded C (ARM)', 'SQL & PL/SQL'],
  },
  {
    id: 'fullstack',
    title: { ro: 'Web, Mobile & Arhitectură', en: 'Full-Stack & Mobile' },
    accent: '#f59e0b',
    items: ['Next.js 16 & React 19', 'Node.js & Express', 'FastAPI', 'Django & WebSockets', 'Flutter 3.47 & Riverpod 3', 'Melos Monorepos', 'Three.js / WebGL', 'Modular SCSS / Tailwind'],
  },
  {
    id: 'ai-data',
    title: { ro: 'AI, On-Device ML & Date', en: 'AI, Edge ML & Databases' },
    accent: '#a855f7',
    items: ['llama.cpp & GGUF LLMs', 'QLoRA Fine-Tuning', 'PyTorch (CUDA)', 'TensorFlow Lite & ONNX', 'PostgreSQL & Supabase RLS', 'Drizzle ORM & PGlite', 'sqlite-vec & FTS5', 'Oracle DB & SQLite'],
  },
  {
    id: 'systems-devops',
    title: { ro: 'Sisteme, Hardware & DevOps', en: 'Systems, Hardware & Tooling' },
    accent: '#2dd4bf',
    items: ['Docker & Compose', 'GitHub Actions CI/CD', 'Vitest, Pytest & Playwright', 'pgTAP SQL Testing', 'ESP32, Arduino & RFID', 'Kalman & Physics Sim', 'CMake & Linux', 'AutoCAD 2D/3D'],
  },
];

export const TIMELINE = [
  {
    period: 'Iul 2026 – Prezent',
    periodEn: 'Jul 2026 – Present',
    role: {
      ro: 'Freelance Full-Stack Developer (Unic Dezvoltator)',
      en: 'Freelance Full-Stack Developer (Sole Developer)',
    },
    org: 'Union Business Company — ubc.ro',
    detail: {
      ro: 'Am arhitecturat, securizat și lansat în producție platforma web comercială ubc.ro: calculator interactiv de volum beton & flotă autobetoniere, temă duală zero-FOUC, panou admin, Helmet/rate-limit și SEO local Schema.org.',
      en: 'Designed, hardened, and shipped the live commercial platform ubc.ro: real-time concrete volume & mixer-truck estimator, zero-FOUC dual theme, admin panel, Helmet/rate-limiting, and Schema.org local SEO.',
    },
  },
  {
    period: 'Oct – Dec 2026',
    periodEn: 'Oct – Dec 2026',
    role: {
      ro: 'Hackathoane & Inginerie AI / Cyber-Physical',
      en: 'Hackathons & AI / Cyber-Physical Engineering Sprint',
    },
    org: 'WAVEZ (Hackstage) · Echo (Accessibility) · NXP Robotics · Crewd',
    detail: {
      ro: 'Am construit sisteme end-to-end sub presiune de timp: poartă hardware RFID/ESP32 + Bluetooth mesh (WAVEZ), subtitrare on-device cu 745 teste și TFLite 0.8% false alarms (Echo), monorepo Flutter cu 342 teste pgTAP (Crewd) și firmware Kalman pe ARM (NXP Cup).',
      en: 'Built high-reliability systems across hackathons: physical Arduino RFID/ESP32 gate + offline BLE mesh (WAVEZ), 745-test on-device accessibility platform (Echo), 342-pgTAP Flutter monorepo (Crewd), and encoderless Kalman ARM firmware.',
    },
  },
  {
    period: '2024 – Prezent',
    periodEn: '2024 – Present',
    role: {
      ro: 'Licență — Calculatoare și Tehnologia Informației (CTI, Anul III)',
      en: 'B.Sc. in Computer Science & Information Technology (CTI, 3rd Year)',
    },
    org: 'Universitatea din București — Facultatea de Matematică și Informatică (FMI)',
    detail: {
      ro: 'Structuri de Date & Algoritmi, OOP, Sisteme de Operare, Rețele de Calculatoare, Baze de Date Relaționale, Arhitectura Calculatoarelor & Assembly, Robotică & Prelucrarea Semnalelor.',
      en: 'Data Structures & Algorithms, OOP, Operating Systems, Computer Networks, Relational Databases, Computer Architecture & Assembly, Robotics & Signal Processing.',
    },
  },
];

export const CATEGORY_LABELS: Record<ProjectCategory, LocalizedText> = {
  all: { ro: 'Toate (15)', en: 'All Systems (15)' },
  ai: { ro: 'AI, LLM & Edge ML', en: 'AI, LLMs & Edge ML' },
  fullstack: { ro: 'Full-Stack & Web', en: 'Full-Stack & Web' },
  'mobile-iot': { ro: 'Mobile, IoT & Hardware', en: 'Mobile, IoT & Hardware' },
  systems: { ro: 'Sisteme, Jocuri & Simulare', en: 'Systems, Games & Sim' },
};
