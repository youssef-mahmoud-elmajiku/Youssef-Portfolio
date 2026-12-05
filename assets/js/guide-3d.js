'use strict';

/**
 * Maji 3D Portfolio Guide — Free-Roaming Interactive 3D Assistant
 * - Studio MP3 Voice Pack support + strictly Egyptian (ar-EG) Web Speech fallback with full Tashkeel
 * - Male (صوت رجل) / Female (صوت ست) voice selector with honest browser voice-quality indicator
 * - Moves freely across the viewport: follows tour stops, gently reacts to cursor/scroll, & drags anywhere
 * - Three.js WebGL 3D character with flight banking, stardust flight trails, lip-sync, & CSS 3D fallback
 */
(function () {
  const root = document.querySelector('[data-guide3d-root]');
  if (!root) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STORAGE_DISMISSED = 'ym_guide3d_dismissed_v3';
  const STORAGE_GENDER = 'ym_guide3d_voice_gender';
  const STORAGE_MUTED = 'ym_guide3d_voice_muted';
  const STORAGE_ROAM = 'ym_guide3d_auto_roam';

  // ----------------------------------------------------
  // 1. Bilingual UI + Tashkeel-Tuned Egyptian Scripts
  // ----------------------------------------------------
  const GUIDE_COPY = {
    en: {
      badge: 'Maji • 3D Guide',
      pillMinimized: 'Maji 3D • Tour',
      tooltip: 'Drag me anywhere or click for an Egyptian voice tour!',
      voiceOn: 'Voice On',
      voiceOff: 'Muted',
      replayVoice: 'Replay voice',
      maleLabel: 'Male Voice',
      femaleLabel: 'Female Voice',
      roamLabel: 'Free Roam & Follow',
      speakingNow: 'Speaking (Egyptian Arabic)...',
      legacyBrowserHint: 'Chrome uses legacy Windows SAPI voice — try Microsoft Edge for Neural ar-EG or add MP3 pack.',
      welcomeTitle: 'Welcome! Want a live guided tour?',
      welcomeText:
        "Hey! 👋 I'm <strong>Maji</strong>. I move around the screen, tell you <strong>Youssef's story</strong> and what he builds in <strong>Egyptian Arabic</strong> — choose Male or Female voice above!",
      btnStartTour: 'Start Voice Tour & Story',
      btnQuickHelp: 'How can I help?',
      btnLater: 'Not now',
      helpTitle: 'How can I help you?',
      helpSub: 'Pick any shortcut & I will fly straight there:',
      helpBack: 'Back',
      stepLabel: 'Stop',
      ofLabel: 'of',
      btnPrev: 'Prev',
      btnNext: 'Next',
      btnFinish: 'Finish Tour',
      btnHelperMode: 'Shortcuts',
      welcomeSpeechMale:
        'أَهْلاً بِيك يَا فَنْدِمْ، نَوَّرْتْ مَوْقِعْ الْمُهَنْدِسْ يُوسِفْ مَحْمُودْ! أَنَا مَاجِي، الْمُرْشِدْ التَّفَاعُلِي بْتَاعَكْ. تِحِبّْ آخْدَكْ فِي جَوْلَة سَرِيعَة عَلى الشَّاشَة وَأَحْكِيلَكْ حِكَايِةْ يُوسِفْ وَبْيِعْمِلْ إِيه؟ دُوسْ إِبْدَأ الْجَوْلَة وَيَلَّا بِينَا!',
      welcomeSpeechFemale:
        'أَهْلاً بِيك يَا فَنْدِمْ، نَوَّرْتْ مَوْقِعْ الْمُهَنْدِسْ يُوسِفْ مَحْمُودْ! أَنَا مَاجِي، الْمُرْشِدَة الذَّكِيَّة بْتَاعْتَكْ هِنَا. تِحِبّْ أَحْكِيلَكْ قِصِّةْ يُوسِفْ وَبْيِعْمِلْ إِيه وَآخْدَكْ فِي جَوْلَة صَوْتِيَّة عَلى الشَّاشَة؟ دُوسْ إِبْدَأ الْجَوْلَة!',
      helpSpeechMale:
        'تَحْتْ أَمْرَكْ يَا فَنْدِمْ! إِخْتَارْ أَيّْ حَاجَة عَاوِزْ تْشُوفْهَا وَأَنَا هَطِيرْ مَعَاكْ عَلِيهَا فَوْراً.',
      helpSpeechFemale:
        'تَحْتْ أَمْرَكْ! إِخْتَارْ أَيّْ إِخْتِصَارْ مِنْ دُولْ وَأَنَا هَوَصَّلَكْ لِيه حَالاً.',
      genderSampleMale:
        'تَمَامْ جِدّاً! دَه صَوْتِي الْمَصْرِي الرِّجَالِي، جَاهِزْ أَشْرَحْلَكْ كُلّْ شُغْلْ يُوسِفْ.',
      genderSampleFemale:
        'أَهْلاً بِيكْ! دَه صَوْتِي الْمَصْرِي، جَاهْزَة آخْدَكْ فِي جَوْلَة جَمِيلَة جُوَّا الْبُورْتْفُولْيُو.',
      finishSpeechMale:
        'كِدَه خَلَّصْنَا جَوْلِتْنَا يَا فَنْدِمْ! أَنَا مَوْجُودْ مَعَاكْ بَتْحَرَّكْ عَلى الشَّاشَة فِي أَيّْ وَقْتْ لَوْ إِحْتَجْتْ مُسَاعْدَة.',
      finishSpeechFemale:
        'وِبْكِدَه خِلْصِتْ جَوْلِتْنَا! لَوْ إِحْتَجْتْ أَيّْ حَاجَة تَانْيَة أَنَا مَوْجُودَة هِنَا عَلى الشَّاشَة فِي أَيّْ وَقْتْ.',
      helpItems: [
        {
          id: 'story',
          clipKey: 'story',
          icon: 'sparkles-outline',
          title: "Tell Youssef's Story",
          sub: '2017 journey to Senior CS (Class of 2026)',
          action: 'startTour'
        },
        {
          id: 'ai',
          clipKey: 'help_ai',
          icon: 'hardware-chip-outline',
          title: 'Applied AI & ML Flagship',
          sub: 'Open SeismoScope (72.5K seismic records)',
          action: 'filterAndInspect',
          cat: 'ai & machine learning',
          projectId: 'seismoscope',
          speechAr: 'تَعَالَى أَوَرِّيكْ أَقْوَى مَشْرُوعْ ذَكَاءْ إِصْطِنَاعِي عَمَلُه يُوسِفْ، مَشْرُوعْ تَحْلِيلْ الزَّلَازِلْ الْعَالَمِي!'
        },
        {
          id: 'mobile',
          clipKey: 'help_mobile',
          icon: 'shield-checkmark-outline',
          title: 'Encrypted Mobile Apps',
          sub: 'Open ELMAJIKU Vault (AES-256 Flutter)',
          action: 'filterAndInspect',
          cat: 'applications',
          projectId: 'elmajiku-vault',
          speechAr: 'دَه تَطْبِيقْ الْمَاجِيكُو فُولْتْ، خَزْنَة مِلَفَّاتْ مْشَفَّرَة لِلْمُوبَايِلْ بِتْشْتَغَلْ مِنْ غِيرْ إِنْتَرْنِتْ خَالِصْ!'
        },
        {
          id: 'web',
          clipKey: 'help_web',
          icon: 'layers-outline',
          title: 'Full-Stack & Super-Apps',
          sub: 'See Hawalek (750+ modules) & CodeZone LMS',
          action: 'filterCategory',
          cat: 'web development',
          speechAr: 'دِي مَشَارِيعْ الْوِيبْ الْكِبِيرَة بْتَاعِةْ يُوسِفْ، زَيّْ مَنَصِّةْ حَوَالِيكْ وِبَوَّابِةْ كُودْ زُونْ التَّعْلِيمِيَّة!'
        },
        {
          id: 'cv',
          clipKey: 'help_cv',
          icon: 'document-text-outline',
          title: 'ATS Resume / Web CV',
          sub: 'Open or download Youssef’s latest CV',
          action: 'openCv',
          speechAr: 'حَاضِرْ! فَتَحْتِلَكْ السِّيرَة الذَّاتِيَّة التَّفَاعُلِيَّة لِلْمُهَنْدِسْ يُوسِفْ مَحْمُودْ.'
        },
        {
          id: 'contact',
          clipKey: 'help_contact',
          icon: 'logo-whatsapp',
          title: 'Hire or Contact Youssef',
          sub: 'Start a direct WhatsApp consultation',
          action: 'contact',
          speechAr: 'مُمْتَازْ! فَتَحْتِلَكْ نَافِذِةْ التَّوَاصُلْ الْمُبَاشِرْ عَشَانْ تِبْعَتْ لِيُوسِفْ عَلى الْوَاتْسْآبْ فَوْراً.'
        }
      ],
      chapters: [
        {
          id: 'story',
          clipKey: 'story',
          targetId: 'about',
          highlightSelector: '.exec-profile-card',
          anchorZone: 'hero-left',
          mood: 'wave',
          tag: 'Chapter 1 • The Story',
          title: 'From 2017 Curiosity to Senior Systems Architect',
          text:
            "Meet <strong>Youssef Mahmoud (Elmajiku)</strong> — coding since 2017 with <strong>7+ years of production delivery</strong> while finishing his CS degree (<strong>Class of 2026</strong>, HTI Beni Suef).",
          speechAr:
            'خَلِّينِي أَحْكِيلَكْ الْحِكَايَة مِنْ الأَوِّلْ! يُوسِفْ مَحْمُودْ، الْمَعْرُوفْ بِإِسْمْ الْمَاجِيكُو، بَدَأْ رِحْلِتُه فِي الْبَرْمَجَة مِن سَنَة أَلْفِينْ وِسَبْعَتَاشَرْ، يَعْنِي خِبْرَة عَمَلِيَّة أَكْتَرْ مِنْ سَبَعْ سِنِينْ. وِالنَّهَارْدَه هُوَّ فِي سَنَة التَّخَرُّجْ عُلُومْ حَاسِبْ دُفْعِةْ أَلْفِينْ سِتَّة وِعِشْرِينْ، وِبْيِبْنِي أَنْظِمَة حَقِيقِيَّة عَلى أَعْلَى مُسْتَوَى.',
          ctaLabel: 'Focus Profile Card',
          ctaAction: (ctx) => ctx.focusElement('.exec-profile-card')
        },
        {
          id: 'what-he-does',
          clipKey: 'what_he_does',
          targetId: 'services',
          highlightSelector: '.services-bento',
          anchorZone: 'top-right',
          mood: 'talk',
          tag: 'Chapter 2 • What He Builds',
          title: 'Web Architecture, Encrypted Mobile & Applied AI',
          text:
            'What does Youssef do? Full-stack SaaS in <strong>React 19, Next.js 15 & Laravel 11</strong>, Zero-Knowledge <strong>Flutter + AES-256</strong> mobile apps, scientific <strong>XGBoost/SHAP</strong> ML, and enterprise <strong>ERP/POS</strong>.',
          speechAr:
            'طَيِّبْ يُوسِفْ بْيِعْمِلْ إِيه بِالظَّبْطْ؟ شُغْلُه مِتْقَسِّمْ عَلى تَلَاتْ حَاجَاتْ أَسَاسِيَّة: أَوَّلاً مَوَاقِعْ وِمَنَصَّاتْ وِيبْ كِبِيرَة. ثَانِياً تَطْبِيقَاتْ مُوبَايِلْ مْشَفَّرَة بِتْشْتَغَلْ حَتَّى مِنْ غِيرْ نِتّْ. وِتَالِتْ حَاجَة الذَّكَاءْ الإِصْطِنَاعِي وِتَعَلُّمْ الآلَة، دَه غِيرْ أَنْظِمِةْ الْمُحَاسْبَة وِالْكَاشِيرْ لِلشَّرِكَاتْ.',
          ctaLabel: 'Highlight 6 Pillars',
          ctaAction: (ctx) => ctx.focusElement('.services-bento')
        },
        {
          id: 'arsenal',
          clipKey: 'arsenal',
          targetId: 'portfolio',
          highlightSelector: '#portfolio .project-list',
          anchorZone: 'mid-left',
          mood: 'point',
          tag: 'Chapter 3 • 26+ Shipped Systems',
          title: 'Real Production Systems & Read-Only Code IDE',
          text:
            'Explore <strong>26+ verified platforms</strong> — from <strong>SeismoScope</strong> (72,583 earthquakes) and <strong>ELMAJIKU Vault</strong> to <strong>Hawalek Super-App</strong> (750+ files). Click <em>Source Code</em> on any card to inspect real code!',
          speechAr:
            'هِنَا بَقَى بِيْتْ الْقَصِيدْ! قُدَّامَكْ أَكْتَرْ مِنْ سِتَّة وِعِشْرِينْ مَشْرُوعْ حَقِيقِي شَغَّالِينْ فِعْلاً. زَيّْ مَشْرُوعْ تَحْلِيلْ إِتْنِينْ وِسَبْعِينْ أَلْفْ زِلْزَالْ بِالذَّكَاءْ الإِصْطِنَاعِي، وِخَزْنِةْ الْمُوبَايِلْ الْمُشَفَّرَة، وِمَنَصِّةْ حَوَالِيكْ، وِكَمَانْ نِظَامْ مَنْعْ الْغِشّْ فِي الإِمْتِحَانَاتْ. وِتِقْدَرْ تِفْتَحْ الْكُودْ بِنَفْسَكْ وِتِتْفَرَّجْ عَلِيه!',
          ctaLabel: 'Inspect SeismoScope Code 🔒',
          ctaAction: () => {
            if (typeof window.openProjectModalById === 'function') {
              window.openProjectModalById('seismoscope', 'explorer');
            }
          }
        },
        {
          id: 'scorecard',
          clipKey: 'scorecard',
          targetId: 'resume',
          highlightSelector: '.scorecard-banner',
          anchorZone: 'mid-right',
          mood: 'talk',
          tag: 'Chapter 4 • Audited Rigor',
          title: '95/100 Verified Engineering Index & Timeline',
          text:
            'Audited across 26+ codebases with a <strong>95/100 index</strong>: <strong>97%</strong> Mobile Security, <strong>96%</strong> System Scalability & Web, and <strong>94%</strong> Applied AI — backed by 14 core skills.',
          speechAr:
            'وِالْكَلَامْ دَه مِشْ مُجَرَّدْ كَلَامْ وِخَلَاصْ، دَه مِتْوَثَّقْ بِتَقْيِيمْ هَنْدَسِي خَمْسَة وِتِسْعِينْ مِنْ مِيَّة عَلى كُلّْ الْمَشَارِيعْ دِي! جَابْ سَبْعَة وِتِسْعِينْ فِي الْمِيَّة فِي أَمَانْ الْمُوبَايِلْ، وِسِتَّة وِتِسْعِينْ فِي مِعْمَارِيِّةْ الْوِيبْ، وِأَرْبَعَة وِتِسْعِينْ فِي الذَّكَاءْ الإِصْطِنَاعِي، مَعْ أَرْبَعْتَاشَرْ مَهَارَة تِقْنِيَّة.',
          ctaLabel: 'Open Interactive Web CV',
          ctaAction: () => window.open('./CV_ATS.html', '_blank', 'noopener,noreferrer')
        },
        {
          id: 'insights',
          clipKey: 'insights',
          targetId: 'blog',
          highlightSelector: '.blog-posts-list',
          anchorZone: 'top-left',
          mood: 'talk',
          tag: 'Chapter 5 • Deep Dives',
          title: 'Architecture Case Studies & Peer Feedback',
          text:
            'Read <strong>6 technical notes</strong> on Zero-Knowledge encryption, SHAP seismic pipelines, Redis scaling, and anti-cheat engineering — plus real colleague reviews.',
          speechAr:
            'وِلَوْ حَابِبْ تْشُوفْ دِمَاغْ يُوسِفْ بِتْفَكَّرْ إِزَّايْ تَحْتْ الْكُودْ، هَيِعْجِبَكْ أَوِي قِسْمْ الْمَقَالَاتْ الْهَنْدَسِيَّة! بْيِشْرَحْ فِيه إِزَّايْ بَنَى التَّشْفِيرْ وِإِزَّايْ سَرَّعْ قَوَاعِدْ الْبَيَانَاتْ، وِكَمَانْ آرَاءْ زُمَلَائُه فِي الشُّغْلْ.',
          ctaLabel: 'Read Zero-Knowledge Note',
          ctaAction: () => {
            const trigger = document.querySelector('[data-blog-trigger][data-blog-id="zk-vault"]');
            if (trigger) trigger.click();
          }
        },
        {
          id: 'connect',
          clipKey: 'connect',
          targetId: 'contact',
          highlightSelector: '.contact-form-panel',
          anchorZone: 'bottom-left',
          mood: 'wave',
          tag: 'Chapter 6 • Work Together',
          title: 'Ready for Senior Roles & Architecture Builds',
          text:
            'That’s the tour! Youssef is open to <strong>Senior Software Engineer</strong> roles, technical leadership, and consulting. Grab his ATS CV or start a direct WhatsApp chat.',
          speechAr:
            'وِبْكِدَه نْكُونْ لَفِّينَا لَفَّة حِلْوَة سَوَا! لَوْ عَنْدَكْ مَشْرُوعْ عَاوِزْ تْنَفِّذُه، أَوْ فُرْصِةْ شُغْلْ لِمُهَنْدِسْ بَرْمَجِيَّاتْ أَوَّلْ، أَوْ إِسْتِشَارَة تِقْنِيَّة، يُوسِفْ جَاهِزْ تَمَاماً. تِقْدَرْ تْحَمِّلْ السِّي فِي بْتَاعُه دِلْوَقْتِي أَوْ تِبْعَتْلُه عَلى الْوَاتْسْآبْ مُبَاشَرَةً!',
          ctaLabel: 'Book WhatsApp Chat',
          ctaAction: () => {
            if (typeof window.triggerWhatsAppModal === 'function') {
              window.triggerWhatsAppModal();
            }
          }
        }
      ]
    },
    ar: {
      badge: 'ماجي • مرشدك 3D',
      pillMinimized: 'ماجي 3D • جولة',
      tooltip: 'اسحبني في أي حتة أو اضغط عشان أحكيلك القصة!',
      voiceOn: 'الصوت شغال',
      voiceOff: 'مكتوم',
      replayVoice: 'إعادة الصوت',
      maleLabel: 'صوت رجل',
      femaleLabel: 'صوت ست',
      roamLabel: 'تجول وتفاعل',
      speakingNow: 'بيتكلم مصري دلوقتي...',
      legacyBrowserHint: 'متصفح Chrome يستخدم صوت ويندوز قديم — لأفضل صوت مصري طبيعي افتح في Edge أو أضف ملفات MP3.',
      welcomeTitle: 'أهلاً بيك! تحب نبدأ جولة صوتية؟',
      welcomeText:
        'أهلاً بيك يا فندم! 👋 أنا <strong>ماجي</strong>. هتحرك معاك في الشاشة وأحكيلك <strong>قصة يوسف</strong> وبيعمل إيه <strong>بالمصري</strong> — اختار صوت رجل أو ست فوق!',
      btnStartTour: 'ابدأ الجولة بالصوت',
      btnQuickHelp: 'وصلني لحاجة بسرعة',
      btnLater: 'مش دلوقتي',
      helpTitle: 'تحب أساعدك في إيه دلوقتي؟',
      helpSub: 'اختار أي مسار وهطير معاك ليه فوراً:',
      helpBack: 'رجوع',
      stepLabel: 'محطة',
      ofLabel: 'من',
      btnPrev: 'السابق',
      btnNext: 'التالي',
      btnFinish: 'إنهاء الجولة',
      btnHelperMode: 'اختصارات',
      welcomeSpeechMale:
        'أَهْلاً بِيك يَا فَنْدِمْ، نَوَّرْتْ مَوْقِعْ الْمُهَنْدِسْ يُوسِفْ مَحْمُودْ! أَنَا مَاجِي، الْمُرْشِدْ التَّفَاعُلِي بْتَاعَكْ. تِحِبّْ آخْدَكْ فِي جَوْلَة سَرِيعَة عَلى الشَّاشَة وَأَحْكِيلَكْ حِكَايِةْ يُوسِفْ وَبْيِعْمِلْ إِيه؟ دُوسْ إِبْدَأ الْجَوْلَة وَيَلَّا بِينَا!',
      welcomeSpeechFemale:
        'أَهْلاً بِيك يَا فَنْدِمْ، نَوَّرْتْ مَوْقِعْ الْمُهَنْدِسْ يُوسِفْ مَحْمُودْ! أَنَا مَاجِي، الْمُرْشِدَة الذَّكِيَّة بْتَاعْتَكْ هِنَا. تِحِبّْ أَحْكِيلَكْ قِصِّةْ يُوسِفْ وَبْيِعْمِلْ إِيه وَآخْدَكْ فِي جَوْلَة صَوْتِيَّة عَلى الشَّاشَة؟ دُوسْ إِبْدَأ الْجَوْلَة!',
      helpSpeechMale:
        'تَحْتْ أَمْرَكْ يَا فَنْدِمْ! إِخْتَارْ أَيّْ حَاجَة عَاوِزْ تْشُوفْهَا وَأَنَا هَطِيرْ مَعَاكْ عَلِيهَا فَوْراً.',
      helpSpeechFemale:
        'تَحْتْ أَمْرَكْ! إِخْتَارْ أَيّْ إِخْتِصَارْ مِنْ دُولْ وَأَنَا هَوَصَّلَكْ لِيه حَالاً.',
      genderSampleMale:
        'تَمَامْ جِدّاً! دَه صَوْتِي الْمَصْرِي الرِّجَالِي، جَاهِزْ أَشْرَحْلَكْ كُلّْ شُغْلْ يُوسِفْ.',
      genderSampleFemale:
        'أَهْلاً بِيكْ! دَه صَوْتِي الْمَصْرِي، جَاهْزَة آخْدَكْ فِي جَوْلَة جَمِيلَة جُوَّا الْبُورْتْفُولْيُو.',
      finishSpeechMale:
        'كِدَه خَلَّصْنَا جَوْلِتْنَا يَا فَنْدِمْ! أَنَا مَوْجُودْ مَعَاكْ بَتْحَرَّكْ عَلى الشَّاشَة فِي أَيّْ وَقْتْ لَوْ إِحْتَجْتْ مُسَاعْدَة.',
      finishSpeechFemale:
        'وِبْكِدَه خِلْصِتْ جَوْلِتْنَا! لَوْ إِحْتَجْتْ أَيّْ حَاجَة تَانْيَة أَنَا مَوْجُودَة هِنَا عَلى الشَّاشَة فِي أَيّْ وَقْتْ.',
      helpItems: [
        {
          id: 'story',
          clipKey: 'story',
          icon: 'sparkles-outline',
          title: 'احكيلي قصة يوسف',
          sub: 'رحلته من 2017 لسنة التخرج 2026',
          action: 'startTour'
        },
        {
          id: 'ai',
          clipKey: 'help_ai',
          icon: 'hardware-chip-outline',
          title: 'أقوى مشاريع الذكاء الاصطناعي',
          sub: 'افتح SeismoScope (تحليل 72.5 ألف زلزال)',
          action: 'filterAndInspect',
          cat: 'ai & machine learning',
          projectId: 'seismoscope',
          speechAr: 'تَعَالَى أَوَرِّيكْ أَقْوَى مَشْرُوعْ ذَكَاءْ إِصْطِنَاعِي عَمَلُه يُوسِفْ، مَشْرُوعْ تَحْلِيلْ الزَّلَازِلْ الْعَالَمِي!'
        },
        {
          id: 'mobile',
          clipKey: 'help_mobile',
          icon: 'shield-checkmark-outline',
          title: 'تطبيقات الموبايل والتشفير',
          sub: 'افتح ELMAJIKU Vault (تشفير AES-256)',
          action: 'filterAndInspect',
          cat: 'applications',
          projectId: 'elmajiku-vault',
          speechAr: 'دَه تَطْبِيقْ الْمَاجِيكُو فُولْتْ، خَزْنَة مِلَفَّاتْ مْشَفَّرَة لِلْمُوبَايِلْ بِتْشْتَغَلْ مِنْ غِيرْ إِنْتَرْنِتْ خَالِصْ!'
        },
        {
          id: 'web',
          clipKey: 'help_web',
          icon: 'layers-outline',
          title: 'منصات الويب والمؤسسات',
          sub: 'استعرض حواليك Super-App وCodeZone',
          action: 'filterCategory',
          cat: 'web development',
          speechAr: 'دِي مَشَارِيعْ الْوِيبْ الْكِبِيرَة بْتَاعِةْ يُوسِفْ، زَيّْ مَنَصِّةْ حَوَالِيكْ وِبَوَّابِةْ كُودْ زُونْ التَّعْلِيمِيَّة!'
        },
        {
          id: 'cv',
          clipKey: 'help_cv',
          icon: 'document-text-outline',
          title: 'السيرة الذاتية ATS CV',
          sub: 'افتح أو حمّل السي في بتاع يوسف',
          action: 'openCv',
          speechAr: 'حَاضِرْ! فَتَحْتِلَكْ السِّيرَة الذَّاتِيَّة التَّفَاعُلِيَّة لِلْمُهَنْدِسْ يُوسِفْ مَحْمُودْ.'
        },
        {
          id: 'contact',
          clipKey: 'help_contact',
          icon: 'logo-whatsapp',
          title: 'تواصل أو توظيف يوسف',
          sub: 'ابدأ محادثة واتساب مباشرة دلوقتي',
          action: 'contact',
          speechAr: 'مُمْتَازْ! فَتَحْتِلَكْ نَافِذِةْ التَّوَاصُلْ الْمُبَاشِرْ عَشَانْ تِبْعَتْ لِيُوسِفْ عَلى الْوَاتْسْآبْ فَوْراً.'
        }
      ],
      chapters: [
        {
          id: 'story',
          clipKey: 'story',
          targetId: 'about',
          highlightSelector: '.exec-profile-card',
          anchorZone: 'hero-left',
          mood: 'wave',
          tag: 'المحطة 1 • القصة من الأول',
          title: 'من شغف 2017 إلى مهندس معماريات وأنظمة',
          text:
            'تعرّف على <strong>يوسف محمود (Elmajiku)</strong> — بدأ البرمجة من <strong>2017</strong> بأكتر من <strong>7 سنوات خبرة عملية</strong>، وحالياً طالب بالفرقة الرابعة علوم حاسب (<strong>دفعة 2026</strong> — المعهد التكنولوجي العالي ببني سويف).',
          speechAr:
            'خَلِّينِي أَحْكِيلَكْ الْحِكَايَة مِنْ الأَوِّلْ! يُوسِفْ مَحْمُودْ، الْمَعْرُوفْ بِإِسْمْ الْمَاجِيكُو، بَدَأْ رِحْلِتُه فِي الْبَرْمَجَة مِن سَنَة أَلْفِينْ وِسَبْعَتَاشَرْ، يَعْنِي خِبْرَة عَمَلِيَّة أَكْتَرْ مِنْ سَبَعْ سِنِينْ. وِالنَّهَارْدَه هُوَّ فِي سَنَة التَّخَرُّجْ عُلُومْ حَاسِبْ دُفْعِةْ أَلْفِينْ سِتَّة وِعِشْرِينْ، وِبْيِبْنِي أَنْظِمَة حَقِيقِيَّة عَلى أَعْلَى مُسْتَوَى.',
          ctaLabel: 'شوف الكارت التعريفي',
          ctaAction: (ctx) => ctx.focusElement('.exec-profile-card')
        },
        {
          id: 'what-he-does',
          clipKey: 'what_he_does',
          targetId: 'services',
          highlightSelector: '.services-bento',
          anchorZone: 'top-right',
          mood: 'talk',
          tag: 'المحطة 2 • بيعمل إيه؟',
          title: 'مواقع عملاقة، موبايل مشفر، وذكاء اصطناعي',
          text:
            'يوسف بيبني أنظمة كاملة من الصفر: منصات ويب بـ <strong>React 19 وNext.js 15 وLaravel 11</strong>، تطبيقات <strong>Flutter</strong> بتشفير <strong>AES-256</strong>، نماذج <strong>XGBoost وSHAP</strong>، وأنظمة <strong>ERP/POS</strong>.',
          speechAr:
            'طَيِّبْ يُوسِفْ بْيِعْمِلْ إِيه بِالظَّبْطْ؟ شُغْلُه مِتْقَسِّمْ عَلى تَلَاتْ حَاجَاتْ أَسَاسِيَّة: أَوَّلاً مَوَاقِعْ وِمَنَصَّاتْ وِيبْ كِبِيرَة. ثَانِياً تَطْبِيقَاتْ مُوبَايِلْ مْشَفَّرَة بِتْشْتَغَلْ حَتَّى مِنْ غِيرْ نِتّْ. وِتَالِتْ حَاجَة الذَّكَاءْ الإِصْطِنَاعِي وِتَعَلُّمْ الآلَة، دَه غِيرْ أَنْظِمِةْ الْمُحَاسْبَة وِالْكَاشِيرْ لِلشَّرِكَاتْ.',
          ctaLabel: 'استعراض الـ 6 قدرات',
          ctaAction: (ctx) => ctx.focusElement('.services-bento')
        },
        {
          id: 'arsenal',
          clipKey: 'arsenal',
          targetId: 'portfolio',
          highlightSelector: '#portfolio .project-list',
          anchorZone: 'mid-left',
          mood: 'point',
          tag: 'المحطة 3 • ترسانة المشاريع (+26)',
          title: 'أنظمة حقيقية ومعاينة مباشرة لشجرة الكود',
          text:
            'أكتر من <strong>26 مشروع حقيقي</strong> — زي <strong>SeismoScope</strong> (72,583 زلزال)، خزينة <strong>ELMAJIKU Vault</strong>، ومنصة <strong>حواليك Super-App</strong> (+750 ملف). وتقدر تفتح الكود بنفسك في وضع القراءة الآمن!',
          speechAr:
            'هِنَا بَقَى بِيْتْ الْقَصِيدْ! قُدَّامَكْ أَكْتَرْ مِنْ سِتَّة وِعِشْرِينْ مَشْرُوعْ حَقِيقِي شَغَّالِينْ فِعْلاً. زَيّْ مَشْرُوعْ تَحْلِيلْ إِتْنِينْ وِسَبْعِينْ أَلْفْ زِلْزَالْ بِالذَّكَاءْ الإِصْطِنَاعِي، وِخَزْنِةْ الْمُوبَايِلْ الْمُشَفَّرَة، وِمَنَصِّةْ حَوَالِيكْ، وِكَمَانْ نِظَامْ مَنْعْ الْغِشّْ فِي الإِمْتِحَانَاتْ. وِتِقْدَرْ تِفْتَحْ الْكُودْ بِنَفْسَكْ وِتِتْفَرَّجْ عَلِيه!',
          ctaLabel: 'افتح كود SeismoScope 🔒',
          ctaAction: () => {
            if (typeof window.openProjectModalById === 'function') {
              window.openProjectModalById('seismoscope', 'explorer');
            }
          }
        },
        {
          id: 'scorecard',
          clipKey: 'scorecard',
          targetId: 'resume',
          highlightSelector: '.scorecard-banner',
          anchorZone: 'mid-right',
          mood: 'talk',
          tag: 'المحطة 4 • مؤشر الكفاءة 95/100',
          title: 'تقييم هندسي موثق ومسار الخبرة الكامل',
          text:
            'تقييم موثق <strong>95/100</strong> عبر +26 قاعدة كود: <strong>97%</strong> أمان وتشفير الموبايل، <strong>96%</strong> معمارية الويب، و<strong>94%</strong> الذكاء الاصطناعي — مع 14 مهارة تقنية أساسية.',
          speechAr:
            'وِالْكَلَامْ دَه مِشْ مُجَرَّدْ كَلَامْ وِخَلَاصْ، دَه مِتْوَثَّقْ بِتَقْيِيمْ هَنْدَسِي خَمْسَة وِتِسْعِينْ مِنْ مِيَّة عَلى كُلّْ الْمَشَارِيعْ دِي! جَابْ سَبْعَة وِتِسْعِينْ فِي الْمِيَّة فِي أَمَانْ الْمُوبَايِلْ، وِسِتَّة وِتِسْعِينْ فِي مِعْمَارِيِّةْ الْوِيبْ، وِأَرْبَعَة وِتِسْعِينْ فِي الذَّكَاءْ الإِصْطِنَاعِي، مَعْ أَرْبَعْتَاشَرْ مَهَارَة تِقْنِيَّة.',
          ctaLabel: 'افتح السي في التفاعلي',
          ctaAction: () => window.open('./CV_ATS.html', '_blank', 'noopener,noreferrer')
        },
        {
          id: 'insights',
          clipKey: 'insights',
          targetId: 'blog',
          highlightSelector: '.blog-posts-list',
          anchorZone: 'top-left',
          mood: 'talk',
          tag: 'المحطة 5 • كيف يفكر هندسياً؟',
          title: 'دراسات حالة معمارية وآراء الفريق',
          text:
            'اقرأ <strong>6 دراسات معمارية</strong> عن التشفير دون خادم، الذكاء التفسيري SHAP، وتوسيع السيرفرات، وكمان آراء الزملاء اللي اشتغلوا معاه في مشاريع حقيقية.',
          speechAr:
            'وِلَوْ حَابِبْ تْشُوفْ دِمَاغْ يُوسِفْ بِتْفَكَّرْ إِزَّايْ تَحْتْ الْكُودْ، هَيِعْجِبَكْ أَوِي قِسْمْ الْمَقَالَاتْ الْهَنْدَسِيَّة! بْيِشْرَحْ فِيه إِزَّايْ بَنَى التَّشْفِيرْ وِإِزَّايْ سَرَّعْ قَوَاعِدْ الْبَيَانَاتْ، وِكَمَانْ آرَاءْ زُمَلَائُه فِي الشُّغْلْ.',
          ctaLabel: 'اقرأ مقال التشفير الآن',
          ctaAction: () => {
            const trigger = document.querySelector('[data-blog-trigger][data-blog-id="zk-vault"]');
            if (trigger) trigger.click();
          }
        },
        {
          id: 'connect',
          clipKey: 'connect',
          targetId: 'contact',
          highlightSelector: '.contact-form-panel',
          anchorZone: 'bottom-left',
          mood: 'wave',
          tag: 'المحطة 6 • جاهز للتعاون؟',
          title: 'متاح للوظائف القيادية وبناء الأنظمة',
          text:
            'كده خلصنا جولتنا! يوسف متاح لوظائف <strong>Senior Software Engineer</strong> والاستشارات وبناء مشاريع الويب والموبايل والـ AI. حمّل الـ CV أو ابعتله على واتساب مباشرة.',
          speechAr:
            'وِبْكِدَه نْكُونْ لَفِّينَا لَفَّة حِلْوَة سَوَا! لَوْ عَنْدَكْ مَشْرُوعْ عَاوِزْ تْنَفِّذُه، أَوْ فُرْصِةْ شُغْلْ لِمُهَنْدِسْ بَرْمَجِيَّاتْ أَوَّلْ، أَوْ إِسْتِشَارَة تِقْنِيَّة، يُوسِفْ جَاهِزْ تَمَاماً. تِقْدَرْ تْحَمِّلْ السِّي فِي بْتَاعُه دِلْوَقْتِي أَوْ تِبْعَتْلُه عَلى الْوَاتْسْآبْ مُبَاشَرَةً!',
          ctaLabel: 'ابدأ محادثة واتساب',
          ctaAction: () => {
            if (typeof window.triggerWhatsAppModal === 'function') {
              window.triggerWhatsAppModal();
            }
          }
        }
      ]
    }
  };

  // ----------------------------------------------------
  // 2. State & Preferences
  // ----------------------------------------------------
  let savedGender = 'male';
  let savedMuted = false;
  let savedRoam = true;
  try {
    const g = localStorage.getItem(STORAGE_GENDER);
    if (g === 'male' || g === 'female') savedGender = g;
    savedMuted = localStorage.getItem(STORAGE_MUTED) === 'true';
    if (localStorage.getItem(STORAGE_ROAM) === 'false') savedRoam = false;
  } catch (_) {}

  const state = {
    isOpen: false,
    mode: 'welcome',
    stepIndex: 0,
    tourFinished: false,
    mood: 'idle',
    voiceGender: savedGender,
    isMuted: savedMuted,
    isSpeaking: false,
    autoRoam: savedRoam,
    userInteracted: false,
    lastSpeechText: '',
    lastClipKey: 'welcome'
  };

  // ----------------------------------------------------
  // 3. Hybrid Studio MP3 + Strict ar-EG Neural Voice Engine
  // ----------------------------------------------------
  const FEMALE_VOICE_HINTS = [
    'salma', 'hoda', 'laila', 'mariam', 'rana', 'amira', 'fatima', 'noura',
    'sara', 'amina', 'zeina', 'female', 'woman', 'سلمى', 'هدى', 'ليلى', 'مريم', 'فاطمة'
  ];
  const MALE_VOICE_HINTS = [
    'shakir', 'tarik', 'maged', 'naayf', 'hamdan', 'hamed', 'omar', 'karim',
    'basem', 'ahmad', 'male', 'man', 'شاكر', 'طارق', 'ماجد', 'نايف', 'حمدان'
  ];

  let cachedVoices = [];
  let activeUtterance = null;
  let activeAudioEl = null;
  let speakDelayTimer = null;

  function refreshVoices() {
    if (!('speechSynthesis' in window)) return [];
    cachedVoices = window.speechSynthesis.getVoices() || [];
    return cachedVoices;
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      refreshVoices();
      updateVoiceBadgeUI();
    });
  }

  function matchesHints(str, hints) {
    const lower = str.toLowerCase();
    return hints.some((h) => lower.includes(h));
  }

  function pickEgyptianVoice(gender) {
    const voices = cachedVoices.length ? cachedVoices : refreshVoices();
    const arVoices = voices.filter((v) => (v.lang || '').toLowerCase().startsWith('ar'));
    if (arVoices.length === 0) return { voice: null, exactGenderMatch: false, isNeuralEg: false, isLegacySapi: false };

    let best = null;
    let bestScore = -9999;

    arVoices.forEach((v) => {
      const lang = (v.lang || '').toLowerCase();
      const name = (v.name || '').toLowerCase();
      let score = 0;

      // STRICT Egyptian Arabic preference: NEVER let Saudi/Gulf override ar-EG!
      if (lang === 'ar-eg' || lang === 'ar_eg') score += 500;
      else if (lang === 'ar' || lang === 'ar-001' || lang === 'ar-xa') score += 90;
      else if (lang.startsWith('ar-')) score += 20;

      if (name.includes('egypt') || name.includes('مصر')) score += 160;
      if (name.includes('natural') || name.includes('online') || name.includes('neural')) score += 300;
      else if (name.includes('google')) score += 110;

      const isFem = matchesHints(name, FEMALE_VOICE_HINTS);
      const isMale = matchesHints(name, MALE_VOICE_HINTS);

      if (gender === 'female') {
        if (isFem) score += 90;
        if (isMale) score -= 70;
      } else {
        if (isMale) score += 90;
        if (isFem) score -= 70;
      }

      if (score > bestScore) {
        bestScore = score;
        best = v;
      }
    });

    const chosenName = (best?.name || '').toLowerCase();
    const chosenLang = (best?.lang || '').toLowerCase();
    const isNeuralEg =
      (chosenLang === 'ar-eg' || chosenName.includes('egypt')) &&
      (chosenName.includes('natural') || chosenName.includes('online') || chosenName.includes('neural'));
    const isLegacySapi =
      chosenName.includes('hoda') || chosenName.includes('naayf') || (!isNeuralEg && chosenName.includes('microsoft'));
    const exactGenderMatch =
      gender === 'female' ? matchesHints(chosenName, FEMALE_VOICE_HINTS) : matchesHints(chosenName, MALE_VOICE_HINTS);

    return { voice: best, exactGenderMatch, isNeuralEg, isLegacySapi };
  }

  function hasStudioMp3(clipKey) {
    const cfg = window.MAJI_VOICE_FILES;
    if (!cfg || !cfg.enabled || !cfg.clips || !cfg.clips[clipKey]) return null;
    return `${cfg.basePath || './assets/audio'}/${state.voiceGender}/${cfg.clips[clipKey]}`;
  }

  function getVoiceStatusObj() {
    const t = getCopy();
    const isAr = getLang() === 'ar';
    const mp3Path = hasStudioMp3(state.lastClipKey || 'welcome');
    const genderTxt =
      state.voiceGender === 'male'
        ? isAr ? 'رجل مصري' : 'Egyptian Male'
        : isAr ? 'ست مصرية' : 'Egyptian Female';

    if (mp3Path) {
      return { text: isAr ? `🎧 صوت استوديو طبيعي (${genderTxt})` : `🎧 Studio Audio (${genderTxt})`, warn: false };
    }

    if (!('speechSynthesis' in window)) {
      return { text: isAr ? 'المتصفح لا يدعم الصوت' : 'Speech API unavailable', warn: true };
    }

    const { voice, isNeuralEg, isLegacySapi } = pickEgyptianVoice(state.voiceGender);
    if (!voice) {
      return { text: isAr ? 'لا يوجد صوت عربي بالمتصفح' : 'No Arabic voice installed', warn: true };
    }

    const shortName = voice.name
      .replace(/Microsoft\s*/i, '')
      .replace(/\s*Online\s*\(Natural\)/i, '')
      .replace(/\s*-\s*Arabic.*$/i, '')
      .trim();

    if (isNeuralEg) {
      return { text: `🎙️ ${shortName} (${genderTxt} Neural)`, warn: false };
    }
    if (isLegacySapi) {
      return { text: `🎙️ ${genderTxt} • يُفضّل Edge أو MP3`, warn: false, tip: t.legacyBrowserHint };
    }
    return { text: `🎙️ ${shortName} (${genderTxt})`, warn: false };
  }

  function stopSpeaking() {
    clearTimeout(speakDelayTimer);
    state.isSpeaking = false;
    activeUtterance = null;
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch (_) {}
      activeAudioEl = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    updateVoiceBadgeUI();
  }

  function speakClip(clipKey, fallbackText, forceSpeak = false) {
    state.lastClipKey = clipKey || 'welcome';
    state.lastSpeechText = fallbackText || '';
    if (state.isMuted && !forceSpeak) return;

    stopSpeaking();

    const mp3Url = hasStudioMp3(clipKey);
    if (mp3Url) {
      try {
        const audio = new Audio(mp3Url);
        activeAudioEl = audio;
        audio.onplay = () => {
          state.isSpeaking = true;
          setMood(state.mode === 'tour' ? 'talk' : 'wave', 0);
          updateVoiceBadgeUI();
        };
        audio.onended = () => {
          state.isSpeaking = false;
          activeAudioEl = null;
          if (state.mood === 'talk') setMood('idle', 0);
          updateVoiceBadgeUI();
        };
        audio.onerror = () => {
          activeAudioEl = null;
          speakWithBrowserTTS(fallbackText);
        };
        audio.play().catch(() => speakWithBrowserTTS(fallbackText));
        return;
      } catch (_) {}
    }

    speakWithBrowserTTS(fallbackText);
  }

  function speakWithBrowserTTS(text) {
    if (!text || !('speechSynthesis' in window)) return;

    speakDelayTimer = setTimeout(() => {
      try {
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = 'ar-EG';

        const { voice, exactGenderMatch, isNeuralEg } = pickEgyptianVoice(state.voiceGender);
        if (voice) utt.voice = voice;

        // Keep pitch natural! Harsh pitch shifts distort SAPI voices terribly.
        if (exactGenderMatch || isNeuralEg) {
          utt.pitch = state.voiceGender === 'male' ? 0.96 : 1.04;
          utt.rate = state.voiceGender === 'male' ? 0.98 : 1.02;
        } else {
          utt.pitch = state.voiceGender === 'male' ? 0.88 : 1.12;
          utt.rate = 0.97;
        }
        utt.volume = 1;

        utt.onstart = () => {
          state.isSpeaking = true;
          setMood(state.mode === 'tour' ? 'talk' : 'wave', 0);
          updateVoiceBadgeUI();
        };
        utt.onend = () => {
          state.isSpeaking = false;
          if (state.mood === 'talk') setMood('idle', 0);
          updateVoiceBadgeUI();
        };
        utt.onerror = () => {
          state.isSpeaking = false;
          if (state.mood === 'talk') setMood('idle', 0);
          updateVoiceBadgeUI();
        };

        activeUtterance = utt;
        window.speechSynthesis.speak(utt);
      } catch (_) {
        state.isSpeaking = false;
      }
    }, 55);
  }

  // ----------------------------------------------------
  // 4. Free-Roaming Physics, Trail Particles & Cursor Orbit
  // ----------------------------------------------------
  const pos = {
    x: 24,
    y: Math.max(100, window.innerHeight - 150),
    targetX: 24,
    targetY: Math.max(100, window.innerHeight - 150),
    vx: 0,
    vy: 0
  };

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOriginX = 0;
  let dragOriginY = 0;
  let dragMovedDistance = 0;
  let roamTimer = null;
  let lastTrailAt = 0;
  let lastPointerMoveAt = 0;

  function getSafeBounds() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw <= 1023;
    const launcherW = isMobile ? 84 : 102;
    const launcherH = isMobile ? 92 : 112;
    const minX = 12;
    const maxX = Math.max(minX, vw - launcherW - 12);
    const minY = 76;
    const maxY = Math.max(minY, vh - launcherH - (isMobile ? 88 : 20));
    return { vw, vh, isMobile, launcherW, launcherH, minX, maxX, minY, maxY };
  }

  function clampCoords(x, y) {
    const b = getSafeBounds();
    return {
      x: Math.max(b.minX, Math.min(b.maxX, x)),
      y: Math.max(b.minY, Math.min(b.maxY, y))
    };
  }

  function spawnTrailParticle(x, y) {
    if (prefersReducedMotion) return;
    const now = performance.now();
    if (now - lastTrailAt < 55) return;
    lastTrailAt = now;

    const dot = document.createElement('span');
    dot.className = 'guide3d-trail-dot';
    const isFem = state.voiceGender === 'female';
    dot.style.background = isFem
      ? 'radial-gradient(circle, rgba(167,139,250,0.85), rgba(124,58,237,0))'
      : 'radial-gradient(circle, rgba(56,189,248,0.85), rgba(37,99,235,0))';
    dot.style.left = `${(x + 42 + (Math.random() - 0.5) * 14).toFixed(1)}px`;
    dot.style.top = `${(y + 46 + (Math.random() - 0.5) * 14).toFixed(1)}px`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 620);
  }

  function applyRootTransform() {
    root.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
    root.dataset.side = pos.x > window.innerWidth / 2 ? 'right' : 'left';
  }

  function flyToZone(zone) {
    const b = getSafeBounds();
    let tx = b.minX + 16;
    let ty = b.maxY;

    if (b.isMobile) {
      const zones = {
        'hero-left': { x: b.maxX - 6, y: b.maxY },
        'top-right': { x: b.maxX - 6, y: b.minY + 18 },
        'mid-left': { x: b.minX + 6, y: b.vh * 0.44 },
        'mid-right': { x: b.maxX - 6, y: b.vh * 0.42 },
        'top-left': { x: b.minX + 6, y: b.minY + 20 },
        'bottom-left': { x: b.minX + 6, y: b.maxY }
      };
      const picked = zones[zone] || { x: b.maxX - 6, y: b.maxY };
      tx = picked.x;
      ty = picked.y;
    } else {
      const zones = {
        'hero-left': { x: 28, y: b.maxY - 12 },
        'top-right': { x: b.maxX - 24, y: 120 },
        'mid-left': { x: 28, y: b.vh * 0.42 },
        'mid-right': { x: b.maxX - 24, y: b.vh * 0.45 },
        'top-left': { x: 32, y: 126 },
        'bottom-left': { x: 32, y: b.maxY - 14 }
      };
      const picked = zones[zone] || { x: 28, y: b.maxY - 12 };
      tx = picked.x;
      ty = picked.y;
    }

    if (!b.isMobile && ty > b.vh - 165) {
      const isRtl = document.documentElement.dir === 'rtl';
      if ((!isRtl && tx > b.vw - 260) || (isRtl && tx < 220)) {
        ty = b.vh - 185;
      }
    }

    const clamped = clampCoords(tx, ty);
    pos.targetX = clamped.x;
    pos.targetY = clamped.y;
  }

  // Gentle cursor companion orbit when idle & roaming
  window.addEventListener('pointermove', (e) => {
    if (isDragging || state.isOpen || !state.autoRoam || prefersReducedMotion) return;
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const now = performance.now();
    if (now - lastPointerMoveAt < 260) return;
    lastPointerMoveAt = now;

    // Stay playfully in an open orbit around the cursor without ever sitting under clicks
    const b = getSafeBounds();
    const offsetX = e.clientX > b.vw * 0.5 ? -165 : 110;
    const offsetY = e.clientY > b.vh * 0.55 ? -155 : 95;
    const cl = clampCoords(e.clientX + offsetX, e.clientY + offsetY);
    pos.targetX = cl.x;
    pos.targetY = cl.y;
  }, { passive: true });

  // React to page scroll when collapsed & roaming
  let lastScrollSection = 'about';
  window.addEventListener('scroll', () => {
    if (isDragging || state.isOpen || !state.autoRoam || prefersReducedMotion) return;
    const sections = ['about', 'services', 'portfolio', 'resume', 'blog', 'contact'];
    for (const id of sections) {
      const el = document.getElementById(id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= window.innerHeight * 0.45 && r.bottom >= window.innerHeight * 0.3) {
        if (lastScrollSection !== id) {
          lastScrollSection = id;
          setMood('wave', 1400);
        }
        break;
      }
    }
  }, { passive: true });

  function scheduleNextIdleRoam() {
    clearTimeout(roamTimer);
    roamTimer = setTimeout(() => {
      if (
        state.autoRoam &&
        !state.isOpen &&
        !isDragging &&
        !document.body.classList.contains('modal-open') &&
        !prefersReducedMotion &&
        performance.now() - lastPointerMoveAt > 3500
      ) {
        const b = getSafeBounds();
        const scenicSpots = [
          { x: b.minX + 20, y: b.maxY - 10 },
          { x: b.maxX - 24, y: b.minY + 45 },
          { x: b.minX + 22, y: b.vh * 0.42 },
          { x: b.maxX - 24, y: b.vh * 0.5 },
          { x: b.vw * 0.22, y: b.maxY - 18 },
          { x: b.maxX - 24, y: b.maxY - 90 }
        ];
        const spot = scenicSpots[Math.floor(Math.random() * scenicSpots.length)];
        const clamped = clampCoords(spot.x, spot.y);
        pos.targetX = clamped.x;
        pos.targetY = clamped.y;
      }
      scheduleNextIdleRoam();
    }, 5200);
  }

  function positionPopoverSmart() {
    if (!popoverEl) return;
    const b = getSafeBounds();
    const cw = document.documentElement.clientWidth || b.vw;
    const isBesideDesktop = !b.isMobile && state.mode === 'welcome' && pos.x < cw * 0.4 && pos.y > b.vh * 0.55;
    const popW = isBesideDesktop ? Math.min(342, cw - pos.x - b.launcherW - 28) : Math.min(368, cw - 24);

    popoverEl.style.width = `${popW}px`;
    popoverEl.classList.toggle('is-welcome-compact', state.mode === 'welcome');

    if (isBesideDesktop) {
      popoverEl.style.left = `${b.launcherW + 12}px`;
      popoverEl.style.right = 'auto';
      popoverEl.style.bottom = '0px';
      popoverEl.style.top = 'auto';
      popoverEl.dataset.vAlign = 'beside';
      return;
    }

    const spaceAbove = pos.y - 72;
    const spaceBelow = b.vh - (pos.y + b.launcherH) - (b.isMobile ? 84 : 18);

    if (spaceAbove >= 310 || spaceAbove >= spaceBelow) {
      popoverEl.style.bottom = 'calc(100% + 12px)';
      popoverEl.style.top = 'auto';
      popoverEl.dataset.vAlign = 'top';
    } else {
      popoverEl.style.top = 'calc(100% + 12px)';
      popoverEl.style.bottom = 'auto';
      popoverEl.dataset.vAlign = 'bottom';
    }

    const center = pos.x + b.launcherW / 2;
    const desiredLeft = Math.max(12, Math.min(cw - popW - 12, center - popW / 2));
    popoverEl.style.left = `${(desiredLeft - pos.x).toFixed(1)}px`;
    popoverEl.style.right = 'auto';
  }

  function tickFlight() {
    if (!isDragging) {
      const dx = pos.targetX - pos.x;
      const dy = pos.targetY - pos.y;
      const ease = prefersReducedMotion ? 1 : 0.065;
      pos.vx = dx * ease;
      pos.vy = dy * ease;

      const speed = Math.hypot(pos.vx, pos.vy);
      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        pos.x += pos.vx;
        pos.y += pos.vy;
        applyRootTransform();
        if (speed > 2.4) spawnTrailParticle(pos.x, pos.y);
        if (state.isOpen) positionPopoverSmart();
      } else {
        pos.vx *= 0.6;
        pos.vy *= 0.6;
      }
    }
    requestAnimationFrame(tickFlight);
  }

  // ----------------------------------------------------
  // 5. DOM & Controls Construction
  // ----------------------------------------------------
  let activeHighlightEl = null;
  let highlightTimer = null;
  let speakTimer = null;

  function getLang() {
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }

  function getCopy() {
    return GUIDE_COPY[getLang()] || GUIDE_COPY.en;
  }

  function clearSpotlight() {
    if (activeHighlightEl) {
      activeHighlightEl.classList.remove('guide3d-spotlight');
      activeHighlightEl = null;
    }
    clearTimeout(highlightTimer);
  }

  function focusElement(selector) {
    clearSpotlight();
    const el = document.querySelector(selector);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    el.classList.add('guide3d-spotlight');
    activeHighlightEl = el;
    highlightTimer = setTimeout(clearSpotlight, 3800);
  }

  function scrollToSection(sectionId, highlightSelector) {
    clearSpotlight();
    const sec = document.getElementById(sectionId);
    if (sec) {
      sec.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
    if (highlightSelector) {
      setTimeout(() => {
        const target = document.querySelector(highlightSelector);
        if (target) {
          target.classList.add('guide3d-spotlight');
          activeHighlightEl = target;
          highlightTimer = setTimeout(clearSpotlight, 4200);
        }
      }, 360);
    }
  }

  root.innerHTML = `
    <div class="guide3d-popover" data-guide3d-popover role="dialog" aria-label="Interactive Portfolio Guide" aria-hidden="true">
      <div class="guide3d-popover-header">
        <div class="guide3d-badge">
          <span class="guide3d-eq" data-guide3d-eq aria-hidden="true"><i></i><i></i><i></i></span>
          <span data-guide3d-badge>Maji • 3D Guide</span>
        </div>
        <div class="guide3d-header-btns">
          <button type="button" class="guide3d-icon-btn" data-guide3d-roam-btn title="Free Roam" aria-label="Toggle Free Roam">
            <ion-icon name="navigate-outline"></ion-icon>
          </button>
          <button type="button" class="guide3d-icon-btn" data-guide3d-mute-btn title="Mute / Unmute" aria-label="Toggle Voice">
            <ion-icon name="volume-high-outline"></ion-icon>
          </button>
          <button type="button" class="guide3d-icon-btn" data-guide3d-lang-btn title="EN / العربية" aria-label="Switch Language">
            <ion-icon name="globe-outline"></ion-icon>
          </button>
          <button type="button" class="guide3d-icon-btn" data-guide3d-close aria-label="Minimize Guide">
            <ion-icon name="close-outline"></ion-icon>
          </button>
        </div>
      </div>

      <div class="guide3d-voice-bar" data-guide3d-voice-bar>
        <div class="guide3d-gender-switch" role="group" aria-label="Egyptian Voice Selection">
          <button type="button" class="guide3d-gender-btn" data-guide3d-gender="male">
            <span>👨</span>
            <span data-guide3d-male-lbl>صوت رجل</span>
          </button>
          <button type="button" class="guide3d-gender-btn" data-guide3d-gender="female">
            <span>👩</span>
            <span data-guide3d-female-lbl>صوت ست</span>
          </button>
        </div>
        <button type="button" class="guide3d-replay-btn" data-guide3d-replay title="Replay Egyptian Voice">
          <ion-icon name="volume-medium-outline"></ion-icon>
        </button>
      </div>
      <div class="guide3d-voice-meta" data-guide3d-voice-meta></div>

      <div class="guide3d-popover-body" data-guide3d-body></div>
    </div>

    <div class="guide3d-launcher" data-guide3d-launcher role="button" tabindex="0" aria-expanded="false" aria-label="Drag or Open 3D Guide">
      <span class="guide3d-tooltip" data-guide3d-tooltip></span>
      <div class="guide3d-stage" data-guide3d-stage aria-hidden="true"></div>
      <span class="guide3d-launcher-pill">
        <span class="guide3d-live-dot"></span>
        <span data-guide3d-pill-text>Maji 3D • جولة</span>
      </span>
    </div>
  `;

  const popoverEl = root.querySelector('[data-guide3d-popover]');
  const badgeEl = root.querySelector('[data-guide3d-badge]');
  const eqEl = root.querySelector('[data-guide3d-eq]');
  const bodyEl = root.querySelector('[data-guide3d-body]');
  const closeBtn = root.querySelector('[data-guide3d-close]');
  const langBtn = root.querySelector('[data-guide3d-lang-btn]');
  const muteBtn = root.querySelector('[data-guide3d-mute-btn]');
  const roamBtn = root.querySelector('[data-guide3d-roam-btn]');
  const replayBtn = root.querySelector('[data-guide3d-replay]');
  const maleLbl = root.querySelector('[data-guide3d-male-lbl]');
  const femaleLbl = root.querySelector('[data-guide3d-female-lbl]');
  const genderBtns = root.querySelectorAll('[data-guide3d-gender]');
  const voiceMetaEl = root.querySelector('[data-guide3d-voice-meta]');
  const launcherEl = root.querySelector('[data-guide3d-launcher]');
  const tooltipEl = root.querySelector('[data-guide3d-tooltip]');
  const pillTextEl = root.querySelector('[data-guide3d-pill-text]');
  const stageEl = root.querySelector('[data-guide3d-stage]');

  function setMood(mood, durationMs = 2600) {
    state.mood = mood;
    if (stageEl) stageEl.dataset.mood = mood;
    clearTimeout(speakTimer);
    if (mood !== 'idle' && durationMs > 0) {
      speakTimer = setTimeout(() => {
        state.mood = state.isSpeaking ? 'talk' : 'idle';
        if (stageEl) stageEl.dataset.mood = state.mood;
      }, durationMs);
    }
  }

  function updateVoiceBadgeUI() {
    const t = getCopy();
    if (maleLbl) maleLbl.textContent = t.maleLabel;
    if (femaleLbl) femaleLbl.textContent = t.femaleLabel;

    genderBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.guide3dGender === state.voiceGender);
    });

    if (muteBtn) {
      muteBtn.classList.toggle('is-muted', state.isMuted);
      muteBtn.title = state.isMuted ? t.voiceOff : t.voiceOn;
      muteBtn.innerHTML = `<ion-icon name="${state.isMuted ? 'volume-mute-outline' : 'volume-high-outline'}"></ion-icon>`;
    }

    if (roamBtn) {
      roamBtn.classList.toggle('is-active', state.autoRoam);
      roamBtn.title = t.roamLabel;
    }

    if (eqEl) eqEl.classList.toggle('is-speaking', state.isSpeaking);

    if (voiceMetaEl) {
      const status = getVoiceStatusObj();
      voiceMetaEl.textContent = state.isSpeaking ? t.speakingNow : status.text;
      voiceMetaEl.title = status.tip || '';
      voiceMetaEl.classList.toggle('is-speaking', state.isSpeaking);
      voiceMetaEl.classList.toggle('is-warn', !state.isSpeaking && status.warn);
    }

    root.dataset.voiceGender = state.voiceGender;
  }

  function renderPopover() {
    const t = getCopy();
    if (badgeEl) badgeEl.textContent = t.badge;
    if (pillTextEl) pillTextEl.textContent = t.pillMinimized;
    if (tooltipEl) tooltipEl.textContent = t.tooltip;
    updateVoiceBadgeUI();

    if (!bodyEl) return;

    if (state.mode === 'welcome') {
      bodyEl.innerHTML = `
        <h4 class="guide3d-title">${t.welcomeTitle}</h4>
        <p class="guide3d-desc">${t.welcomeText}</p>
        <div class="guide3d-actions">
          <button type="button" class="guide3d-btn guide3d-btn--primary" data-g3d-action="start-tour">
            <ion-icon name="rocket-outline"></ion-icon>
            <span>${t.btnStartTour}</span>
          </button>
          <button type="button" class="guide3d-btn guide3d-btn--secondary" data-g3d-action="open-help">
            <ion-icon name="compass-outline"></ion-icon>
            <span>${t.btnQuickHelp}</span>
          </button>
        </div>
        <button type="button" class="guide3d-dismiss-link" data-g3d-action="dismiss">${t.btnLater}</button>
      `;
    } else if (state.mode === 'help') {
      const itemsHtml = t.helpItems
        .map(
          (item, idx) => `
          <button type="button" class="guide3d-help-item" data-g3d-help-idx="${idx}">
            <span class="guide3d-help-ico"><ion-icon name="${item.icon}"></ion-icon></span>
            <span class="guide3d-help-meta">
              <strong>${item.title}</strong>
              <small>${item.sub}</small>
            </span>
            <ion-icon name="chevron-forward-outline" class="icon-dir guide3d-help-arrow"></ion-icon>
          </button>`
        )
        .join('');

      bodyEl.innerHTML = `
        <div class="guide3d-help-head">
          <div>
            <h4 class="guide3d-title">${t.helpTitle}</h4>
            <p class="guide3d-sub">${t.helpSub}</p>
          </div>
          <button type="button" class="guide3d-mini-pill" data-g3d-action="back-welcome">${t.helpBack}</button>
        </div>
        <div class="guide3d-help-list">${itemsHtml}</div>
      `;
    } else if (state.mode === 'tour') {
      const chapters = t.chapters;
      const total = chapters.length;
      const idx = Math.max(0, Math.min(total - 1, state.stepIndex));
      const ch = chapters[idx];
      const pct = Math.round(((idx + 1) / total) * 100);
      const isFirst = idx === 0;
      const isLast = idx === total - 1;

      const dotsHtml = chapters
        .map(
          (_, i) =>
            `<button type="button" class="guide3d-dot ${i === idx ? 'active' : ''}" data-g3d-step="${i}" aria-label="${t.stepLabel} ${i + 1}"></button>`
        )
        .join('');

      bodyEl.innerHTML = `
        <div class="guide3d-tour-top">
          <span class="guide3d-chapter-tag">${ch.tag}</span>
          <span class="guide3d-step-counter">${t.stepLabel} ${idx + 1} ${t.ofLabel} ${total}</span>
        </div>
        <div class="guide3d-progress-track"><div class="guide3d-progress-fill" style="width: ${pct}%;"></div></div>
        <h4 class="guide3d-title">${ch.title}</h4>
        <p class="guide3d-desc">${ch.text}</p>
        <div class="guide3d-tour-cta-row">
          ${
            ch.ctaLabel
              ? `<button type="button" class="guide3d-btn guide3d-btn--tint" data-g3d-action="chapter-cta">
                   <ion-icon name="sparkles-outline"></ion-icon>
                   <span>${ch.ctaLabel}</span>
                 </button>`
              : ''
          }
          <button type="button" class="guide3d-mini-pill" data-g3d-action="open-help">
            <ion-icon name="apps-outline"></ion-icon>
            <span>${t.btnHelperMode}</span>
          </button>
        </div>
        <div class="guide3d-tour-nav">
          <button type="button" class="guide3d-nav-btn" data-g3d-action="prev-step" ${isFirst ? 'disabled' : ''}>
            <ion-icon name="arrow-back-outline" class="icon-dir"></ion-icon>
            <span>${t.btnPrev}</span>
          </button>
          <div class="guide3d-dots">${dotsHtml}</div>
          <button type="button" class="guide3d-nav-btn guide3d-nav-btn--primary" data-g3d-action="${isLast ? 'finish-tour' : 'next-step'}">
            <span>${isLast ? t.btnFinish : t.btnNext}</span>
            <ion-icon name="${isLast ? 'checkmark-outline' : 'arrow-forward-outline'}" class="icon-dir"></ion-icon>
          </button>
        </div>
      `;
    }

    if (state.isOpen) {
      requestAnimationFrame(positionPopoverSmart);
    }
  }

  function openPopover(mode, shouldSpeak = false) {
    if (mode) state.mode = mode;
    state.isOpen = true;
    renderPopover();
    positionPopoverSmart();
    popoverEl.classList.add('active');
    popoverEl.setAttribute('aria-hidden', 'false');
    launcherEl.setAttribute('aria-expanded', 'true');
    root.classList.add('is-open');

    if (shouldSpeak && state.mode === 'welcome') {
      const t = getCopy();
      speakClip('welcome', state.voiceGender === 'male' ? t.welcomeSpeechMale : t.welcomeSpeechFemale);
    }
  }

  function closePopover(rememberDismiss = false) {
    state.isOpen = false;
    stopSpeaking();
    popoverEl.classList.remove('active');
    popoverEl.setAttribute('aria-hidden', 'true');
    launcherEl.setAttribute('aria-expanded', 'false');
    root.classList.remove('is-open');
    clearSpotlight();
    if (rememberDismiss) {
      try { sessionStorage.setItem(STORAGE_DISMISSED, 'true'); } catch (_) {}
    }
  }

  function goToTourStep(idx) {
    const chapters = getCopy().chapters;
    state.mode = 'tour';
    state.stepIndex = Math.max(0, Math.min(chapters.length - 1, idx));
    const ch = chapters[state.stepIndex];
    setMood(ch.mood || 'talk', 3400);

    if (state.autoRoam && ch.anchorZone) {
      flyToZone(ch.anchorZone);
    }

    openPopover('tour', false);
    scrollToSection(ch.targetId, ch.highlightSelector);
    speakClip(ch.clipKey, ch.speechAr);
  }

  function runHelpAction(item) {
    if (!item) return;
    if (item.action === 'startTour') {
      goToTourStep(0);
      return;
    }
    if (item.speechAr) speakClip(item.clipKey, item.speechAr);

    if (item.action === 'filterAndInspect') {
      const btn = document.querySelector(`[data-filter-btn][data-cat-key="${item.cat}"]`);
      if (btn) btn.click();
      scrollToSection('portfolio', '#portfolio .project-list');
      flyToZone('mid-left');
      setMood('point', 2400);
      setTimeout(() => {
        if (typeof window.openProjectModalById === 'function') {
          window.openProjectModalById(item.projectId, 'overview');
        }
      }, 420);
    } else if (item.action === 'filterCategory') {
      const btn = document.querySelector(`[data-filter-btn][data-cat-key="${item.cat}"]`);
      if (btn) btn.click();
      scrollToSection('portfolio', '#portfolio .project-list');
      flyToZone('mid-left');
      setMood('point', 2400);
    } else if (item.action === 'openCv') {
      setMood('wave', 1800);
      window.open('./CV_ATS.html', '_blank', 'noopener,noreferrer');
    } else if (item.action === 'contact') {
      setMood('wave', 2000);
      if (typeof window.triggerWhatsAppModal === 'function') {
        window.triggerWhatsAppModal();
      } else {
        scrollToSection('contact', '.contact-form-panel');
        flyToZone('bottom-left');
      }
    }
  }

  // ----------------------------------------------------
  // 6. Interactions
  // ----------------------------------------------------
  if (bodyEl) {
    bodyEl.addEventListener('click', (e) => {
      state.userInteracted = true;
      const actionBtn = e.target.closest('[data-g3d-action]');
      if (actionBtn) {
        const act = actionBtn.dataset.g3dAction;
        const t = getCopy();
        if (act === 'start-tour') {
          goToTourStep(0);
        } else if (act === 'open-help') {
          state.mode = 'help';
          setMood('talk', 1800);
          renderPopover();
          speakClip('help_intro', state.voiceGender === 'male' ? t.helpSpeechMale : t.helpSpeechFemale);
        } else if (act === 'back-welcome') {
          state.mode = 'welcome';
          renderPopover();
          speakClip('welcome', state.voiceGender === 'male' ? t.welcomeSpeechMale : t.welcomeSpeechFemale);
        } else if (act === 'dismiss') {
          closePopover(true);
        } else if (act === 'prev-step') {
          goToTourStep(state.stepIndex - 1);
        } else if (act === 'next-step') {
          goToTourStep(state.stepIndex + 1);
        } else if (act === 'finish-tour') {
          state.tourFinished = true;
          setMood('wave', 2600);
          const msg = state.voiceGender === 'male' ? t.finishSpeechMale : t.finishSpeechFemale;
          closePopover(true);
          if (!state.isMuted) speakClip('finish', msg);
        } else if (act === 'chapter-cta') {
          const ch = getCopy().chapters[state.stepIndex];
          if (ch && typeof ch.ctaAction === 'function') {
            setMood('wave', 2200);
            ch.ctaAction({ focusElement });
          }
        }
        return;
      }

      const dotBtn = e.target.closest('[data-g3d-step]');
      if (dotBtn) {
        const idx = parseInt(dotBtn.dataset.g3dStep, 10);
        if (!Number.isNaN(idx)) goToTourStep(idx);
        return;
      }

      const helpBtn = e.target.closest('[data-g3d-help-idx]');
      if (helpBtn) {
        const idx = parseInt(helpBtn.dataset.g3dHelpIdx, 10);
        runHelpAction(getCopy().helpItems[idx]);
      }
    });
  }

  genderBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.userInteracted = true;
      const chosen = btn.dataset.guide3dGender;
      if (chosen !== 'male' && chosen !== 'female') return;
      state.voiceGender = chosen;
      state.isMuted = false;
      try {
        localStorage.setItem(STORAGE_GENDER, chosen);
        localStorage.setItem(STORAGE_MUTED, 'false');
      } catch (_) {}
      setMood('wave', 2400);
      updateVoiceBadgeUI();

      const t = getCopy();
      if (state.mode === 'tour') {
        const ch = t.chapters[state.stepIndex];
        speakClip(ch?.clipKey || 'gender_sample', ch ? ch.speechAr : t.genderSampleMale, true);
      } else {
        speakClip('gender_sample', chosen === 'male' ? t.genderSampleMale : t.genderSampleFemale, true);
      }
    });
  });

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      state.userInteracted = true;
      state.isMuted = !state.isMuted;
      try { localStorage.setItem(STORAGE_MUTED, String(state.isMuted)); } catch (_) {}
      if (state.isMuted) {
        stopSpeaking();
      } else {
        const t = getCopy();
        const ch = state.mode === 'tour' ? t.chapters[state.stepIndex] : null;
        const fallbackLine = ch?.speechAr || (state.voiceGender === 'male' ? t.welcomeSpeechMale : t.welcomeSpeechFemale);
        speakClip(ch?.clipKey || state.lastClipKey || 'welcome', state.lastSpeechText || fallbackLine, true);
      }
      updateVoiceBadgeUI();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      state.userInteracted = true;
      state.isMuted = false;
      try { localStorage.setItem(STORAGE_MUTED, 'false'); } catch (_) {}
      const t = getCopy();
      const ch = state.mode === 'tour' ? t.chapters[state.stepIndex] : null;
      const line = ch?.speechAr || (state.voiceGender === 'male' ? t.welcomeSpeechMale : t.welcomeSpeechFemale);
      speakClip(ch?.clipKey || state.lastClipKey || 'welcome', line, true);
      updateVoiceBadgeUI();
    });
  }

  if (roamBtn) {
    roamBtn.addEventListener('click', () => {
      state.autoRoam = !state.autoRoam;
      try { localStorage.setItem(STORAGE_ROAM, String(state.autoRoam)); } catch (_) {}
      if (state.autoRoam) {
        const b = getSafeBounds();
        const altX = pos.x < b.vw / 2 ? b.maxX - 24 : b.minX + 24;
        const altY = pos.y < b.vh / 2 ? b.maxY - 24 : b.minY + 40;
        const cl = clampCoords(altX, altY);
        pos.targetX = cl.x;
        pos.targetY = cl.y;
      }
      updateVoiceBadgeUI();
    });
  }

  if (launcherEl) {
    launcherEl.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragOriginX = pos.x;
      dragOriginY = pos.y;
      dragMovedDistance = 0;
      launcherEl.setPointerCapture(e.pointerId);
      root.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragMovedDistance = Math.hypot(dx, dy);
      const clamped = clampCoords(dragOriginX + dx, dragOriginY + dy);
      pos.x = clamped.x;
      pos.y = clamped.y;
      pos.targetX = clamped.x;
      pos.targetY = clamped.y;
      applyRootTransform();
      spawnTrailParticle(pos.x, pos.y);
      if (state.isOpen) positionPopoverSmart();
    }, { passive: true });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      root.classList.remove('is-dragging');
      try { launcherEl.releasePointerCapture(e.pointerId); } catch (_) {}

      if (dragMovedDistance < 6) {
        state.userInteracted = true;
        if (state.isOpen) {
          closePopover(true);
        } else {
          setMood('wave', 2400);
          openPopover(state.mode === 'tour' && state.tourFinished ? 'welcome' : state.mode, true);
        }
      }
    };

    launcherEl.addEventListener('pointerup', endDrag);
    launcherEl.addEventListener('pointercancel', endDrag);

    launcherEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        state.userInteracted = true;
        if (state.isOpen) closePopover(true);
        else openPopover(state.mode, true);
      }
    });

    launcherEl.addEventListener('mouseenter', () => {
      if (state.mood === 'idle') setMood('wave', 1500);
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', () => closePopover(true));

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const topLangToggle = document.querySelector('[data-lang-toggle]');
      if (topLangToggle) topLangToggle.click();
    });
  }

  window.addEventListener('ym:langchange', () => renderPopover());

  window.addEventListener('resize', () => {
    const cl = clampCoords(pos.x, pos.y);
    pos.x = cl.x;
    pos.y = cl.y;
    pos.targetX = cl.x;
    pos.targetY = cl.y;
    applyRootTransform();
    if (state.isOpen) positionPopoverSmart();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.isOpen && !document.body.classList.contains('modal-open')) {
      closePopover(true);
    }
  });

  document.addEventListener('pointerdown', () => {
    state.userInteracted = true;
  }, { once: true, passive: true });

  window.startPortfolioGuideTour = function (startStep = 0) {
    state.userInteracted = true;
    goToTourStep(startStep);
  };
  window.openPortfolioGuideHelp = function () {
    state.userInteracted = true;
    setMood('talk', 2000);
    openPopover('help');
  };

  (function initPosition() {
    const b = getSafeBounds();
    const startX = b.isMobile ? b.maxX - 4 : 24;
    const startY = b.maxY - 6;
    const cl = clampCoords(startX, startY);
    pos.x = cl.x;
    pos.y = cl.y;
    pos.targetX = cl.x;
    pos.targetY = cl.y;
    applyRootTransform();
    requestAnimationFrame(tickFlight);
    scheduleNextIdleRoam();
  })();

  setTimeout(() => {
    let wasDismissed = false;
    try { wasDismissed = sessionStorage.getItem(STORAGE_DISMISSED) === 'true'; } catch (_) {}
    if (!wasDismissed && !document.body.classList.contains('modal-open') && !state.isOpen) {
      setMood('wave', 3600);
      openPopover('welcome', state.userInteracted);
    } else {
      renderPopover();
    }
  }, 1600);

  // ----------------------------------------------------
  // 7. True 3D Mascot Engine (Three.js WebGL + CSS 3D Fallback)
  // ----------------------------------------------------
  function mountCss3DFallback() {
    stageEl.innerHTML = `
      <div class="maji-css3d" data-maji-css>
        <div class="maji-css3d-body">
          <div class="maji-css3d-antenna"><span></span></div>
          <div class="maji-css3d-head">
            <div class="maji-css3d-ear left"></div>
            <div class="maji-css3d-ear right"></div>
            <div class="maji-css3d-visor">
              <span class="maji-css3d-eye"></span>
              <span class="maji-css3d-eye"></span>
            </div>
          </div>
          <div class="maji-css3d-torso"><span class="maji-css3d-core"></span></div>
          <div class="maji-css3d-hand left"></div>
          <div class="maji-css3d-hand right"></div>
        </div>
        <div class="maji-css3d-shadow"></div>
      </div>
    `;
    const cssRoot = stageEl.querySelector('[data-maji-css]');
    if (!cssRoot || prefersReducedMotion) return;

    window.addEventListener('pointermove', (e) => {
      if (isDragging) return;
      const rect = stageEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 360));
      cssRoot.style.setProperty('--mx', (nx * 16).toFixed(2) + 'deg');
      cssRoot.style.setProperty('--my', (-ny * 12).toFixed(2) + 'deg');
    }, { passive: true });
  }

  function initThreeJSMascot() {
    if (typeof window.THREE === 'undefined') return false;
    const THREE = window.THREE;

    const canvas = document.createElement('canvas');
    canvas.className = 'guide3d-canvas';
    stageEl.innerHTML = '';
    stageEl.appendChild(canvas);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (_) {
      return false;
    }

    const width = 108;
    const height = 108;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    if ('outputEncoding' in renderer && THREE.sRGBEncoding) {
      renderer.outputEncoding = THREE.sRGBEncoding;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.12, 4.95);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.95);
    keyLight.position.set(2.8, 4.4, 4.0);
    scene.add(keyLight);

    const blueRim = new THREE.PointLight(0x38bdf8, 1.4, 12);
    blueRim.position.set(-2.8, 1.4, 2.8);
    scene.add(blueRim);

    const indigoRim = new THREE.PointLight(0x6366f1, 0.9, 10);
    indigoRim.position.set(2.8, -0.8, 2.2);
    scene.add(indigoRim);

    const porcelainMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.08 });
    const navyMat = new THREE.MeshStandardMaterial({ color: 0x0a2540, roughness: 0.28, metalness: 0.32 });
    const visorMat = new THREE.MeshStandardMaterial({ color: 0x06182c, roughness: 0.08, metalness: 0.45 });
    const cobaltMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.28, metalness: 0.22 });
    const glowEyeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.25,
      roughness: 0.15
    });
    const glowEmeraldMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 1.15,
      roughness: 0.2
    });
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const mascotRoot = new THREE.Group();
    scene.add(mascotRoot);

    const floatGroup = new THREE.Group();
    mascotRoot.add(floatGroup);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.34, 0);
    floatGroup.add(headGroup);

    const headShell = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), porcelainMat);
    headShell.scale.set(1.12, 0.94, 0.95);
    headGroup.add(headShell);

    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.55, 28, 20), visorMat);
    visor.scale.set(1.06, 0.66, 0.56);
    visor.position.set(0, -0.02, 0.35);
    headGroup.add(visor);

    const eyeGeo = new THREE.SphereGeometry(0.082, 16, 16);
    const leftEye = new THREE.Mesh(eyeGeo, glowEyeMat);
    leftEye.scale.set(0.88, 1.32, 0.45);
    leftEye.position.set(-0.2, 0.02, 0.63);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, glowEyeMat);
    rightEye.scale.set(0.88, 1.32, 0.45);
    rightEye.position.set(0.2, 0.02, 0.63);
    headGroup.add(rightEye);

    const glintGeo = new THREE.SphereGeometry(0.024, 10, 10);
    const leftGlint = new THREE.Mesh(glintGeo, whiteMat);
    leftGlint.position.set(-0.18, 0.06, 0.665);
    headGroup.add(leftGlint);

    const rightGlint = new THREE.Mesh(glintGeo, whiteMat);
    rightGlint.position.set(0.22, 0.06, 0.665);
    headGroup.add(rightGlint);

    const voiceBar = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.035, 0.04), glowEmeraldMat);
    voiceBar.position.set(0, -0.16, 0.62);
    headGroup.add(voiceBar);

    const earGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.11, 20);
    const leftEar = new THREE.Mesh(earGeo, cobaltMat);
    leftEar.rotation.z = Math.PI / 2;
    leftEar.position.set(-0.69, 0.0, 0);
    headGroup.add(leftEar);

    const rightEar = new THREE.Mesh(earGeo, cobaltMat);
    rightEar.rotation.z = Math.PI / 2;
    rightEar.position.set(0.69, 0.0, 0);
    headGroup.add(rightEar);

    const headband = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.042, 12, 32, Math.PI), navyMat);
    headband.position.set(0, 0.02, 0);
    headGroup.add(headband);

    const antennaStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.25, 12), navyMat);
    antennaStem.position.set(0, 0.72, -0.02);
    headGroup.add(antennaStem);

    const antennaOrb = new THREE.Mesh(new THREE.SphereGeometry(0.082, 16, 16), glowEmeraldMat);
    antennaOrb.position.set(0, 0.87, -0.02);
    headGroup.add(antennaOrb);

    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, -0.56, 0);
    floatGroup.add(torsoGroup);

    const torsoShell = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 20), navyMat);
    torsoShell.scale.set(0.94, 1.04, 0.86);
    torsoGroup.add(torsoShell);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.035, 10, 24), porcelainMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.31, 0);
    torsoGroup.add(collar);

    const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.024, 10, 24), glowEyeMat);
    coreRing.position.set(0, 0.04, 0.35);
    torsoGroup.add(coreRing);

    const handGeo = new THREE.SphereGeometry(0.145, 18, 16);
    const leftHand = new THREE.Mesh(handGeo, porcelainMat);
    leftHand.scale.set(0.95, 1.15, 0.9);
    leftHand.position.set(-0.66, -0.52, 0.2);
    floatGroup.add(leftHand);

    const rightHand = new THREE.Mesh(handGeo, porcelainMat);
    rightHand.scale.set(0.95, 1.15, 0.9);
    rightHand.position.set(0.66, -0.52, 0.2);
    floatGroup.add(rightHand);

    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x0a2540, transparent: true, opacity: 0.14 });
    const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.54, 24), shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.set(0, -1.24, 0);
    mascotRoot.add(shadowDisc);

    let pointerX = 0;
    let pointerY = 0;

    window.addEventListener('pointermove', (e) => {
      const rect = stageEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      pointerX = Math.max(-1, Math.min(1, (e.clientX - cx) / 420));
      pointerY = Math.max(-1, Math.min(1, (e.clientY - cy) / 420));
    }, { passive: true });

    let nextBlinkAt = 2.6;
    const clock = new THREE.Clock();

    function renderFrame() {
      const elapsed = clock.getElapsedTime();

      const isFem = state.voiceGender === 'female';
      const targetAccent = isFem ? 0xc084fc : 0x38bdf8;
      glowEyeMat.color.setHex(targetAccent);
      glowEyeMat.emissive.setHex(targetAccent);
      cobaltMat.color.setHex(isFem ? 0x7c3aed : 0x2563eb);

      const bob = prefersReducedMotion ? 0 : Math.sin(elapsed * 2.5) * 0.085;
      floatGroup.position.y = bob;
      const shadowScale = 1 - bob * 1.4;
      shadowDisc.scale.set(shadowScale, shadowScale, 1);

      const bankZ = Math.max(-0.28, Math.min(0.28, -pos.vx * 0.018));
      const pitchX = Math.max(-0.22, Math.min(0.22, pos.vy * 0.012));
      mascotRoot.rotation.z += (bankZ - mascotRoot.rotation.z) * 0.12;
      mascotRoot.rotation.x += (pitchX - mascotRoot.rotation.x) * 0.12;

      const dirBias = pos.x > window.innerWidth / 2 ? -0.18 : 0.18;
      const talkBob = state.isSpeaking && !prefersReducedMotion ? Math.sin(elapsed * 8) * 0.06 : 0;
      const targetRotY = pointerX * 0.42 + dirBias;
      const targetRotX = pointerY * 0.24 + talkBob;
      headGroup.rotation.y += (targetRotY - headGroup.rotation.y) * 0.09;
      headGroup.rotation.x += (targetRotX - headGroup.rotation.x) * 0.09;
      torsoGroup.rotation.y += (targetRotY * 0.45 - torsoGroup.rotation.y) * 0.07;

      const eyeOffsetX = pointerX * 0.035;
      const eyeOffsetY = -pointerY * 0.025;
      leftEye.position.x = -0.2 + eyeOffsetX;
      rightEye.position.x = 0.2 + eyeOffsetX;
      leftEye.position.y = 0.02 + eyeOffsetY;
      rightEye.position.y = 0.02 + eyeOffsetY;
      leftGlint.position.x = -0.18 + eyeOffsetX;
      rightGlint.position.x = 0.22 + eyeOffsetX;
      leftGlint.position.y = 0.06 + eyeOffsetY;
      rightGlint.position.y = 0.06 + eyeOffsetY;

      let eyeScaleY = 1.32;
      if (state.mood === 'wave') {
        eyeScaleY = 0.58;
      } else if (elapsed > nextBlinkAt) {
        const blinkPhase = elapsed - nextBlinkAt;
        if (blinkPhase < 0.14) eyeScaleY = 0.12;
        else nextBlinkAt = elapsed + 2.8 + Math.random() * 2.4;
      }
      leftEye.scale.y += (eyeScaleY - leftEye.scale.y) * 0.35;
      rightEye.scale.y += (eyeScaleY - rightEye.scale.y) * 0.35;
      leftGlint.visible = leftEye.scale.y > 0.45;
      rightGlint.visible = rightEye.scale.y > 0.45;

      if (state.isSpeaking && !prefersReducedMotion) {
        voiceBar.scale.x = 1.1 + Math.abs(Math.sin(elapsed * 14)) * 0.85;
        voiceBar.scale.y = 1.2 + Math.abs(Math.cos(elapsed * 18)) * 1.9;
      } else if (state.mood === 'wave' || state.mood === 'talk') {
        voiceBar.scale.x = 1 + Math.abs(Math.sin(elapsed * 8)) * 0.45;
        voiceBar.scale.y = 1 + Math.abs(Math.cos(elapsed * 10)) * 0.7;
      } else {
        voiceBar.scale.x += (0.85 - voiceBar.scale.x) * 0.15;
        voiceBar.scale.y += (0.7 - voiceBar.scale.y) * 0.15;
      }

      if (state.mood === 'wave' && !prefersReducedMotion) {
        rightHand.position.x += (0.78 - rightHand.position.x) * 0.14;
        rightHand.position.y += (0.14 + Math.sin(elapsed * 9) * 0.14 - rightHand.position.y) * 0.22;
        rightHand.position.z += (0.35 - rightHand.position.z) * 0.14;
      } else if ((state.mood === 'point' || state.isSpeaking) && !prefersReducedMotion) {
        rightHand.position.x += (0.75 - rightHand.position.x) * 0.12;
        rightHand.position.y += (-0.18 + Math.sin(elapsed * 4.5) * 0.08 - rightHand.position.y) * 0.14;
        rightHand.position.z += (0.46 - rightHand.position.z) * 0.12;
      } else {
        rightHand.position.x += (0.66 - rightHand.position.x) * 0.1;
        rightHand.position.y += (-0.52 + Math.sin(elapsed * 2.4 + 1.2) * 0.05 - rightHand.position.y) * 0.1;
        rightHand.position.z += (0.2 - rightHand.position.z) * 0.1;
      }
      leftHand.position.y = -0.52 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 2.4 + 2.4) * 0.05);

      antennaOrb.scale.setScalar(1 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 3.8) * 0.09));

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();
    return true;
  }

  if (!initThreeJSMascot()) {
    mountCss3DFallback();
  }
})();
