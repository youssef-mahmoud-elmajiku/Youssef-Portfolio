'use strict';

/**
 * Youssef Mahmoud Portfolio — Executive Daylight Engine (EN/AR + Motion + Interactive Systems)
 */
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  // ----------------------------------------------------
  // 1. Bilingual Localization Dictionary (EN <-> AR)
  // ----------------------------------------------------
  const I18N = {
    en: {
      'brand.sub': 'Systems Architect • Class 2026',
      'nav.overview': 'Overview',
      'nav.services': 'Capabilities',
      'nav.systems': 'Systems',
      'nav.systems_full': 'Production Systems (26+)',
      'nav.resume': 'Scorecard',
      'nav.resume_full': '95/100 Scorecard & Timeline',
      'nav.blog': 'Insights',
      'nav.blog_full': 'Architecture Insights',
      'nav.faq': 'Technical FAQ',
      'nav.contact': 'Contact',
      'nav.search': 'Search',
      'nav.cv': 'ATS CV',
      'dock.home': 'Home',
      'dock.systems': 'Systems',
      'dock.cv': 'Scorecard',
      'dock.insights': 'Insights',
      'dock.wa': 'WhatsApp',
      'hero.available': 'Available for Senior Roles & Architecture',
      'hero.index': '95/100 Verified Engineering Index',
      'hero.name': 'Youssef Mahmoud',
      'hero.headline': 'Architecting Resilient Web, Mobile & AI Platforms.',
      'hero.bio1': 'Senior Software Engineer, Lead Mobile Architect, and Applied AI Engineer with <strong>7+ years of production delivery</strong> across enterprise backends, zero-knowledge cryptography, and scientific machine learning. Final-year Senior Computer Science student (<strong>Class of 2026</strong> — HTI Beni Suef).',
      'hero.bio2': 'From seismic ML workstations modeling <strong>72,583 global records</strong> and <strong>AES-256 GCM</strong> biometric mobile vaults to <strong>750+ module</strong> multi-vendor super-apps — built for velocity, clarity, and scale.',
      'hero.explore': 'Explore 26 Systems',
      'hero.download_cv': 'Download ATS CV',
      'hero.web_cv': 'Interactive CV',
      'hero.consult': 'Consult Now',
      'hero.location': 'Fayoum / Cairo, Egypt',
      'card.role_sub': 'Full Stack • Mobile • Applied AI Engineer',
      'card.badge': '✓ Verified • 2026',
      'card.details': 'View Blueprint',
      'card.code': 'Source Code',
      'kpi.years': 'Years Production Engineering',
      'kpi.years_sub': '2017 — Present Delivery',
      'kpi.systems': 'Shipped Systems & Apps',
      'kpi.systems_sub': 'Web, Mobile, AIoT & ERP',
      'kpi.index': 'Audited Engineering Index',
      'kpi.index_sub': 'Clean Architecture & Rigor',
      'kpi.records': 'Seismic Events Modeled',
      'kpi.records_sub': 'XGBoost + SHAP Explainable AI',
      'srv.eyebrow': '// CORE CAPABILITIES',
      'srv.title': 'Engineering Capabilities',
      'srv.subtitle': 'End-to-end systems design spanning distributed web backends, encrypted mobile architecture, and scientific AI pipelines.',
      'srv.c1_title': 'Full Stack Web Architecture',
      'srv.c1_desc': 'High-throughput SaaS platforms, multi-vendor marketplaces, and enterprise backends built with React 19, Next.js 15, Laravel 11, TypeScript, and Redis clusters.',
      'srv.c2_title': 'Encrypted Mobile Engineering',
      'srv.c2_desc': 'Offline-first cross-platform Flutter apps with Clean Architecture, Drift/SQLCipher local storage, and hardware biometric secure enclaves.',
      'srv.c3_title': 'Applied AI & Scientific ML',
      'srv.c3_desc': 'Explainable machine learning models (XGBoost, SHAP, Scikit-Learn), medical/agricultural CNN vision, and production Gemini LLM integrations.',
      'srv.c4_title': 'Executive UI Systems & Motion',
      'srv.c4_desc': 'Precision design tokens, multi-viewport fluid layouts (320px to 4K), accessible RTL/LTR interfaces, and GPU-accelerated GSAP motion.',
      'srv.c5_title': 'Enterprise ERP, POS & Security',
      'srv.c5_desc': 'Multi-branch POS ERPs, RS-232/ESC-POS hardware integrations, anti-cheat LMS portals, and AES-256 GCM client-side cryptography.',
      'srv.c6_title': 'Database Modeling & Performance',
      'srv.c6_desc': 'Relational schema normalization (MySQL, PostgreSQL, SQLite), Redis caching clusters reducing query latency by 60%, and structured SEO rich snippets.',
      'port.eyebrow': '// PRODUCTION ARSENAL',
      'port.title': 'Featured Systems & Engineering Portfolio',
      'port.subtitle': 'Select any platform to review architectural specs in English/Arabic or inspect live source trees inside the Read-Only Code Explorer.',
      'port.search': 'Filter by title or stack (e.g. Flutter, XGBoost, Laravel)...',
      'port.empty': 'No systems match your current filter or search query.',
      'port.reset': 'Reset Filters',
      'filter.all': 'All',
      'filter.web': 'Web development',
      'filter.apps': 'Applications',
      'filter.ai': 'AI & Machine Learning',
      'filter.ent': 'Enterprise & Systems',
      'res.eyebrow': '// AUDITED BENCHMARKS & CREDENTIALS',
      'res.title': 'Engineering Scorecard & Resume',
      'res.subtitle': 'Evaluated across 26+ verified production repositories spanning cloud web, mobile cryptography, and applied AI.',
      'res.open_cv': 'Open Web CV',
      'res.badge1': '95/100 Overall Engineering Index',
      'res.badge2': '4th Year Senior (Class of 2026)',
      'res.badge3': '7+ Years Production Delivery',
      'res.banner_summary': 'Comprehensive technical audit conducted across 26+ verified production codebases in enterprise web architecture, encrypted mobile engineering, and applied machine learning — reflecting senior architectural maturity and disciplined execution.',
      'sc.p1_t': 'System Architecture & Scalability',
      'sc.p1_d': '<strong>Project Proof:</strong> Engineered high-concurrency architecture in <em>Hawalek Super-App</em> (750+ backend files), enterprise supply chain in <em>Logistics ERP</em>, and multi-tenant management in <em>CodeZone LMS</em>.',
      'sc.p2_t': 'Mobile Security & Cryptography',
      'sc.p2_d': '<strong>Project Proof:</strong> Architected <em>ELMAJIKU Vault</em> implementing strict Zero-Knowledge client-side AES-256 GCM encryption, biometric secure enclave, and encrypted Drift/SQLite offline storage.',
      'sc.p3_t': 'Applied AI & Machine Learning',
      'sc.p3_d': '<strong>Project Proof:</strong> Developed <em>SeismoScope</em> (72,583 seismic records with XGBoost &amp; SHAP + 14 passing Pytest tests), <em>AI MedAssist</em> (ResNet-50 Grad-CAM), and <em>PlantGuardAI</em>.',
      'sc.p4_t': 'Modern Full Stack Web',
      'sc.p4_d': '<strong>Project Proof:</strong> Production-grade React 19, Next.js 15, TypeScript, Tailwind CSS, Express, and Laravel 11 across scalable web apps with SSR and fluid micro-interactions.',
      'sc.p5_t': 'Relational Database Modeling & ERD',
      'sc.p5_d': '<strong>Project Proof:</strong> Designed interactive ERD graph visualizers in <em>HotelFlow</em> (React Flow), normalized ledgers in <em>Cyber Finance</em>, and indexed MySQL/PostgreSQL/SQLite schemas.',
      'sc.p6_t': 'Code Quality & Test Automation',
      'sc.p6_d': '<strong>Project Proof:</strong> Modular Clean Architecture, strict typing in TypeScript &amp; Dart, automated test suites (Pytest, Pest), and real-time anti-cheat proctoring in examination portals.',
      'sc.p7_t': 'Technical Leadership & Delivery',
      'sc.p7_d': '<strong>Project Proof:</strong> Orchestrated end-to-end lifecycles from UX ideation to deployment, led platform coordination at <em>ENACTUS HTI</em>, and shipped native desktop &amp; mobile builds.',
      'skills.title': 'Technical Skills & Proficiency',
      'skills.all': 'All (14)',
      'skills.fm': 'Frontend & Mobile',
      'skills.bd': 'Backend & Data',
      'skills.ai': 'AI, ML & Security',
      'tl.exp_title': 'Professional Experience (7+ Years)',
      'tl.e1_t': 'Senior Full Stack Developer & Systems Architect',
      'tl.e1_d': '2021 — Present',
      'tl.e1_p': 'Leading enterprise web architectures (Laravel 11, React 19, Next.js 15, TypeScript) across Hawalek Super-App (750+ modules), Logistics ERP, and CodeZone LMS.',
      'tl.e2_t': 'Lead Mobile Application Architect (Flutter & Capacitor)',
      'tl.e2_d': '2020 — Present',
      'tl.e2_p': 'Architecting offline-first mobile apps with Clean Architecture, hardware biometric enclaves, client-side AES-256 GCM cryptography (ELMAJIKU Vault), and AI hubs.',
      'tl.e3_t': 'Lead AI & Machine Learning Engineer',
      'tl.e3_d': '2022 — Present',
      'tl.e3_p': 'Building scientific ML pipelines (SeismoScope: 72,583 seismic events with XGBoost & SHAP), clinical neuroimaging/ECG CNNs (AI MedAssist), agricultural vision, and LLM workflows.',
      'tl.e4_t': 'Full Stack Web Developer & Software Consultant',
      'tl.e4_p': 'Shipped commercial e-commerce storefronts (Sesame Shoes), Point-of-Sale retail systems, financial ledgers, and workflow automations.',
      'tl.e5_t': 'UI/UX & Frontend Specialist',
      'tl.e5_p': 'Crafted accessible responsive interfaces, custom design tokens, and interactive motion systems.',
      'tl.edu_title': 'Education & Diplomas',
      'tl.ed1_t': 'Higher Technological Institute – Beni Suef',
      'tl.ed1_d': '2022 — 2026 (Senior Year — Class of 2026)',
      'tl.ed1_p': 'B.Sc. in Computer Science — Software Engineering Department. Specializing in Distributed Architecture, Algorithmic Design, and Applied Machine Learning.',
      'tl.ed2_t': 'Full Stack Web Architecture Diploma',
      'tl.ed2_p': 'Advanced offline diploma mastering multi-tier enterprise architectures (React 19, Next.js 15, Laravel 11), RESTful APIs, and distributed SQL/Redis integration.',
      'tl.ed3_t': 'Flutter & Cross-Platform Mobile Engineering',
      'tl.ed3_p': 'Specialized training in Flutter, Dart, Clean Architecture, offline encrypted storage, and cross-platform deployment.',
      'tl.ed4_t': 'Frontend Architecture & Modern Frameworks',
      'tl.ed4_p': 'Intensive frontend systems engineering covering reactive state management, asynchronous data flows, and high-FPS UI rendering.',
      'tl.ed5_t': 'Advanced Programming & Algorithm Design',
      'tl.ed5_p': 'Deep dive into algorithms, object-oriented architecture patterns, memory profiling, and data structures.',
      'blog.eyebrow': '// ARCHITECTURE CASE STUDIES',
      'blog.title': 'Technical Insights & Engineering Notes',
      'blog.subtitle': 'In-depth engineering write-ups distilled from production systems. Select any note to inspect architecture details.',
      'blog.read': 'Read Architecture Note',
      'blog.inspect_code': 'Inspect Related System & Code',
      'blog.discuss': 'Discuss This Architecture',
      'blog.t4': '4 min read',
      'blog.t5': '5 min read',
      'blog.t6': '6 min read',
      'blog.t7': '7 min read',
      'blog.a1_cat': 'Mobile Architecture',
      'blog.a1_t': 'Zero-Knowledge Mobile Encryption: Building Biometric Vaults in Flutter',
      'blog.a1_p': 'Architecting offline-first security in Flutter with client-side AES-256 GCM encryption, hardware Secure Enclave integration, and biometric authentication.',
      'blog.a2_cat': 'Machine Learning',
      'blog.a2_t': 'Global Seismic Telemetry: XGBoost & Explainable SHAP AI at Scale',
      'blog.a2_p': 'Processing 72,583 earthquake records with Scikit-Learn & XGBoost pipelines, FastAPI microservices, and SHAP feature attributions in SeismoScope.',
      'blog.a3_cat': 'Full Stack Architecture',
      'blog.a3_t': 'Super-App Engineering: Scaling Laravel 11 & React 19 Backends',
      'blog.a3_p': 'Lessons designing 750+ backend files in Hawalek Super-App: multi-tenant dispatching, Redis caching clusters, and real-time commerce.',
      'blog.a4_cat': 'EdTech & Security',
      'blog.a4_t': 'Anti-Cheat Engineering: Securing Modern LMS Examination Portals',
      'blog.a4_p': 'Building intelligent browser lockdown, focus-loss telemetry, forensic student watermarking, and randomized proctoring in CodeZone LMS.',
      'blog.a5_cat': 'Applied AI / Edge',
      'blog.a5_t': 'Edge AI for Agriculture: Real-Time Mobile Crop Pathology',
      'blog.a5_p': 'Quantizing Convolutional Neural Networks (CNNs) with TensorFlow Lite for zero-latency offline crop diagnostics on field mobile devices.',
      'blog.a6_cat': 'Database Engineering',
      'blog.a6_t': 'Interactive Database ERD Visualizers in Enterprise Web Apps',
      'blog.a6_p': 'Implementing interactive schema graph modeling, foreign-key visualization, and live relational workflows using React Flow in HotelFlow.',
      'testi.eyebrow': '// PEER VALIDATION',
      'testi.title': 'Team & Colleagues Feedback',
      'faq.eyebrow': '// TECHNICAL INTERVIEW Q&A',
      'faq.title': 'Frequently Asked Questions',
      'faq.subtitle': 'Key engineering credentials, architecture practices, and direct availability details.',
      'faq.q1': 'Who is Youssef Mahmoud?',
      'faq.a1': '<strong>Youssef Mahmoud (يوسف محمود — Elmajiku)</strong> is a Senior Software Engineer with over 7 years of hands-on architecture experience across Full Stack Web Development (Laravel 11, React 19, Next.js 15), Cross-Platform Mobile Apps (Flutter, Clean Architecture), and Applied Artificial Intelligence (FastAPI, XGBoost, Scikit-Learn, TensorFlow, Google Gemini API). Currently in his 4th Senior Year in Computer Science (Class of 2026) at HTI Beni Suef.',
      'faq.q2': 'What engineering services does Youssef Mahmoud offer?',
      'faq.a2': 'Enterprise web platform architecture, offline-first Flutter applications with Zero-Knowledge AES-256 GCM cryptography, scientific ML telemetry pipelines, computer vision diagnostics, and anti-cheat LMS portals.',
      'faq.q3': 'What are his flagship software architectures?',
      'faq.a3': 'Flagship systems include <strong>SeismoScope 🌍</strong> (72,583 seismic events with XGBoost &amp; SHAP), <strong>ELMAJIKU Vault 🔐</strong> (Zero-Knowledge AES-256 Flutter vault), <strong>Hawalek Super-App 🚀</strong> (750+ file multi-vendor Laravel &amp; React platform), <strong>AI MedAssist 🩺</strong>, <strong>CodeZone LMS 🎓</strong>, and <strong>PlantGuardAI 🌿</strong>.',
      'faq.q4': 'Is Youssef available for full-time roles or technical consulting?',
      'faq.a4': 'Yes — open to Senior Software Engineer positions, Technical Lead roles, systems architecture consulting, and high-impact engineering contracts worldwide.',
      'faq.q5': 'How can I contact Youssef Mahmoud directly?',
      'faq.a5': 'Reach out directly via any verified official channel below for roles, source code licensing, or architecture consulting.',
      'contact.eyebrow': '// START A CONVERSATION',
      'contact.title': 'Contact & Collaboration',
      'contact.subtitle': 'Open for senior engineering roles, SaaS/AI architecture builds, and enterprise consulting.',
      'contact.email_lbl': 'Direct Email',
      'contact.wa_lbl': 'Phone / WhatsApp',
      'contact.form_title': 'Send a Direct Message',
      'contact.ph_name': 'Full name',
      'contact.ph_email': 'Email address',
      'contact.ph_msg': 'Tell me about your role, project, or architecture goals...',
      'contact.send': 'Send Message',
      'footer.brand': 'Youssef Mahmoud (Elmajiku) • Senior Software Engineer',
      'footer.cv': 'ATS Resume',
      'footer.copy': '© 2026 Youssef Mahmoud • Executive Engineering Edition',
      'cmd.ph': 'Search 26+ systems, tech stacks, sections, or actions...',
      'wa.fab': 'Direct Consultation',
      'pmodal.tab_overview': 'Overview & Blueprint',
      'pmodal.tab_overview_short': 'Overview',
      'pmodal.tab_code': 'Source Code & File Tree',
      'pmodal.tab_code_short': 'Code IDE',
      'pmodal.readonly': '🔒 Read-Only',
      'pmodal.depth': 'Implementation Mastery & Technical Depth:',
      'pmodal.tech': 'Technologies & Frameworks',
      'pmodal.arch_en': 'Architectural Overview & Engineering Details',
      'pmodal.highlights': 'Key Highlights & Verified Benchmarks',
      'pmodal.open_ide': 'Explore Source Files 🔒',
      'pmodal.req_wa': 'Request Full Source / Consultation'
    },
    ar: {
      'brand.sub': 'مهندس ومعماري برمجيات • دفعة 2026',
      'nav.overview': 'نظرة عامة',
      'nav.services': 'القدرات الهندسية',
      'nav.systems': 'الأنظمة',
      'nav.systems_full': 'المشاريع والأنظمة (26+)',
      'nav.resume': 'مؤشر التقييم',
      'nav.resume_full': 'مؤشر 95/100 والسيرة الذاتية',
      'nav.blog': 'مقالات تقنية',
      'nav.blog_full': 'دراسات وملاحظات معمارية',
      'nav.faq': 'الأسئلة الشائعة',
      'nav.contact': 'تواصل معي',
      'nav.search': 'بحث سريع',
      'nav.cv': 'السيرة ATS',
      'dock.home': 'الرئيسية',
      'dock.systems': 'المشاريع',
      'dock.cv': 'المهارات',
      'dock.insights': 'المقالات',
      'dock.wa': 'واتساب',
      'hero.available': 'متاح للوظائف القيادية والاستشارات المعمارية',
      'hero.index': 'مؤشر كفاءة هندسية موثق 95/100',
      'hero.name': 'يوسف محمود',
      'hero.headline': 'هندسة وتصميم منصات الويب والموبايل والذكاء الاصطناعي.',
      'hero.bio1': 'مهندس برمجيات أول (Senior Software Engineer)، ومعماري تطبيقات الموبايل والذكاء الاصطناعي التطبيقي بخبرة عملية تتجاوز <strong>7 سنوات في تطوير الأنظمة الإنتاجية</strong>. طالب بالفرقة الرابعة — سنة التخرج علوم حاسب (<strong>دفعة 2026</strong> — المعهد التكنولوجي العالي ببني سويف).',
      'hero.bio2': 'من أنظمة تعلم الآلة العلمية لتحليل <strong>72,583 سجل زلازل عالمي</strong> وخزائن التشفير <strong>AES-256 GCM</strong> إلى منصات السوبر-آب الضخمة بأكثر من <strong>750 ملفاً معمارياً</strong> — أنظمة مصممة للسرعة والأمان والقابلية للتوسع.',
      'hero.explore': 'استعراض 26 نظاماً',
      'hero.download_cv': 'تحميل السيرة الذاتية (PDF)',
      'hero.web_cv': 'السيرة التفاعلية',
      'hero.consult': 'استشارة فورية',
      'hero.location': 'الفيوم / القاهرة، مصر',
      'card.role_sub': 'Full Stack • Flutter • مهندس ذكاء اصطناعي',
      'card.badge': '✓ موثّق • 2026',
      'card.details': 'التفاصيل والمواصفات',
      'card.code': 'تصفح الكود',
      'kpi.years': 'سنوات الخبرة العملية',
      'kpi.years_sub': '2017 — حتى الآن إنتاج فعلي',
      'kpi.systems': 'نظام ومنصة متكاملة',
      'kpi.systems_sub': 'ويب، موبايل، AIoT، وERP',
      'kpi.index': 'مؤشر التقييم الهندسي',
      'kpi.index_sub': 'جودة الكود والمعمارية النظيفة',
      'kpi.records': 'سجل بيانات زلزالية',
      'kpi.records_sub': 'تحليل XGBoost وSHAP التفسيري',
      'srv.eyebrow': '// القدرات والخدمات الهندسية',
      'srv.title': 'القدرات الهندسية وبناء الأنظمة',
      'srv.subtitle': 'تصميم معماري شامل من الخوادم السحابية عالية الأداء وتطبيقات التشفير المحلية حتى نماذج الذكاء الاصطناعي.',
      'srv.c1_title': 'تطوير وهندسة تطبيقات الويب الكاملة',
      'srv.c1_desc': 'بناء منصات SaaS عالية التحمل وأسواق متعددة التجار وخوادم Laravel 11 وReact 19 وNext.js 15 وTypeScript مع تخزين Redis المؤقت.',
      'srv.c2_title': 'هندسة تطبيقات الموبايل المشفرة',
      'srv.c2_desc': 'تطوير تطبيقات Flutter تعمل دون إنترنت وفق معمارية Clean Architecture وتشفير Drift/SQLCipher والمصادقة البيومترية.',
      'srv.c3_title': 'الذكاء الاصطناعي التطبيقي وتعلم الآلة',
      'srv.c3_desc': 'نماذج تعلم آلة تفسيرية (XGBoost, SHAP, Scikit-Learn)، ورؤية حاسوبية طبية وزراعية بـ PyTorch وTensorFlow، وتكامل Gemini LLM.',
      'srv.c4_title': 'واجهات المستخدم الفائقة والحركة التفاعلية',
      'srv.c4_desc': 'تصميم أنظمة واجهات دقيقة متجاوبة مع جميع الشاشات من 320px حتى 4K، مع دعم كامل للغتين العربية والإنجليزية وحركة GSAP سلسة.',
      'srv.c5_title': 'أنظمة ERP ونقاط البيع والأمن السيبراني',
      'srv.c5_desc': 'بناء أنظمة المحاسبة والمخازن وPOS المتصلة بالطابعات والموازين (RS-232/ESC-POS)، وبوابات الاختبارات المراقبة ضد الغش.',
      'srv.c6_title': 'نمذجة قواعد البيانات وتحسين الأداء',
      'srv.c6_desc': 'تصميم قواعد MySQL وPostgreSQL وSQLite الاحترافية، وتقليص زمن الاستعلامات بنسبة 60% مع تهيئة محركات البحث JSON-LD.',
      'port.eyebrow': '// سجل الأعمال والأنظمة الإنتاجية',
      'port.title': 'المشاريع والأنظمة الهندسية الموثقة',
      'port.subtitle': 'اضغط على أي مشروع لعرض المواصفات الكاملة أو استعراض شجرة الملفات والكود المصدري في بيئة المعاينة الآمنة.',
      'port.search': 'ابحث باسم المشروع أو التقنية (مثل: Flutter, XGBoost, Laravel)...',
      'port.empty': 'لا توجد مشاريع مطابقة للتصفية أو عبارة البحث الحالية.',
      'port.reset': 'إعادة ضبط البحث',
      'filter.all': 'الكل',
      'filter.web': 'تطوير الويب',
      'filter.apps': 'تطبيقات الموبايل وسطح المكتب',
      'filter.ai': 'الذكاء الاصطناعي وتعلم الآلة',
      'filter.ent': 'الأنظمة والمؤسسات ERP',
      'res.eyebrow': '// التقييم الهندسي والسيرة الذاتية',
      'res.title': 'مؤشر الكفاءة والخبرات المهنية',
      'res.subtitle': 'تقييم فني شامل عبر 26+ مشروعاً فعلياً في الويب المؤسسي، تشفير الموبايل، والذكاء الاصطناعي.',
      'res.open_cv': 'فتح السيرة بالمتصفح',
      'res.badge1': 'مؤشر كفاءة هندسية عام 95/100',
      'res.badge2': 'الفرقة الرابعة حاسبات (دفعة 2026)',
      'res.badge3': 'خبرة إنتاجية +7 سنوات',
      'res.banner_summary': 'مراجعة وتقييم تقني شامل عبر أكثر من 26 قاعدة كود حقيقية في تطوير الويب المؤسسي، أمان تطبيقات الموبايل، وهندسة الذكاء الاصطناعي — تعكس نضجاً معمارياً ودقة في التنفيذ.',
      'sc.p1_t': 'معمارية الأنظمة والقابلية للتوسع',
      'sc.p1_d': '<strong>الدليل العملي:</strong> تصميم بنية معيارية في <em>منصة حواليك Super-App</em> (+750 ملف خلفية)، وإدارة سلاسل الإمداد <em>Logistics ERP</em>، وبوابة <em>CodeZone LMS</em>.',
      'sc.p2_t': 'أمن تطبيقات الموبايل والتشفير',
      'sc.p2_d': '<strong>الدليل العملي:</strong> تطوير <em>ELMAJIKU Vault</em> بتشفير محلي Zero-Knowledge AES-256 GCM ومصادقة بيومترية وقاعدة Drift/SQLite مشفرة.',
      'sc.p3_t': 'الذكاء الاصطناعي وتعلم الآلة التطبيقي',
      'sc.p3_d': '<strong>الدليل العملي:</strong> بناء <em>SeismoScope</em> (تحليل 72,583 زلزالاً بـ XGBoost وSHAP + 14 اختبار Pytest ناجح) و<em>AI MedAssist</em> و<em>PlantGuardAI</em>.',
      'sc.p4_t': 'تطوير الويب الحديث المتكامل',
      'sc.p4_d': '<strong>الدليل العملي:</strong> تطبيقات إنتاجية متقدمة بـ React 19 وNext.js 15 وTypeScript وTailwind CSS وLaravel 11.',
      'sc.p5_t': 'هندسة قواعد البيانات والـ ERD',
      'sc.p5_d': '<strong>الدليل العملي:</strong> محاكاة مخططات قواعد البيانات التفاعلية في <em>HotelFlow</em> ودفاتر الأستاذ في <em>Cyber Finance</em>.',
      'sc.p6_t': 'جودة الكود وأتمتة الاختبارات',
      'sc.p6_d': '<strong>الدليل العملي:</strong> Clean Architecture، وصرامة الأنواع بـ TypeScript وDart، واختبارات Pytest وPest وأنظمة مراقبة الاختبارات.',
      'sc.p7_t': 'القيادة التقنية وتسليم المشاريع',
      'sc.p7_d': '<strong>الدليل العملي:</strong> إدارة دورة حياة الأنظمة كاملة، والقيادة التقنية في فريق <em>ENACTUS HTI</em>، وإصدار تطبيقات الموبايل وسطح المكتب.',
      'skills.title': 'المهارات التقنية ومستوى الإتقان',
      'skills.all': 'الكل (14)',
      'skills.fm': 'الواجهات والموبايل',
      'skills.bd': 'الخوادم والبيانات',
      'skills.ai': 'الذكاء الاصطناعي والأمن',
      'tl.exp_title': 'الخبرة المهنية (+7 سنوات)',
      'tl.e1_t': 'مهندس تطوير ويب كامل ومعماري أنظمة أول',
      'tl.e1_d': '2021 — حتى الآن',
      'tl.e1_p': 'قيادة التصميم والبناء الهندسي لمنصات المؤسسات بـ Laravel 11 وReact 19 وNext.js 15 وTypeScript مثل حواليك Super-App ونظام المخازن اللوجستية وCodeZone LMS.',
      'tl.e2_t': 'معماري تطبيقات الموبايل الرئيسي (Flutter & Capacitor)',
      'tl.e2_d': '2020 — حتى الآن',
      'tl.e2_p': 'بناء تطبيقات موبايل متقدمة تعمل دون إنترنت مع Clean Architecture والتشفير المحلي AES-256 GCM (ELMAJIKU Vault) والمحاور الأكاديمية الذكية.',
      'tl.e3_t': 'مهندس الذكاء الاصطناعي وتعلم الآلة الرئيسي',
      'tl.e3_d': '2022 — حتى الآن',
      'tl.e3_p': 'تطوير خطوط معالجة تعلم الآلة العلمية (SeismoScope لـ 72,583 سجل زلزال بـ XGBoost وSHAP) وتشخيصات الأشعة وتخطيط القلب وPlantGuardAI.',
      'tl.e4_t': 'مطور ويب متكامل ومستشار برمجي',
      'tl.e4_p': 'تطوير متاجر التجارة الإلكترونية (Sesame Shoes)، وأنظمة الكاشير ونقاط البيع، والحسابات المالية، وأتمتة الأعمال.',
      'tl.e5_t': 'أخصائي واجهات المستخدم UI/UX والـ Frontend',
      'tl.e5_p': 'تصميم واجهات سريعة التجاوب ومتسقة مع أنظمة التصميم الحديثة وتأثيرات الحركة الاحترافية.',
      'tl.edu_title': 'التعليم والشهادات التقنية',
      'tl.ed1_t': 'المعهد التكنولوجي العالي – بني سويف',
      'tl.ed1_d': '2022 — 2026 (الفرقة الرابعة — سنة التخرج)',
      'tl.ed1_p': 'بكالوريوس علوم الحاسب — قسم هندسة البرمجيات. تخصص في معمارية البرمجيات المتقدمة، الأنظمة الموزعة، وتعلم الآلة التطبيقي.',
      'tl.ed2_t': 'دبلومة تطوير الويب المتكامل الاحترافية',
      'tl.ed2_p': 'إتقان المعماريات متعددة الطبقات باستخدام React 19 وNext.js 15 وLaravel 11، وتصميم REST APIs وتكامل Redis وقواعد البيانات.',
      'tl.ed3_t': 'دبلومة هندسة تطبيقات Flutter والموبايل',
      'tl.ed3_p': 'تخصص عملي في Flutter وDart وClean Architecture والتخزين المحلي المشفر والنشر عبر المنصات.',
      'tl.ed4_t': 'معمارية الواجهات الأمامية وإطارات العمل الحديثة',
      'tl.ed4_p': 'إدارة الحالة المتقدمة والتدفقات غير المتزامنة وتحسين أداء التصيير.',
      'tl.ed5_t': 'البرمجة المتقدمة وتصميم الخوارزميات',
      'tl.ed5_p': 'دراسة معمقة في الخوارزميات وهياكل البيانات وأنماط التصميم الهندسية.',
      'blog.eyebrow': '// دراسات حالة وملاحظات معمارية',
      'blog.title': 'المدونة التقنية والرؤى الهندسية',
      'blog.subtitle': 'شروحات معمارية مستخلصة من أنظمة حقيقية في بيئة الإنتاج. اضغط على أي مقال لقراءة التحليل الهندسي الكامل.',
      'blog.read': 'قراءة التحليل المعماري',
      'blog.inspect_code': 'معاينة النظام والكود المرتبط',
      'blog.discuss': 'ناقش هذه المعمارية',
      'blog.t4': '4 دقائق قراءة',
      'blog.t5': '5 دقائق قراءة',
      'blog.t6': '6 دقائق قراءة',
      'blog.t7': '7 دقائق قراءة',
      'blog.a1_cat': 'معمارية الموبايل',
      'blog.a1_t': 'التشفير دون معرفة الخادم Zero-Knowledge: بناء خزائن بيومترية في Flutter',
      'blog.a1_p': 'تصميم أمان يعمل دون إنترنت في Flutter مع تشفير AES-256 GCM المحلي وعزل مفاتيح Secure Enclave.',
      'blog.a2_cat': 'تعلم الآلة',
      'blog.a2_t': 'البيانات الزلزالية العالمية: XGBoost والذكاء التفسيري SHAP على نطاق واسع',
      'blog.a2_p': 'معالجة 72,583 سجل زلازل باستخدام Scikit-Learn وXGBoost وFastAPI وتفسير الخصائص عبر SHAP في SeismoScope.',
      'blog.a3_cat': 'معمارية الويب الكامل',
      'blog.a3_t': 'هندسة السوبر-آب: توسيع الخوادم عالية التحمل بـ Laravel 11 وReact 19',
      'blog.a3_p': 'دروس مستفادة من تصميم +750 ملف خلفية في منصة حواليك: توزيع الطلبات متعدد المستأجرين وRedis Cache.',
      'blog.a4_cat': 'التعليم والأمن السيبراني',
      'blog.a4_t': 'هندسة منع الغش: تأمين منصات الاختبارات التعليمية الحديثة',
      'blog.a4_p': 'تطوير مراقبة المتصفح، وتتبع فقدان التركيز، والعلامات المائية للطلاب في بوابة CodeZone LMS.',
      'blog.a5_cat': 'الذكاء الاصطناعي الطرفي',
      'blog.a5_t': 'الذكاء الاصطناعي للزراعة: تشخيص أمراض النباتات لحظياً على الهاتف',
      'blog.a5_p': 'تحسين الشبكات العصبية CNN وتقليص حجمها بـ TensorFlow Lite للعمل بدون إنترنت في الحقول.',
      'blog.a6_cat': 'هندسة قواعد البيانات',
      'blog.a6_t': 'مخططات ERD التفاعلية في تطبيقات الويب المؤسسية',
      'blog.a6_p': 'تنفيذ تمثيل الجداول والعلاقات والمفاتيح الأجنبية حياً عبر React Flow داخل نظام HotelFlow.',
      'testi.eyebrow': '// شهادات فريق العمل والزملاء',
      'testi.title': 'آراء وتقييمات الزملاء والمطورين',
      'faq.eyebrow': '// الأسئلة الشائعة والمقابلة التقنية',
      'faq.title': 'الأسئلة الشائعة والاستفسارات',
      'faq.subtitle': 'ملخص المؤهلات الهندسية، الممارسات المعمارية، وطرق التواصل المباشر.',
      'faq.q1': 'من هو المهندس يوسف محمود؟',
      'faq.a1': '<strong>يوسف محمود (Elmajiku)</strong> هو مهندس برمجيات أول بخبرة عملية تتجاوز 7 سنوات في تطوير الويب المتكامل (Laravel 11, React 19, Next.js 15)، وتطبيقات الموبايل (Flutter Clean Architecture)، والذكاء الاصطناعي التطبيقي (FastAPI, XGBoost, TensorFlow, Gemini API). طالب بالفرقة الرابعة علوم حاسب (دفعة 2026) بالمعهد التكنولوجي العالي.',
      'faq.q2': 'ما هي الخدمات الهندسية التي يقدمها المهندس يوسف؟',
      'faq.a2': 'معمارية منصات الويب والمؤسسات، تطبيقات الموبايل المشفرة AES-256 GCM، أنظمة تعلم الآلة والرؤية الحاسوبية، وأنظمة ERP/POS وبوابات التعليم المضادة للغش.',
      'faq.q3': 'ما هي أبرز المشاريع البرمجية التي طورها؟',
      'faq.a3': 'تشمل المشاريع الرائدة: <strong>SeismoScope 🌍</strong> (72,583 سجل زلزال بـ XGBoost وSHAP)، و<strong>ELMAJIKU Vault 🔐</strong> (خزينة مشفرة بـ Flutter)، و<strong>Hawalek Super-App 🚀</strong> (+750 ملفاً)، و<strong>AI MedAssist 🩺</strong>، و<strong>CodeZone LMS 🎓</strong>، و<strong>PlantGuardAI 🌿</strong>.',
      'faq.q4': 'هل المهندس يوسف متاح للتوظيف أو الاستشارات التقنية؟',
      'faq.a4': 'نعم، متاح لوظائف مهندس برمجيات أول (Senior Software Engineer)، وأدوار القيادة التقنية، والاستشارات المعمارية والمشاريع الاستراتيجية عن بُعد أو داخل مصر والخليج.',
      'faq.q5': 'كيف يمكنني التواصل مع المهندس يوسف محمود مباشرة؟',
      'faq.a5': 'يمكنك التواصل فوراً عبر البريد الإلكتروني أو واتساب أو لينكدإن أو جيت هب أدناه.',
      'contact.eyebrow': '// ابدأ محادثة مباشرة',
      'contact.title': 'التواصل والتعاون الهندسي',
      'contact.subtitle': 'متاح لفرص التوظيف الهندسية، وبناء منصات SaaS والذكاء الاصطناعي، والاستشارات التقنية.',
      'contact.email_lbl': 'البريد الإلكتروني الرسمي',
      'contact.wa_lbl': 'الهاتف / واتساب',
      'contact.form_title': 'إرسال رسالة مباشرة',
      'contact.ph_name': 'الاسم بالكامل',
      'contact.ph_email': 'البريد الإلكتروني',
      'contact.ph_msg': 'اكتب تفاصيل المشروع أو الفرصة الوظيفية أو الاستشارة...',
      'contact.send': 'إرسال الرسالة',
      'footer.brand': 'يوسف محمود (Elmajiku) • مهندس برمجيات أول',
      'footer.cv': 'السيرة ATS',
      'footer.copy': '© 2026 يوسف محمود • الإصدار الهندسي التنفيذي',
      'cmd.ph': 'ابحث في 26+ نظاماً، تقنية، قسماً، أو إجراءً سريعاً...',
      'wa.fab': 'استشارة / واتساب',
      'pmodal.tab_overview': 'نظرة عامة والمواصفات',
      'pmodal.tab_overview_short': 'نظرة عامة',
      'pmodal.tab_code': 'استعراض ملفات وهيكل الكود',
      'pmodal.tab_code_short': 'الكود',
      'pmodal.readonly': '🔒 للعرض فقط',
      'pmodal.depth': 'نسبة الإتقان والعمق التقني في التنفيذ:',
      'pmodal.tech': 'التقنيات وأطر العمل المستخدمة',
      'pmodal.arch_en': 'النظرة المعمارية والتفاصيل الهندسية (EN)',
      'pmodal.highlights': 'أبرز المميزات والنتائج الموثقة',
      'pmodal.open_ide': 'استعراض الملفات والكود 🔒',
      'pmodal.req_wa': 'طلب الكود الكامل أو استشارة عبر واتساب'
    }
  };

  let currentLang = 'en';
  try {
    const savedLang = localStorage.getItem('ym_portfolio_lang');
    if (savedLang === 'ar' || savedLang === 'en') currentLang = savedLang;
  } catch (_) {}

  const ROLES = {
    en: [
      'Senior Full Stack Architect (Laravel 11 & React 19)',
      'Lead Flutter & Zero-Knowledge Mobile Engineer',
      'Applied AI & Scientific ML Systems Engineer',
      'Enterprise ERP, POS & AIoT Systems Architect'
    ],
    ar: [
      'مهندس ومعماري الويب المتكامل (Laravel 11 & React 19)',
      'قائد تطوير تطبيقات Flutter والتشفير Zero-Knowledge',
      'مهندس الذكاء الاصطناعي وتعلم الآلة العلمي',
      'مصمم أنظمة المؤسسات ERP ونقاط البيع والأنظمة الذكية'
    ]
  };
  let roleIdx = 0;

  // Store original English short summaries cleanly before any toggling
  document.querySelectorAll('.project-short-desc').forEach(p => {
    p.dataset.enDesc = p.innerHTML;
  });

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    const langLabel = document.querySelector('[data-lang-label]');
    if (langLabel) langLabel.textContent = lang === 'ar' ? 'EN' : 'العربية';

    // Swap project card preview paragraphs cleanly between EN and Arabic summary
    document.querySelectorAll('.project-item').forEach(item => {
      const descEl = item.querySelector('.project-short-desc');
      if (!descEl) return;
      if (lang === 'ar' && item.dataset.descriptionAr) {
        descEl.textContent = item.dataset.descriptionAr;
      } else if (descEl.dataset.enDesc) {
        descEl.innerHTML = descEl.dataset.enDesc;
      }
    });

    const roleRotatorEl = document.querySelector('[data-role-rotator]');
    if (roleRotatorEl) {
      const arr = ROLES[lang] || ROLES.en;
      roleRotatorEl.textContent = arr[roleIdx % arr.length];
    }

    if (typeof updateProjectCountLabel === 'function') {
      updateProjectCountLabel();
    }

    try { localStorage.setItem('ym_portfolio_lang', lang); } catch (_) {}

    if (typeof window.ScrollTrigger !== 'undefined') {
      requestAnimationFrame(() => window.ScrollTrigger.refresh());
    }
    window.dispatchEvent(new CustomEvent('ym:langchange', { detail: { lang } }));
  }

  const langToggleBtn = document.querySelector('[data-lang-toggle]');
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
  }

  // ----------------------------------------------------
  // 2. Scroll Progress, Sticky Header & Gentle Card Tilt
  // ----------------------------------------------------
  const siteHeader = document.querySelector('[data-site-header]');
  const scrollProgressEl = document.querySelector('[data-scroll-progress]');

  const updateScrollEffects = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    if (scrollProgressEl) scrollProgressEl.style.width = `${pct}%`;
    if (siteHeader) siteHeader.classList.toggle('scrolled', scrollY > 18);
  };

  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  updateScrollEffects();

  if (hasFinePointer && !prefersReducedMotion) {
    try {
      // Global Mouse-Reactive Aura, Ring & Ambient Mesh Parallax
      const cursorAura = document.createElement('div');
      cursorAura.className = 'cursor-aura';
      cursorAura.setAttribute('aria-hidden', 'true');
      const cursorRing = document.createElement('div');
      cursorRing.className = 'cursor-ring';
      cursorRing.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cursorAura);
      document.body.appendChild(cursorRing);

      const meshBlue = document.querySelector('.mesh-wash--blue');
      const meshIndigo = document.querySelector('.mesh-wash--indigo');
      const meshTeal = document.querySelector('.mesh-wash--teal');

      let targetMX = window.innerWidth / 2;
      let targetMY = window.innerHeight / 2;
      let auraX = targetMX;
      let auraY = targetMY;
      let ringX = targetMX;
      let ringY = targetMY;
      let cursorVisible = false;

      window.addEventListener('pointermove', (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        targetMX = e.clientX;
        targetMY = e.clientY;
        if (!cursorVisible) {
          cursorVisible = true;
          cursorAura.classList.add('is-active');
          cursorRing.classList.add('is-active');
        }

        const overInteractive = e.target && typeof e.target.closest === 'function'
          ? e.target.closest('a, button, .project-item, .bento-card, .blog-post-item, .content-card, .direct-card, .guide3d-launcher')
          : null;
        cursorRing.classList.toggle('is-hovering', Boolean(overInteractive));
      }, { passive: true });

      window.addEventListener('pointerdown', () => cursorRing.classList.add('is-clicking'), { passive: true });
      window.addEventListener('pointerup', () => cursorRing.classList.remove('is-clicking'), { passive: true });
      document.addEventListener('mouseleave', () => {
        cursorVisible = false;
        cursorAura.classList.remove('is-active');
        cursorRing.classList.remove('is-active');
      });

      let lastSY = -1;
      (function animateMouseField() {
        const dxA = targetMX - auraX;
        const dyA = targetMY - auraY;
        const dxR = targetMX - ringX;
        const dyR = targetMY - ringY;
        const sy = (window.scrollY || 0) * 0.04;

        if (Math.abs(dxA) > 0.08 || Math.abs(dyA) > 0.08 || Math.abs(dxR) > 0.08 || Math.abs(dyR) > 0.08 || Math.abs(sy - lastSY) > 0.05) {
          auraX += dxA * 0.1;
          auraY += dyA * 0.1;
          ringX += dxR * 0.24;
          ringY += dyR * 0.24;
          lastSY = sy;

          cursorAura.style.transform = `translate3d(${auraX.toFixed(1)}px, ${auraY.toFixed(1)}px, 0) translate(-50%, -50%)`;
          cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;

          const nx = (auraX / Math.max(1, window.innerWidth)) - 0.5;
          const ny = (auraY / Math.max(1, window.innerHeight)) - 0.5;
          if (meshBlue) meshBlue.style.transform = `translate3d(${(nx * 36).toFixed(1)}px, ${(ny * 28 - sy).toFixed(1)}px, 0)`;
          if (meshIndigo) meshIndigo.style.transform = `translate3d(${(-nx * 44).toFixed(1)}px, ${(-ny * 32 + sy * 0.8).toFixed(1)}px, 0)`;
          if (meshTeal) meshTeal.style.transform = `translate3d(${(nx * 26).toFixed(1)}px, ${(ny * 36 - sy * 0.6).toFixed(1)}px, 0)`;
        }

        requestAnimationFrame(animateMouseField);
      })();

      // Executive Card 3D Tilt
      document.querySelectorAll('[data-tilt-card]').forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg)`;
        }, { passive: true });
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
      });

      // Interactive 3D Tilt + Radial Glare on All Bento, Project, KPI, Scorecard & Blog Cards
      const interactiveSurfaces = document.querySelectorAll('.bento-card, .project-item, .impact-card, .scorecard-item, .blog-post-item, .content-card, .direct-card');
      interactiveSurfaces.forEach(card => {
        card.classList.add('motion-surface');
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = ((e.clientX - rect.left) / rect.width) * 100;
          const py = ((e.clientY - rect.top) / rect.height) * 100;
          const rx = ((py / 100) - 0.5) * -6.5;
          const ry = ((px / 100) - 0.5) * 6.5;
          card.style.setProperty('--gx', `${px.toFixed(1)}%`);
          card.style.setProperty('--gy', `${py.toFixed(1)}%`);
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        }, { passive: true });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });

      // Magnetic Pull on Action Buttons & Social Pills
      document.querySelectorAll('[data-magnetic], .social-pill, .btn-exec-ghost, .btn-exec-whatsapp, .floating-whatsapp-trigger').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
          const dy = (e.clientY - rect.top - rect.height / 2) * 0.2;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }, { passive: true });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
    } catch (_) {}
  }

  // Kinetic Role Ticker
  const roleRotatorEl = document.querySelector('[data-role-rotator]');
  if (roleRotatorEl && !prefersReducedMotion) {
    setInterval(() => {
      roleRotatorEl.classList.add('is-switching');
      setTimeout(() => {
        const arr = ROLES[currentLang] || ROLES.en;
        roleIdx = (roleIdx + 1) % arr.length;
        roleRotatorEl.textContent = arr[roleIdx];
        roleRotatorEl.classList.remove('is-switching');
      }, 240);
    }, 3400);
  }

  // ----------------------------------------------------
  // 3. GSAP 3 + ScrollTrigger Choreography (Progressive Safe)
  // ----------------------------------------------------
  function initGSAPAnimations() {
    try {
      if (prefersReducedMotion || typeof window.gsap === 'undefined') return;
      const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    gsap.from('.gs-hero', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.from('.gs-hero-card', {
      y: 22,
      scale: 0.97,
      opacity: 0,
      duration: 0.68,
      delay: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    if (typeof window.ScrollTrigger !== 'undefined') {
      const hasDeepHash = Boolean(window.location.hash && window.location.hash !== '#about');

      document.querySelectorAll('.gs-reveal').forEach(el => {
        if (hasDeepHash && el.getBoundingClientRect().top <= window.innerHeight * 1.15) return;
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.52,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true
          }
        });
      });

      const staggerContainers = [
        '.impact-strip',
        '.services-bento',
        '.scorecard-grid',
        '.blog-posts-list',
        '.faq-accordion-list'
      ];
      staggerContainers.forEach(sel => {
        const container = document.querySelector(sel);
        if (!container) return;
        if (hasDeepHash && container.getBoundingClientRect().top <= window.innerHeight * 1.15) return;
        const items = container.querySelectorAll('.gs-stagger');
        if (items.length === 0) return;
        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: container,
            start: 'top 95%',
            once: true
          }
        });
      });

      window.ScrollTrigger.batch('.project-item.active', {
        interval: 0.08,
        batchMax: 6,
        start: 'top 94%',
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.05,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              overwrite: 'auto'
            }
          );
        }
      });

      document.querySelectorAll('[data-fill-width]').forEach(bar => {
        const targetWidth = bar.dataset.fillWidth || bar.style.width || '90%';
        gsap.fromTo(bar, { width: '0%' }, {
          width: targetWidth,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: { trigger: bar, start: 'top 94%', once: true }
        });
      });

      document.querySelectorAll('[data-count-to]').forEach(el => {
        const target = parseInt(el.dataset.countTo || '0', 10);
        const suffix = el.dataset.countSuffix || '';
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 0.75,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
          scrollTrigger: { trigger: el, start: 'top 94%', once: true }
        });
      });
    }
    } catch (_) {}
  }

  // --- Portfolio filter variables (hoisted before onReadyInit to avoid TDZ) ---
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const projectListEl = document.querySelector('[data-project-list]');
  const searchInput = document.querySelector('[data-project-search]');
  const countPill = document.querySelector('[data-project-count]');
  const emptyStateEl = document.querySelector('[data-portfolio-empty]');
  const resetFiltersBtn = document.querySelector('[data-reset-filters]');

  let activeCategory = 'all';
  let activeSearch = '';
  let lastVisibleCount = 26;
  let lastTotalCount = 26;

  function updateProjectCountLabel() {
    if (!countPill) return;
    countPill.textContent = currentLang === 'ar'
      ? `${lastVisibleCount} / ${lastTotalCount} نظام`
      : `${lastVisibleCount} / ${lastTotalCount} Systems`;
  }

  function onReadyInit() {
    applyLanguage(currentLang);
    initGSAPAnimations();
  }
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', onReadyInit);
  } else {
    onReadyInit();
  }
  window.addEventListener('load', () => {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  });

  // ----------------------------------------------------
  // 4. Navigation, Bottom Dock, ScrollSpy & Email Copy
  // ----------------------------------------------------
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const dockLinks = document.querySelectorAll('[data-dock-link]');
  const mobileToggle = document.querySelector('[data-mobile-nav-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-nav-drawer]');
  const mobileLinks = document.querySelectorAll('[data-mobile-nav-link]');
  const trackedSections = ['about', 'services', 'portfolio', 'resume', 'blog', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const setActiveNav = (targetId) => {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.navTarget === targetId);
    });
    dockLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.navTarget === targetId);
    });
  };

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    }, { rootMargin: '-20% 0px -45% 0px' });
    trackedSections.forEach(sec => spy.observe(sec));

    window.addEventListener('scroll', () => {
      if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 40)) {
        setActiveNav('contact');
      }
    }, { passive: true });
  }

  window.navigateToPage = function (targetPage) {
    const el = document.getElementById(targetPage);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setActiveNav(targetPage);
    }
  };

  const securityToast = document.querySelector('[data-security-toast]');
  let toastTimeout = null;

  function showToastMessage(message) {
    if (!securityToast) return;
    if (message) {
      const span = securityToast.querySelector('span');
      if (span) span.textContent = message;
    }
    securityToast.classList.add('active');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => securityToast.classList.remove('active'), 3400);
  }

  document.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', () => {
      const email = btn.dataset.copyEmail;
      if (navigator.clipboard && email) {
        navigator.clipboard.writeText(email).then(() => {
          showToastMessage(currentLang === 'ar' ? `تم نسخ البريد الإلكتروني: ${email}` : `Email copied: ${email}`);
        }).catch(() => {
          window.location.href = `mailto:${email}`;
        });
      }
    });
  });

  // ----------------------------------------------------
  // 5. Portfolio Filter (Language-Independent data-cat-key) + Live Search
  // (Variables & updateProjectCountLabel hoisted above onReadyInit)
  // ----------------------------------------------------

  const applyPortfolioFilters = (shouldAnimate = false) => {
    const projectItems = document.querySelectorAll('[data-filter-item]');
    let visibleCount = 0;
    const revealed = [];

    projectItems.forEach(item => {
      const itemCat = (item.dataset.category || '').toLowerCase();
      const categories = itemCat.split(',').map(c => c.trim());
      const catMatch =
        activeCategory === 'all' ||
        categories.includes(activeCategory) ||
        itemCat.includes(activeCategory);

      const searchHaystack = [
        item.dataset.title || '',
        item.dataset.tech || '',
        item.dataset.categoryTitle || '',
        item.dataset.description || '',
        item.dataset.descriptionAr || ''
      ].join(' ').toLowerCase();

      const searchMatch = !activeSearch || searchHaystack.includes(activeSearch);

      if (typeof window.gsap !== 'undefined') {
        window.gsap.killTweensOf(item);
        window.gsap.set(item, { clearProps: 'opacity,transform' });
      }

      if (catMatch && searchMatch) {
        item.classList.add('active');
        visibleCount++;
        revealed.push(item);
      } else {
        item.classList.remove('active');
      }
    });

    lastVisibleCount = visibleCount;
    lastTotalCount = projectItems.length;
    updateProjectCountLabel();

    if (shouldAnimate && !prefersReducedMotion && typeof window.gsap !== 'undefined' && revealed.length > 0) {
      window.gsap.fromTo(
        revealed,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.32, stagger: 0.025, ease: 'power2.out', clearProps: 'transform,opacity', overwrite: 'auto' }
      );
    }

    if (emptyStateEl) {
      emptyStateEl.style.display = visibleCount === 0 ? 'flex' : 'none';
    }
    if (typeof window.ScrollTrigger !== 'undefined') {
      requestAnimationFrame(() => window.ScrollTrigger.refresh());
    }
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      activeCategory = (this.dataset.catKey || this.textContent).trim().toLowerCase();
      applyPortfolioFilters(true);
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      activeSearch = e.target.value.trim().toLowerCase();
      applyPortfolioFilters(false);
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      activeCategory = 'all';
      activeSearch = '';
      if (searchInput) searchInput.value = '';
      filterBtns.forEach((b, idx) => b.classList.toggle('active', idx === 0));
      applyPortfolioFilters(true);
    });
  }

  applyPortfolioFilters(false);

  const skillTabs = document.querySelectorAll('[data-skill-filter]');
  const skillItems = document.querySelectorAll('[data-skill-cat]');
  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.skillFilter;
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      skillItems.forEach(item => {
        const show = target === 'all' || item.dataset.skillCat === target;
        item.classList.toggle('is-hidden', !show);
      });
      if (typeof window.ScrollTrigger !== 'undefined') {
        requestAnimationFrame(() => window.ScrollTrigger.refresh());
      }
    });
  });

  // ----------------------------------------------------
  // 6. Project Details & Secure Read-Only Code IDE Modal
  // ----------------------------------------------------
  const projectModalContainer = document.querySelector('[data-project-modal-container]');
  const projectModalCloseBtn = document.querySelector('[data-project-modal-close-btn]');
  const projectOverlay = document.querySelector('[data-project-overlay]');

  const pModalImg = document.querySelector('[data-project-modal-img]');
  const pModalTitle = document.querySelector('[data-project-modal-title]');
  const pModalCategory = document.querySelector('[data-project-modal-category]');
  const pModalExpPct = document.querySelector('[data-project-modal-exp-pct]');
  const pModalExpFill = document.querySelector('[data-project-modal-exp-fill]');
  const pModalTechTags = document.querySelector('[data-project-modal-tech-tags]');
  const pModalDesc = document.querySelector('[data-project-modal-desc]');
  const pModalDescAr = document.querySelector('[data-project-modal-desc-ar]');
  const pModalHighlights = document.querySelector('[data-project-modal-highlights]');

  const pModalTabBtns = document.querySelectorAll('[data-project-tab-btn]');
  const pModalViewPanes = document.querySelectorAll('[data-project-view]');
  const pModalSwitchExplorerBtn = document.querySelector('[data-modal-switch-explorer]');

  const ideProjectName = document.querySelector('[data-ide-project-name]');
  const ideActiveFilepath = document.querySelector('[data-ide-active-filepath]');
  const ideFileMeta = document.querySelector('[data-ide-file-meta]');
  const ideTabFilename = document.querySelector('[data-ide-tab-filename]');
  const ideFileTree = document.querySelector('[data-ide-file-tree]');
  const ideLineNumbers = document.querySelector('[data-ide-line-numbers]');
  const ideCodeContent = document.querySelector('[data-ide-code-content]');
  const projectIdeWindow = document.querySelector('[data-project-ide]');

  let currentActiveProjectId = 'seismoscope';
  let currentActiveProjectTitle = 'SeismoScope 🌍';

  function highlightSyntax(code, lang) {
    if (!code) return '';
    let text = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const tokens = [];
    const save = (cls, val) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${val}</span>`);
      return `\u0000TOK${idx}\u0000`;
    };

    if (lang === 'python') {
      text = text.replace(/("""[\s\S]*?"""|'''[\s\S]*?''')/g, m => save('tok-comment', m));
      text = text.replace(/(#[^\n]*)/g, m => save('tok-comment', m));
      text = text.replace(/(f?"[^"\n]*?"|f?'[^'\n]*?')/g, m => save('tok-str', m));
      text = text.replace(/\b(import|from|as|def|class|return|if|elif|else|for|while|try|except|finally|with|in|is|not|and|or|True|False|None|self|async|await|raise|yield)\b/g, m => save('tok-kw', m));
      text = text.replace(/\b(int|float|str|bool|dict|list|set|tuple|np|pd|Model|DataFrame|Series)\b/g, m => save('tok-type', m));
      text = text.replace(/\b([a-zA-Z_]\w*)(?=\()/g, m => save('tok-fn', m));
      text = text.replace(/\b(\d+(\.\d+)?)\b/g, m => save('tok-num', m));
    } else if (lang === 'php') {
      text = text.replace(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*|#[^\n]*)/g, m => save('tok-comment', m));
      text = text.replace(/("[^"\n]*?"|'[^'\n]*?')/g, m => save('tok-str', m));
      text = text.replace(/\b(namespace|use|class|public|protected|private|function|return|if|else|elseif|foreach|as|try|catch|new|throw|static|void|int|string|bool|array|float)\b/g, m => save('tok-kw', m));
      text = text.replace(/(\$[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*)/g, m => save('tok-type', m));
      text = text.replace(/\b([a-zA-Z_]\w*)(?=\()/g, m => save('tok-fn', m));
      text = text.replace(/\b(\d+(\.\d+)?)\b/g, m => save('tok-num', m));
    } else if (lang === 'yaml' || lang === 'yml') {
      text = text.replace(/(#[^\n]*)/g, m => save('tok-comment', m));
      text = text.replace(/("[^"\n]*?"|'[^'\n]*?')/g, m => save('tok-str', m));
      text = text.replace(/^(\s*-?\s*)([a-zA-Z0-9_-]+)(?=:)/gm, (_, p, k) => `${p}${save('tok-type', k)}`);
      text = text.replace(/\b(true|false|null)\b/gi, m => save('tok-kw', m));
      text = text.replace(/\b(\d+(\.\d+)?)\b/g, m => save('tok-num', m));
    } else {
      text = text.replace(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*)/g, m => save('tok-comment', m));
      text = text.replace(/("[^"\n]*?"|'[^'\n]*?'|`[^`]*?`)/g, m => save('tok-str', m));
      text = text.replace(/\b(import|export|from|const|let|var|function|class|return|if|else|async|await|new|this|extends|interface|type|implements|true|false|null|undefined|void|abstract|final|override)\b/g, m => save('tok-kw', m));
      text = text.replace(/\b(React|FC|useState|useEffect|useRef|Future|Widget|BuildContext|Bloc|State|Emitter|SecretKey|Uint8List)\b/g, m => save('tok-type', m));
      text = text.replace(/\b([a-zA-Z_]\w*)(?=\()/g, m => save('tok-fn', m));
      text = text.replace(/\b(\d+(\.\d+)?)\b/g, m => save('tok-num', m));
    }

    return text.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => tokens[parseInt(idx, 10)]);
  }

  function switchProjectModalTab(targetTab) {
    pModalTabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.projectTabBtn === targetTab);
    });
    pModalViewPanes.forEach(pane => {
      pane.classList.toggle('active', pane.dataset.projectView === targetTab);
    });
  }

  pModalTabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchProjectModalTab(btn.dataset.projectTabBtn));
  });

  if (pModalSwitchExplorerBtn) {
    pModalSwitchExplorerBtn.addEventListener('click', () => switchProjectModalTab('explorer'));
  }

  function renderFileInIde(fileObj, projectName) {
    if (!fileObj) return;
    const filename = fileObj.path.split('/').pop();
    if (ideProjectName) ideProjectName.textContent = projectName || 'Project';
    if (ideActiveFilepath) ideActiveFilepath.textContent = fileObj.path;
    if (ideTabFilename) ideTabFilename.textContent = filename;
    if (ideFileMeta) ideFileMeta.textContent = `${(fileObj.lang || 'CODE').toUpperCase()} • ${fileObj.size} • ${fileObj.lines} lines`;

    if (ideLineNumbers) {
      const actualLines = Math.max(fileObj.lines || 1, (fileObj.code || '').split('\n').length);
      let lineNumsStr = '';
      for (let i = 1; i <= actualLines; i++) lineNumsStr += i + '\n';
      ideLineNumbers.textContent = lineNumsStr;
    }

    if (ideCodeContent) {
      ideCodeContent.innerHTML = highlightSyntax(fileObj.code, fileObj.lang);
    }
  }

  function loadProjectFiles(projectId, projectTitle) {
    currentActiveProjectId = projectId;
    currentActiveProjectTitle = projectTitle;
    const db = window.PROJECT_FILES_DB || {};
    const projectData = db[projectId];

    if (!projectData || !projectData.files || projectData.files.length === 0) {
      if (ideFileTree) {
        ideFileTree.innerHTML = '<li class="ide-tree-item"><ion-icon name="document-text-outline"></ion-icon><span>Source files under NDA</span></li>';
      }
      if (ideCodeContent) {
        ideCodeContent.innerHTML = '<span class="tok-comment">// Project files and full enterprise architecture are available upon private consultation.\n// Contact Youssef Mahmoud via WhatsApp (01062981974) to request direct architectural review.</span>';
      }
      if (ideLineNumbers) ideLineNumbers.textContent = '1\n2';
      return;
    }

    if (ideFileTree) {
      ideFileTree.innerHTML = '';
      projectData.files.forEach((file, index) => {
        const li = document.createElement('li');
        li.className = `ide-tree-item ${index === 0 ? 'active' : ''}`;
        const ext = file.path.split('.').pop().toLowerCase();
        let iconName = 'document-outline';
        if (ext === 'py') iconName = 'logo-python';
        else if (['js', 'ts', 'tsx', 'jsx'].includes(ext)) iconName = 'logo-javascript';
        else if (ext === 'dart') iconName = 'code-slash-outline';
        else if (ext === 'php') iconName = 'server-outline';
        else if (ext === 'sql') iconName = 'file-tray-stacked-outline';
        else if (['yaml', 'yml', 'json'].includes(ext)) iconName = 'settings-outline';

        li.innerHTML = `<ion-icon name="${iconName}"></ion-icon><span>${file.path.split('/').pop()}</span>`;
        li.title = file.path;
        li.addEventListener('click', () => {
          ideFileTree.querySelectorAll('.ide-tree-item').forEach(x => x.classList.remove('active'));
          li.classList.add('active');
          renderFileInIde(file, projectData.name);
        });
        ideFileTree.appendChild(li);
      });
    }

    renderFileInIde(projectData.files[0], projectData.name);
  }

  function openProjectModalWithItem(item, tab = 'overview') {
    if (!projectModalContainer || !item) return;
    const data = item.dataset;
    const imgElem = item.querySelector('img');
    const pid = data.projectId || 'seismoscope';
    const title = data.title || 'Project';

    if (pModalImg) {
      pModalImg.src = data.img || (imgElem ? imgElem.src : '');
      pModalImg.alt = title;
      pModalImg.style.objectFit = pid === 'hawalek' ? 'contain' : 'cover';
      pModalImg.style.background = pid === 'hawalek' ? '#f8fafc' : '';
    }
    if (pModalTitle) pModalTitle.textContent = title;
    if (pModalCategory) pModalCategory.textContent = data.categoryTitle || data.category || '';

    const exp = data.experience || '90%';
    if (pModalExpPct) pModalExpPct.textContent = exp;
    if (pModalExpFill) pModalExpFill.style.width = exp;

    if (pModalTechTags) {
      pModalTechTags.innerHTML = '';
      if (data.tech) {
        data.tech.split(',').forEach(tag => {
          const span = document.createElement('span');
          span.className = 'project-tech-tag';
          span.textContent = tag.trim();
          pModalTechTags.appendChild(span);
        });
      }
    }

    if (pModalDesc) pModalDesc.textContent = data.description || '';
    if (pModalDescAr) pModalDescAr.textContent = data.descriptionAr || '';

    if (pModalHighlights) {
      pModalHighlights.innerHTML = '';
      if (data.highlights) {
        data.highlights.split('|').forEach(h => {
          const li = document.createElement('li');
          li.className = 'project-modal-highlight-item';
          li.innerHTML = `<ion-icon name="checkmark-circle-outline"></ion-icon><span>${h.trim()}</span>`;
          pModalHighlights.appendChild(li);
        });
      }
    }

    loadProjectFiles(pid, title);
    switchProjectModalTab(tab === 'explorer' ? 'explorer' : 'overview');
    projectModalContainer.classList.add('active');
    document.body.classList.add('modal-open');
    const pModalElem = projectModalContainer.querySelector('.project-modal');
    if (pModalElem) pModalElem.scrollTop = 0;
  }

  document.addEventListener('click', (e) => {
    const item = e.target && typeof e.target.closest === 'function' ? e.target.closest('[data-project-item]') : null;
    if (!item) return;
    e.preventDefault();
    const clickedFilesBadge = e.target.closest('.project-files-badge');
    openProjectModalWithItem(item, clickedFilesBadge ? 'explorer' : 'overview');
  });

  function closeProjectModal() {
    if (projectModalContainer) projectModalContainer.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  if (projectModalCloseBtn) projectModalCloseBtn.addEventListener('click', closeProjectModal);
  if (projectOverlay) projectOverlay.addEventListener('click', closeProjectModal);

  window.openProjectModalById = function (projectId, tab = 'overview') {
    const item = document.querySelector(`.project-item[data-project-id="${projectId}"]`);
    if (!item) return false;
    openProjectModalWithItem(item, tab);
    return true;
  };

  function checkUrlHashForProject() {
    const hash = window.location.hash;
    if (!hash) return;
    if (hash.startsWith('#project-')) {
      window.navigateToPage('portfolio');
      window.openProjectModalById(hash.replace('#project-', ''), 'overview');
    } else if (hash.startsWith('#code-')) {
      window.navigateToPage('portfolio');
      window.openProjectModalById(hash.replace('#code-', ''), 'explorer');
    }
  }
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', checkUrlHashForProject);
  } else {
    checkUrlHashForProject();
  }
  window.addEventListener('hashchange', checkUrlHashForProject);

  if (projectIdeWindow) {
    projectIdeWindow.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      showToastMessage('ملفات وهيكل المشروع مخصصة للمعاينة الفنية المباشرة فقط • غير مصرح بالتنزيل أو النسخ لحماية الملكية الفكرية.');
    });
    projectIdeWindow.addEventListener('copy', (e) => {
      e.preventDefault();
      showToastMessage('النسخ والتنزيل معطلان في وضع المعاينة الفنية الآمنة لحفظ حقوق الملكية الفكرية للمهندس يوسف محمود.');
    });
    projectIdeWindow.addEventListener('cut', e => e.preventDefault());
    projectIdeWindow.addEventListener('dragstart', e => e.preventDefault());
    projectIdeWindow.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && ['c', 's', 'p', 'u', 'a'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        showToastMessage('الاختصارات معطلة: هذا الكود مخصص للمعاينة فقط وغير مصرح بتنزيله أو نسخه.');
      }
    });
  }

  // ----------------------------------------------------
  // 7. Bilingual Blog Article Reader Modal
  // ----------------------------------------------------
  const BLOG_ARTICLES = {
    'zk-vault': {
      img: './assets/images/project-elmajiku-vault.png',
      projectId: 'elmajiku-vault',
      date: 'Jan 15, 2025',
      en: {
        title: 'Zero-Knowledge Mobile Encryption: Building Biometric Vaults in Flutter',
        category: 'Mobile Architecture',
        readTime: '5 min read',
        body: `
          <p>When designing <strong>ELMAJIKU Vault</strong>, the core engineering invariant was strict <em>Zero-Knowledge Offline Sovereignty</em>: sensitive user documents, SSH keys, and credentials must remain unreadable even if local device storage is extracted.</p>
          <h4>Cryptographic Architecture</h4>
          <ul>
            <li><strong>Key Derivation:</strong> Master secrets never hit disk. PBKDF2 with per-vault cryptographic salt derives a 256-bit key in memory.</li>
            <li><strong>Authenticated Encryption:</strong> All payloads are sealed via <strong>AES-256 GCM</strong> ensuring confidentiality and tamper verification via authentication tags.</li>
            <li><strong>Hardware Enclave Binding:</strong> Biometric unlock delegates wrapped key release to Android KeyStore / iOS Secure Enclave.</li>
            <li><strong>Encrypted Storage Layer:</strong> Structured metadata lives inside encrypted Drift/SQLCipher tables with zero cloud telemetry.</li>
          </ul>`
      },
      ar: {
        title: 'التشفير دون معرفة الخادم Zero-Knowledge: بناء خزائن بيومترية في Flutter',
        category: 'معمارية الموبايل',
        readTime: '5 دقائق قراءة',
        body: `
          <p>عند تصميم تطبيق <strong>ELMAJIKU Vault</strong>، كان الأساس الهندسي هو <em>السيادة الكاملة دون إنترنت</em>: حماية الوثائق ومفاتيح البيانات بحيث تبقى غير قابلة للقراءة حتى في حال سحب الذاكرة المحلية.</p>
          <h4>البنية التشفيرية للخزينة</h4>
          <ul>
            <li><strong>اشتقاق المفاتيح:</strong> لا يُحفظ المفتاح الرئيسي على القرص أبداً، ويُشتق مفتاح 256-بت داخل الذاكرة عبر PBKDF2.</li>
            <li><strong>تشفير مصادق AES-256 GCM:</strong> تأمين كافة الملفات والصور بوسوم تحقق تمنع أي تلاعب.</li>
            <li><strong>ربط المعالج الآمن للهاتف:</strong> فتح الخزينة ببصمة الإصبع أو الوجه عبر Android KeyStore / Secure Enclave.</li>
            <li><strong>قواعد بيانات Drift / SQLCipher:</strong> تخزين البيانات الوصفية داخل جداول SQLite مشفرة بالكامل محلياً.</li>
          </ul>`
      }
    },
    'seismic-ml': {
      img: './assets/images/project-seismoscope.png',
      projectId: 'seismoscope',
      date: 'Dec 28, 2024',
      en: {
        title: 'Global Seismic Telemetry: XGBoost & Explainable SHAP AI at Scale',
        category: 'Machine Learning',
        readTime: '6 min read',
        body: `
          <p><strong>SeismoScope</strong> processes <strong>72,583 verified global seismic events (2015–2024)</strong> into an interactive scientific workstation built with Python 3.12, PySide6 Qt, and FastAPI.</p>
          <h4>Pipeline &amp; Interpretability Highlights</h4>
          <ul>
            <li><strong>Geospatial &amp; Depth Engineering:</strong> RobustScaler normalization paired with DBSCAN tectonic clustering and azimuthal gap imputation.</li>
            <li><strong>5-Fold Stratified XGBoost:</strong> Classifies seismic magnitude tiers while avoiding class imbalance distortion.</li>
            <li><strong>Explainable AI with SHAP:</strong> TreeExplainer computes per-prediction Shapley feature attributions across depth, RMS error, and station counts.</li>
            <li><strong>Reliability:</strong> Validated end-to-end by 14 automated Pytest unit suites.</li>
          </ul>`
      },
      ar: {
        title: 'البيانات الزلزالية العالمية: XGBoost والذكاء التفسيري SHAP على نطاق واسع',
        category: 'تعلم الآلة',
        readTime: '6 دقائق قراءة',
        body: `
          <p>يقوم نظام <strong>SeismoScope</strong> بتحليل <strong>72,583 حدثاً زلزالياً عالمياً موثقاً (2015–2024)</strong> عبر تطبيق سطح مكتب علمي بـ Python 3.12 وPySide6 Qt وFastAPI.</p>
          <h4>مراحل المعالجة والذكاء التفسيري</h4>
          <ul>
            <li><strong>المعالجة الجيومكانية:</strong> توحيد المقاييس عبر RobustScaler وتجميع الصفائح التكتونية بخوارزمية DBSCAN.</li>
            <li><strong>تصنيف XGBoost الطبقي:</strong> تقييم شدة الزلازل بدقة عالية دون انحياز الفئات النادرة.</li>
            <li><strong>التفسير بالذكاء الاصطناعي SHAP:</strong> توضيح سبب كل تنبؤ بناءً على العمق الجيولوجي وعدد محطات الرصد.</li>
            <li><strong>الاعتمادية:</strong> مدعوم بـ 14 اختبار وحدة ناجح عبر Pytest.</li>
          </ul>`
      }
    },
    'hawalek-scale': {
      img: './assets/images/project-hawalek.png',
      projectId: 'hawalek',
      date: 'Nov 12, 2024',
      en: {
        title: 'Super-App Engineering: Scaling Laravel 11 & React 19 Backends',
        category: 'Full Stack Architecture',
        readTime: '7 min read',
        body: `
          <p>Architecting <strong>Hawalek Super-App (منصة حواليك)</strong> meant unifying multi-vendor storefronts, real-estate property listings with video tours, express delivery dispatch, and travel booking under 750+ modular backend files.</p>
          <h4>Key Scalability Decisions</h4>
          <ul>
            <li><strong>Modular Domain Boundaries:</strong> Clean controller/service separation across Marketplace, Real Estate, Delivery, and Payments.</li>
            <li><strong>Redis Caching &amp; Async Queues:</strong> Eliminated database read hotspots by caching catalog/geo lookups and offloading notifications to queue workers.</li>
            <li><strong>React 19 + TypeScript Frontend:</strong> Optimistic UI mutations and Vite chunk splitting keep mobile web crisp.</li>
          </ul>`
      },
      ar: {
        title: 'هندسة السوبر-آب: توسيع الخوادم عالية التحمل بـ Laravel 11 وReact 19',
        category: 'معمارية الويب الكامل',
        readTime: '7 دقائق قراءة',
        body: `
          <p>جمعت منصة <strong>حواليك Super-App</strong> بين دليل الأعمال والمتاجر متعددة التجار، وعروض العقارات بجولات الفيديو، وطلبات التوصيل، وحجوزات السفر داخل بنية معمارية تفوق 750 ملفاً برمجياً.</p>
          <h4>قرارات الأداء والتوسع</h4>
          <ul>
            <li><strong>فصل النطاقات البرمجية:</strong> تقسيم نظيف للخدمات بين السوق، العقارات، التوصيل، والمدفوعات.</li>
            <li><strong>التخزين المؤقت بـ Redis وطوابير المهام:</strong> تقليص ضغط استعلامات قاعدة البيانات وتشغيل الإشعارات في الخلفية.</li>
            <li><strong>واجهة React 19 + TypeScript:</strong> تجربة سريعة ومستجيبة مع تقسيم حزم Vite.</li>
          </ul>`
      }
    },
    'anticheat-lms': {
      img: './assets/images/CodeZone LMS & Anti-Cheat Examination Portal.jpeg',
      projectId: 'codezone',
      date: 'Aug 20, 2024',
      en: {
        title: 'Anti-Cheat Engineering: Securing Modern LMS Examination Portals',
        category: 'EdTech & Security',
        readTime: '5 min read',
        body: `
          <p><strong>CodeZone LMS</strong> combines academy course streaming and question banks with an active integrity engine designed to deter digital exam misconduct.</p>
          <h4>Proctoring &amp; Integrity Layers</h4>
          <ul>
            <li><strong>Fullscreen &amp; Visibility Telemetry:</strong> Instant detection of focus loss, tab switching, window blur, and split-screen attempts logged server-side.</li>
            <li><strong>Dynamic Forensic Watermarking:</strong> Overlays session-bound student identifiers across lecture videos and exam canvases.</li>
            <li><strong>Randomized Question Banks:</strong> Per-student question shuffling with automated grading and granular RBAC permissions.</li>
          </ul>`
      },
      ar: {
        title: 'هندسة منع الغش: تأمين منصات الاختبارات التعليمية الحديثة',
        category: 'التعليم والأمن السيبراني',
        readTime: '5 دقائق قراءة',
        body: `
          <p>تجمع منصة <strong>CodeZone LMS</strong> بين إدارة الدورات وبنوك الأسئلة وبين محرك مراقبة ذكي لحماية نزاهة الاختبارات الإلكترونية.</p>
          <h4>طبقات الحماية والمراقبة</h4>
          <ul>
            <li><strong>تتبع تغيير النوافذ والتركيز:</strong> تسجيل فوري لأي محاولة لفتح تبويبات خارجية أو الخروج من وضع ملء الشاشة.</li>
            <li><strong>العلامة المائية الديناميكية:</strong> طباعة معرف الطالب وجلسته لمنع تسريب الفيديوهات والأسئلة.</li>
            <li><strong>خلط الأسئلة الآلي والصلاحيات:</strong> توزيع عشوائي للأسئلة وتصحيح لحظي مع صلاحيات RBAC دقيقة.</li>
          </ul>`
      }
    },
    'edge-cnn': {
      img: './assets/images/PlantGuardAI Crop Disease Diagnostics Ecosystem.jpg',
      projectId: 'plantguard',
      date: 'Jun 18, 2024',
      en: {
        title: 'Edge AI for Agriculture: Real-Time Mobile Crop Pathology',
        category: 'Applied AI / Edge',
        readTime: '6 min read',
        body: `
          <p>In rural agricultural zones, reliable internet cannot be assumed. <strong>PlantGuardAI</strong> brings Convolutional Neural Network (CNN) leaf pathology inference directly onto field mobile devices.</p>
          <h4>Multi-Platform AI Pipeline</h4>
          <ul>
            <li><strong>Model Quantization:</strong> Trained TensorFlow/Keras CNN classifiers exported to TensorFlow Lite for sub-second on-device inference.</li>
            <li><strong>OpenCV Pre-Processing:</strong> Automated leaf segmentation and lighting normalization reduce field noise before evaluation.</li>
            <li><strong>Unified Ecosystem:</strong> Flutter mobile client connected with a Next.js analytics dashboard and Python microservices.</li>
          </ul>`
      },
      ar: {
        title: 'الذكاء الاصطناعي للزراعة: تشخيص أمراض النباتات لحظياً على الهاتف',
        category: 'الذكاء الاصطناعي الطرفي',
        readTime: '6 دقائق قراءة',
        body: `
          <p>في المناطق الزراعية قد لا يتوفر اتصال مستمر بالإنترنت؛ لذا ينقل نظام <strong>PlantGuardAI</strong> نماذج الشبكات العصبية CNN لتشخيص أمراض أوراق المحاصيل مباشرة على الهاتف.</p>
          <h4>منظومة الذكاء الاصطناعي</h4>
          <ul>
            <li><strong>ضغط النماذج بـ TensorFlow Lite:</strong> استدلال لحظي في أجزاء من الثانية دون خادم خارجي.</li>
            <li><strong>معالجة الصور بـ OpenCV:</strong> عزل الأوراق وتحسين الإضاءة قبل إدخال الصورة للنموذج.</li>
            <li><strong>منظومة متكاملة:</strong> تطبيق Flutter للميدان ولوحة متابعة عبر الويب وخدمات Python.</li>
          </ul>`
      }
    },
    'erd-graph': {
      img: './assets/images/HotelFlow Visual Database & Hotel Management.jpg',
      projectId: 'hotelflow',
      date: 'Mar 05, 2024',
      en: {
        title: 'Interactive Database ERD Visualizers in Enterprise Web Apps',
        category: 'Database Engineering',
        readTime: '4 min read',
        body: `
          <p><strong>HotelFlow</strong> bridges operational Property Management (reservations, room status, billing) with an interactive live Entity-Relationship Diagram (ERD) canvas powered by React Flow.</p>
          <h4>Topology &amp; Operational Sync</h4>
          <ul>
            <li><strong>Interactive Schema Nodes:</strong> Tables, primary/foreign keys, and cardinalities render as draggable graph nodes with live splines.</li>
            <li><strong>Live Workflow Feedback:</strong> Triggering check-in or billing flows highlights affected relational tables and SQL transactions in real time.</li>
          </ul>`
      },
      ar: {
        title: 'مخططات ERD التفاعلية في تطبيقات الويب المؤسسية',
        category: 'هندسة قواعد البيانات',
        readTime: '4 دقائق قراءة',
        body: `
          <p>يربط نظام <strong>HotelFlow</strong> بين التشغيل الفعلي لإدارة الفنادق (الحجوزات، الغرف، الفوترة) وبين مخطط علاقات قواعد بيانات تفاعلي حي مبني عبر React Flow.</p>
          <h4>المزامنة الحية للبيانات</h4>
          <ul>
            <li><strong>عقد الجداول التفاعلية:</strong> عرض المفاتيح الأساسية والأجنبية وعلاقات الجداول بصرياً بشكل تفاعلي.</li>
            <li><strong>تتبع العمليات لحظياً:</strong> عند إتمام حجز أو فاتورة يتم إبراز الجداول المتأثرة وسجل معاملات SQL مباشرة.</li>
          </ul>`
      }
    }
  };

  const blogModalContainer = document.querySelector('[data-blog-modal-container]');
  const blogOverlay = document.querySelector('[data-blog-overlay]');
  const blogCloseBtn = document.querySelector('[data-blog-close-btn]');
  const blogModalImg = document.querySelector('[data-blog-modal-img]');
  const blogModalCat = document.querySelector('[data-blog-modal-category]');
  const blogModalDate = document.querySelector('[data-blog-modal-date]');
  const blogModalRead = document.querySelector('[data-blog-modal-readtime]');
  const blogModalTitle = document.querySelector('[data-blog-modal-title]');
  const blogModalContent = document.querySelector('[data-blog-modal-content]');
  const blogOpenProjectBtn = document.querySelector('[data-blog-open-project]');
  let activeBlogProjectId = null;

  function closeBlogModal() {
    if (blogModalContainer) blogModalContainer.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-blog-trigger]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const base = BLOG_ARTICLES[trigger.dataset.blogId];
      if (!base || !blogModalContainer) return;
      const article = base[currentLang] || base.en;

      if (blogModalImg) {
        blogModalImg.src = base.img;
        blogModalImg.alt = article.title;
        blogModalImg.style.objectFit = base.projectId === 'hawalek' ? 'contain' : 'cover';
        blogModalImg.style.background = base.projectId === 'hawalek' ? '#f8fafc' : '';
      }
      if (blogModalCat) blogModalCat.textContent = article.category;
      if (blogModalDate) blogModalDate.textContent = base.date;
      if (blogModalRead) blogModalRead.textContent = article.readTime;
      if (blogModalTitle) blogModalTitle.textContent = article.title;
      if (blogModalContent) blogModalContent.innerHTML = article.body;
      activeBlogProjectId = base.projectId;

      blogModalContainer.classList.add('active');
      document.body.classList.add('modal-open');
    });
  });

  if (blogCloseBtn) blogCloseBtn.addEventListener('click', closeBlogModal);
  if (blogOverlay) blogOverlay.addEventListener('click', closeBlogModal);
  if (blogOpenProjectBtn) {
    blogOpenProjectBtn.addEventListener('click', () => {
      closeBlogModal();
      if (activeBlogProjectId) window.openProjectModalById(activeBlogProjectId, 'explorer');
    });
  }

  // ----------------------------------------------------
  // 8. Testimonials Carousel (RTL-Aware) & Modal
  // ----------------------------------------------------
  const testimonialsItems = document.querySelectorAll('[data-testimonials-item]');
  const modalContainer = document.querySelector('[data-modal-container]');
  const modalTitle = document.querySelector('[data-modal-title]');
  const modalText = document.querySelector('[data-modal-text]');
  const modalImg = document.querySelector('[data-modal-img]');
  const modalTime = document.querySelector('.testimonials-modal time');
  const modalCloseBtn = document.querySelector('[data-modal-close-btn]');
  const overlay = document.querySelector('[data-overlay]');
  const testimonialsList = document.querySelector('.testimonials-list');
  const testiPrevBtn = document.querySelector('[data-testi-prev]');
  const testiNextBtn = document.querySelector('[data-testi-next]');

  const closeTestimonialModal = () => {
    if (modalContainer) modalContainer.classList.remove('active');
    document.body.classList.remove('modal-open');
  };

  testimonialsItems.forEach(item => {
    item.addEventListener('click', () => {
      const itemTitle = item.querySelector('[data-testimonials-title]');
      const itemText = item.querySelector('[data-testimonials-text]');
      const itemImg = item.querySelector('[data-testimonials-avatar]');
      const itemTime = item.querySelector('.testimonials-date time');

      if (modalTitle && itemTitle) modalTitle.innerHTML = itemTitle.innerHTML;
      if (modalText && itemText) modalText.innerHTML = itemText.innerHTML;
      if (modalImg && itemImg) {
        modalImg.src = itemImg.src;
        modalImg.alt = itemImg.alt;
      }
      if (modalTime && itemTime) {
        modalTime.innerHTML = itemTime.innerHTML;
        modalTime.setAttribute('datetime', itemTime.getAttribute('datetime') || '');
      }
      if (modalContainer) {
        modalContainer.classList.add('active');
        document.body.classList.add('modal-open');
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeTestimonialModal);
  if (overlay) overlay.addEventListener('click', closeTestimonialModal);

  if (testimonialsList) {
    let isHovered = false;
    testimonialsList.addEventListener('mouseenter', () => { isHovered = true; });
    testimonialsList.addEventListener('mouseleave', () => { isHovered = false; });

    if (testiPrevBtn) {
      testiPrevBtn.addEventListener('click', () => {
        const dirSign = document.documentElement.dir === 'rtl' ? -1 : 1;
        testimonialsList.scrollBy({ left: -370 * dirSign, behavior: 'smooth' });
      });
    }
    if (testiNextBtn) {
      testiNextBtn.addEventListener('click', () => {
        const dirSign = document.documentElement.dir === 'rtl' ? -1 : 1;
        testimonialsList.scrollBy({ left: 370 * dirSign, behavior: 'smooth' });
      });
    }

    if (!prefersReducedMotion) {
      setInterval(() => {
        if (isHovered || document.documentElement.dir === 'rtl') return;
        const maxScroll = testimonialsList.scrollWidth - testimonialsList.clientWidth;
        if (maxScroll <= 0) return;
        if (testimonialsList.scrollLeft >= maxScroll - 2) {
          testimonialsList.scrollLeft = 0;
        } else {
          testimonialsList.scrollLeft += 1;
        }
      }, 36);
    }
  }

  // ----------------------------------------------------
  // 9. FAQ Accordion
  // ----------------------------------------------------
  document.querySelectorAll('[data-faq-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isActive = item.classList.toggle('active');
      btn.setAttribute('aria-expanded', String(isActive));
      if (typeof window.ScrollTrigger !== 'undefined') {
        requestAnimationFrame(() => window.ScrollTrigger.refresh());
      }
    });
  });

  // ----------------------------------------------------
  // 10. Command Palette (Ctrl+K / Cmd+K)
  // ----------------------------------------------------
  const cmdModal = document.querySelector('[data-cmd-modal]');
  const cmdOverlay = document.querySelector('[data-cmd-overlay]');
  const cmdCloseBtn = document.querySelector('[data-cmd-close]');
  const cmdInput = document.querySelector('[data-cmd-input]');
  const cmdResults = document.querySelector('[data-cmd-results]');

  const buildCommandEntries = () => {
    const isAr = currentLang === 'ar';
    const entries = [
      { title: isAr ? 'نظرة عامة ومؤشرات الأداء' : 'Overview & Live Telemetry', tag: isAr ? 'قسم' : 'Section', icon: 'home-outline', run: () => window.navigateToPage('about') },
      { title: isAr ? 'القدرات والخدمات الهندسية' : 'Engineering Capabilities (6 Pillars)', tag: isAr ? 'قسم' : 'Section', icon: 'layers-outline', run: () => window.navigateToPage('services') },
      { title: isAr ? 'معرض الأنظمة الإنتاجية (26+)' : 'Production Systems Arsenal (26+)', tag: isAr ? 'قسم' : 'Section', icon: 'rocket-outline', run: () => window.navigateToPage('portfolio') },
      { title: isAr ? 'مؤشر الكفاءة 95/100 والسيرة' : '95/100 Scorecard, Skills & Timeline', tag: isAr ? 'قسم' : 'Section', icon: 'ribbon-outline', run: () => window.navigateToPage('resume') },
      { title: isAr ? 'المقالات والدراسات المعمارية' : 'Technical Architecture Blog', tag: isAr ? 'قسم' : 'Section', icon: 'newspaper-outline', run: () => window.navigateToPage('blog') },
      { title: isAr ? 'تحميل السيرة الذاتية ATS (PDF)' : 'Download ATS Resume (PDF)', tag: isAr ? 'إجراء' : 'Action', icon: 'download-outline', run: () => window.open('./Youssef_Mahmoud_Senior_Software_Engineer_CV.pdf', '_blank') },
      { title: isAr ? 'تبديل لغة العرض (EN / عربي)' : 'Switch Language (English / العربية)', tag: isAr ? 'إجراء' : 'Action', icon: 'globe-outline', run: () => applyLanguage(isAr ? 'en' : 'ar') },
      { title: isAr ? 'جولة تعريفية 3D وقصة يوسف (المرشد الذكي)' : 'Start 3D Guided Tour & Story (Maji)', tag: isAr ? 'مرشد 3D' : '3D Guide', icon: 'sparkles-outline', run: () => { if (typeof window.startPortfolioGuideTour === 'function') window.startPortfolioGuideTour(0); } },
      { title: isAr ? 'حجز استشارة مباشرة عبر واتساب' : 'Book WhatsApp Consultation', tag: isAr ? 'إجراء' : 'Action', icon: 'logo-whatsapp', run: () => openWhatsAppLeadModal(currentActiveProjectTitle) }
    ];

    document.querySelectorAll('[data-project-item]').forEach(el => {
      const pid = el.dataset.projectId;
      const title = el.dataset.title || pid;
      const tech = el.dataset.tech || '';
      entries.push({
        title,
        tag: `Code • ${tech.split(',')[0]}`,
        icon: 'code-slash-outline',
        search: `${title} ${tech} ${el.dataset.category || ''}`,
        run: () => window.openProjectModalById(pid, 'overview')
      });
    });
    return entries;
  };

  function renderCmdResults(query = '') {
    if (!cmdResults) return;
    const q = query.trim().toLowerCase();
    const list = buildCommandEntries().filter(item => {
      const hay = (item.search || item.title + ' ' + item.tag).toLowerCase();
      return !q || hay.includes(q);
    }).slice(0, 12);

    cmdResults.innerHTML = '';
    list.forEach(entry => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item';
      btn.innerHTML = `
        <span class="cmd-item-left">
          <ion-icon name="${entry.icon}"></ion-icon>
          <span class="cmd-item-title">${entry.title}</span>
        </span>
        <span class="cmd-item-tag">${entry.tag}</span>
      `;
      btn.addEventListener('click', () => {
        closeCmdPalette();
        entry.run();
      });
      cmdResults.appendChild(btn);
    });
  }

  function openCmdPalette() {
    if (!cmdModal) return;
    cmdModal.classList.add('active');
    document.body.classList.add('modal-open');
    renderCmdResults('');
    setTimeout(() => { if (cmdInput) { cmdInput.value = ''; cmdInput.focus(); } }, 50);
  }

  function closeCmdPalette() {
    if (cmdModal) cmdModal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-cmd-open]').forEach(b => b.addEventListener('click', openCmdPalette));
  if (cmdCloseBtn) cmdCloseBtn.addEventListener('click', closeCmdPalette);
  if (cmdOverlay) cmdOverlay.addEventListener('click', closeCmdPalette);
  if (cmdInput) cmdInput.addEventListener('input', e => renderCmdResults(e.target.value));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && cmdModal.classList.contains('active')) closeCmdPalette();
      else openCmdPalette();
    }
    if (e.key === 'Escape') {
      closeProjectModal();
      closeBlogModal();
      closeTestimonialModal();
      closeCmdPalette();
      closeWhatsAppLeadModal();
    }
  });

  // ----------------------------------------------------
  // 11. Contact Form AJAX Submission
  // ----------------------------------------------------
  const contactForm = document.querySelector('[data-form]');
  const formInputs = document.querySelectorAll('[data-form-input]');
  const formBtn = document.querySelector('[data-form-btn]');
  const formStatus = document.querySelector('[data-form-status]');

  if (contactForm && formInputs.length > 0 && formBtn) {
    const checkFormValidity = () => {
      let isValid = true;
      formInputs.forEach(input => {
        if (!input.checkValidity() || input.value.trim() === '') isValid = false;
      });
      formBtn.disabled = !isValid;
    };
    formInputs.forEach(input => {
      input.addEventListener('input', checkFormValidity);
      input.addEventListener('blur', checkFormValidity);
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formBtn.disabled = true;
      formBtn.innerHTML = `<ion-icon name="hourglass-outline"></ion-icon><span>${currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</span>`;
      if (formStatus) formStatus.style.display = 'none';

      const payload = {
        name: contactForm.querySelector('input[name="name"]')?.value.trim() || '',
        email: contactForm.querySelector('input[name="email"]')?.value.trim() || '',
        message: contactForm.querySelector('textarea[name="message"]')?.value.trim() || '',
        _subject: 'New Message from Portfolio Website!'
      };

      fetch('https://formsubmit.co/ajax/yuossef.mahmoud1295@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(res => { if (!res.ok) throw new Error('Network error'); return res.json(); })
        .then(() => {
          if (formStatus) {
            formStatus.className = 'contact-status success';
            formStatus.innerHTML = `<ion-icon name="checkmark-circle-outline"></ion-icon><span>${currentLang === 'ar' ? 'شكراً لك! تم إرسال رسالتك بنجاح.' : 'Thank you! Your message has been sent successfully.'}</span>`;
            formStatus.style.display = 'flex';
          }
          contactForm.reset();
          formBtn.disabled = true;
          formBtn.innerHTML = `<ion-icon name="paper-plane"></ion-icon><span data-i18n="contact.send">${I18N[currentLang]['contact.send']}</span>`;
        })
        .catch(() => {
          if (formStatus) {
            formStatus.className = 'contact-status error';
            formStatus.innerHTML = '<ion-icon name="alert-circle-outline"></ion-icon><span>Failed to send. Contact directly: yuossef.mahmoud1295@gmail.com</span>';
            formStatus.style.display = 'flex';
          }
          formBtn.disabled = false;
          formBtn.innerHTML = `<ion-icon name="paper-plane"></ion-icon><span data-i18n="contact.send">${I18N[currentLang]['contact.send']}</span>`;
        });
    });
  }

  // ----------------------------------------------------
  // 12. 2-Minute WhatsApp Lead Capture
  // ----------------------------------------------------
  const whatsappLeadModalContainer = document.querySelector('[data-whatsapp-lead-modal]');
  const whatsappLeadCloseBtn = document.querySelector('[data-whatsapp-lead-close-btn]');
  const whatsappLeadOverlay = document.querySelector('[data-whatsapp-lead-overlay]');
  const whatsappLeadForm = document.querySelector('[data-whatsapp-lead-form]');
  const whatsappSuccessView = document.querySelector('[data-whatsapp-success-view]');
  const reopenWhatsAppBtn = document.querySelector('[data-reopen-whatsapp-btn]');
  const floatingWhatsAppBtn = document.querySelector('[data-floating-whatsapp]');

  const WHATSAPP_PHONE = '201062981974';
  const LEAD_TRIGGER_SECONDS = 120;
  let sessionSecondsElapsed = 0;
  let lastGeneratedWhatsAppUrl = '';

  function openWhatsAppLeadModal(preselectedProject) {
    if (!whatsappLeadModalContainer) return;
    const projectSelect = whatsappLeadForm ? whatsappLeadForm.querySelector('select[name="lead_project"]') : null;
    if (projectSelect && preselectedProject) {
      for (let i = 0; i < projectSelect.options.length; i++) {
        if (projectSelect.options[i].value.toLowerCase().includes(preselectedProject.toLowerCase()) ||
            preselectedProject.toLowerCase().includes(projectSelect.options[i].value.toLowerCase())) {
          projectSelect.selectedIndex = i;
          break;
        }
      }
    }
    if (whatsappLeadForm) whatsappLeadForm.style.display = 'block';
    if (whatsappSuccessView) whatsappSuccessView.style.display = 'none';
    whatsappLeadModalContainer.classList.add('active');
    document.body.classList.add('modal-open');
  }

  function closeWhatsAppLeadModal() {
    if (whatsappLeadModalContainer) {
      whatsappLeadModalContainer.classList.remove('active');
      document.body.classList.remove('modal-open');
      try { sessionStorage.setItem('ym_lead_dismissed', 'true'); } catch (_) {}
    }
  }

  if (whatsappLeadCloseBtn) whatsappLeadCloseBtn.addEventListener('click', closeWhatsAppLeadModal);
  if (whatsappLeadOverlay) whatsappLeadOverlay.addEventListener('click', closeWhatsAppLeadModal);
  if (floatingWhatsAppBtn) {
    floatingWhatsAppBtn.addEventListener('click', () => openWhatsAppLeadModal(currentActiveProjectTitle));
  }

  document.querySelectorAll('[data-modal-whatsapp-cta]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeProjectModal();
      closeBlogModal();
      openWhatsAppLeadModal(currentActiveProjectTitle);
    });
  });

  if (reopenWhatsAppBtn) {
    reopenWhatsAppBtn.addEventListener('click', () => {
      if (lastGeneratedWhatsAppUrl) window.open(lastGeneratedWhatsAppUrl, '_blank');
    });
  }

  if (whatsappLeadForm) {
    whatsappLeadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = whatsappLeadForm.querySelector('input[name="lead_name"]')?.value.trim() || '';
      const phone = whatsappLeadForm.querySelector('input[name="lead_phone"]')?.value.trim() || '';
      const company = whatsappLeadForm.querySelector('input[name="lead_company"]')?.value.trim() || 'غير محدد';
      const purpose = whatsappLeadForm.querySelector('select[name="lead_purpose"]')?.value.trim() || 'استفسار عن المشاريع';
      const project = whatsappLeadForm.querySelector('select[name="lead_project"]')?.value.trim() || 'كافة المشاريع';
      const message = whatsappLeadForm.querySelector('textarea[name="lead_message"]')?.value.trim() || 'لا توجد تفاصيل إضافية';

      if (!name || !phone) {
        showToastMessage('يرجى ملء الاسم الكريم ورقم الهاتف/الواتساب.');
        return;
      }

      const mins = Math.floor(sessionSecondsElapsed / 60);
      const secs = sessionSecondsElapsed % 60;
      const waText =
`👋 السلام عليكم ورحمة الله وبركاته،
مهندس يوسف محمود، لدي استفسار وتواصل من خلال موقع البورتفوليو الخاص بك:

📋 بيانات التواصل والطلب:
• 👤 الاسم: ${name}
• 📱 الهاتف / واتساب: ${phone}
• 🏢 الشركة / الجهة: ${company}
• 🎯 نوع الطلب: ${purpose}
• 📁 المشروع المعني: ${project}
• ⏱️ مدة التصفح: ${mins} دقيقة و ${secs} ثانية
• 💬 الرسالة / التفاصيل:
${message}

━━━━━━━━━━━━━━━━━━━━
🚀 تم الإرسال عبر نافذة الاستشارة والتواصل - بورتفوليو يوسف محمود`;

      const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(waText)}`;
      lastGeneratedWhatsAppUrl = waUrl;
      window.open(waUrl, '_blank');
      try { sessionStorage.setItem('ym_lead_submitted', 'true'); } catch (_) {}
      whatsappLeadForm.style.display = 'none';
      if (whatsappSuccessView) whatsappSuccessView.style.display = 'block';
    });
  }

  setInterval(() => {
    sessionSecondsElapsed += 1;

    if (sessionSecondsElapsed === LEAD_TRIGGER_SECONDS) {
      let isSubmitted = null;
      let isDismissed = null;
      try {
        isSubmitted = sessionStorage.getItem('ym_lead_submitted');
        isDismissed = sessionStorage.getItem('ym_lead_dismissed');
      } catch (_) {}
      if (!isSubmitted && !isDismissed) {
        openWhatsAppLeadModal(currentActiveProjectTitle);
      }
    }
  }, 1000);

  window.triggerWhatsAppModal = () => openWhatsAppLeadModal(currentActiveProjectTitle);

  // ----------------------------------------------------
  // 14. Visitor Telemetry & Analytics Dispatcher
  // ----------------------------------------------------
  (function sendVisitorTelemetry() {
    try {
      const payload = JSON.stringify({
        screen: `${window.screen.width}x${window.screen.height}`,
        page: window.location.pathname + window.location.hash,
        referrer: document.referrer || null,
        ua: navigator.userAgent
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon('api/track.php', payload);
      } else {
        fetch('api/track.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true
        }).catch(() => {});
      }
    } catch (_) {}
  })();
})();
