(function (global) {
  'use strict';

  var I18N = {
    en: {
      skipLink: 'Skip to main content',
      brandName: 'Abed Badriah',
      navProjects: 'Projects',
      navSkills: 'Skills',
      navEducation: 'Education',
      navContact: 'Contact',
      openPaletteAria: 'Open quick jump menu',
      heroBadge: 'B.Sc. Computer Science · Class of 2028 · Jerusalem',
      heroName: 'Abed Alrahman Badriah',
      heroRole: 'Computer Science Student (B.Sc.) — C / C++ & Software Development',
      heroLead: 'Focused on structured C and C++ engineering: building responsive multithreaded desktop interfaces with Dear ImGui and DirectX 9, clean OOP game engines, and networked systems grounded in solid data structures.',
      ctaExploreProjects: 'Explore Projects & Live Labs',
      copyBadge: 'Copy',
      copiedBadge: 'Copied',
      tabSummary: 'Summary',
      tabStack: 'Core Stack',
      tabSpoken: 'Spoken',
      specPrimaryFocusLabel: 'Primary Focus',
      specCurrentStudyLabel: 'Current Degree',
      specCurrentStudyVal: 'B.Sc. Computer Science (2nd Yr, JMC)',
      specPriorStudyLabel: 'Prior Foundation',
      specPriorStudyVal: '3 Yrs CS & SE Coursework (JCE)',
      specLocationLabel: 'Location',
      specLocationVal: 'Jerusalem, Israel',
      specPhoneLabel: 'Phone',
      langArabic: 'Arabic',
      langArabicLevel: 'Native',
      langEnglish: 'English',
      langHebrew: 'Hebrew',
      langProfDetail: 'Strong reading & technical writing',
      badgeNative: 'Native',
      badgePro: 'Professional',
      projectsTitle: 'Software Engineering Projects',
      projectsDesc: 'Two complete C++ projects from coursework — each paired with an interactive browser simulation modelling its real thread architecture, STL data structures, or game AI logic.',
      weatherContext: 'Course Final Project',
      weatherSub: '— Real-Time Desktop Weather Client',
      weatherSummary: 'Extended a C++ / Dear ImGui desktop application framework by designing and implementing the custom weather user interface, REST API integration, and application state management.',
      weatherBullet1: 'Connected the client to the OpenWeatherMap API via <code>cpp-httplib</code> and parsed JSON payloads with <code>nlohmann/json</code>, offloading HTTP requests to background threads (<code>std::thread</code>, <code>std::atomic</code>) so the GUI stays responsive during live fetches.',
      weatherBullet2: 'Built interactive GUI views for city search, live temperature/humidity/wind metrics, and a dynamic favorites list powered by STL algorithms (<code>std::find_if</code>, <code>std::remove_if</code>).',
      viewSourceGithub: 'View Repository on GitHub',
      weatherLabNote: 'Simulated Local Fixture',
      weatherTabClient: 'Desktop Client',
      weatherTabThreads: 'Thread Pipeline',
      weatherTabJson: 'JSON Payload',
      weatherSearchLabel: 'City name',
      weatherSearchPlaceholder: 'Search city (e.g. Jerusalem, Haifa, London)',
      weatherFetchBtn: 'Fetch',
      favoritedLabel: 'In Favorites',
      addFavoriteLabel: 'Add Favorite',
      replayThreadBtn: 'Simulate Non-Blocking Fetch Cycle',
      diggerContext: 'Object-Oriented Programming Course Project',
      diggerSub: '— Turn-Based Console Strategy Game',
      diggerSummary: 'Architected a multi-class C++ game engine enforcing strict separation of concerns across <code>Controller</code>, <code>Board</code>, <code>Digger</code>, and <code>Guard</code> classes with one-directional dependencies and <code>const</code>-correct board access.',
      diggerBullet1: 'Implemented level parsing and validation from external configuration files (<code>Board.txt</code>), managing 2D grid state (<code>std::vector&lt;std::vector&lt;char&gt;&gt;</code>), stone allowances, and score/board persistence across life-loss resets.',
      diggerBullet2: 'Engineered a deterministic greedy chase algorithm for enemy AI using Manhattan-distance axis prioritization, paired with a flicker-free console rendering loop using cursor positioning.',
      diggerLabNote: 'Interactive Engine & AI',
      diggerTabPlay: 'Play Console',
      diggerTabArch: 'OOP Architecture',
      diggerTabBoard: 'Board.txt',
      level1Btn: 'Level 01',
      level2Btn: 'Level 02',
      resetBtn: 'Reset',
      skillsTitle: 'Technical Skills & Engineering Cross-Reference',
      skillsDesc: 'Click any skill tag to inspect exactly where it is applied across projects and university coursework — no arbitrary percentage bars.',
      filterAll: 'All',
      filterLanguages: 'Languages',
      filterLibraries: 'Libraries & APIs',
      filterConcepts: 'Core Concepts',
      filterTools: 'Tools & Build',
      evidenceHeading: 'Applied In',
      educationTitle: 'Academic Background & Coursework',
      educationDesc: 'Filter completed and ongoing university coursework by engineering track.',
      courseAll: 'All Coursework',
      courseSystems: 'Systems & C/C++',
      courseOop: 'OOP & Data Structures',
      courseWebNet: 'Networks & Web',
      courseMath: 'Mathematics & Logic',
      jmcName: 'Jerusalem Multidisciplinary College (JMC)',
      jmcDegree: 'B.Sc. in Computer Science (2nd Year)',
      jceName: 'Azrieli College of Engineering (JCE)',
      jceDegree: 'Computer Science & Software Engineering Coursework',
      jerusalemLoc: 'Jerusalem, Israel',
      contactTitle: 'Get in Touch',
      contactLead: 'Open to Computer Science internships, junior C/C++ or software engineering roles, and collaborative technical projects.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      openBadge: 'Open',
      composerTitle: 'Quick Message Draft',
      composerNote: 'Validates your message and opens your mail client (or copies the formatted draft) — no external tracking or server dependency.',
      errorSummaryTitle: 'Please check the fields below:',
      fieldName: 'Your Name',
      fieldEmail: 'Your Email',
      fieldMessage: 'Message',
      sendMailBtn: 'Open in Email Client',
      copyDraftBtn: 'Copy Draft',
      footerCopy: 'Abed Alrahman Badriah · Computer Science (B.Sc.) · Jerusalem',
      backToTop: 'Back to top',
      paletteTitle: 'Quick Navigation',
      palettePlaceholder: 'Type to jump (e.g. WeatherApp, Digger, CMake, Theme, عربي)...',
      errNameRequired: 'Enter your name.',
      errEmailInvalid: 'Enter a valid email address.',
      errMessageRequired: 'Write a short message before sending.',
      draftCopiedStatus: 'Message draft copied to clipboard.',
      mailtoOpenedStatus: 'Opening email client with your prepared draft.'
    },
    ar: {
      skipLink: 'الانتقال إلى المحتوى الرئيسي',
      brandName: 'عبد الرحمن بدرية',
      navProjects: 'المشاريع',
      navSkills: 'المهارات',
      navEducation: 'التعليم',
      navContact: 'التواصل',
      openPaletteAria: 'فتح قائمة الانتقال السريع',
      heroBadge: 'بكالوريوس علوم الحاسوب · التخرج المتوقع 2028 · القدس',
      heroName: 'عبد الرحمن بدرية',
      heroRole: 'طالب علوم حاسوب (B.Sc.) — تطوير برمجيات بلغة C / C++',
      heroLead: 'أركز على بناء برمجيات منظمة بلغة C و C++: واجهات سطح مكتب تفاعلية متعددة الخيوط باستخدام Dear ImGui و DirectX 9، ومحركات ألعاب قائمة على البرمجة كائنية التوجه، وتطبيقات شبكات مبنية على هياكل بيانات متينة.',
      ctaExploreProjects: 'استكشاف المشاريع والمختبرات التفاعلية',
      copyBadge: 'نسخ',
      copiedBadge: 'تم النسخ',
      tabSummary: 'ملخص',
      tabStack: 'التقنيات',
      tabSpoken: 'اللغات',
      specPrimaryFocusLabel: 'التخصص الأساسي',
      specCurrentStudyLabel: 'الدراسة الحالية',
      specCurrentStudyVal: 'بكالوريوس علوم الحاسوب (السنة الثانية - JMC)',
      specPriorStudyLabel: 'الدراسة السابقة',
      specPriorStudyVal: '3 سنوات مساقات علوم حاسوب وهندسة برمجيات (JCE)',
      specLocationLabel: 'الموقع',
      specLocationVal: 'القدس',
      specPhoneLabel: 'الهاتف',
      langArabic: 'العربية',
      langArabicLevel: 'اللغة الأم',
      langEnglish: 'الإنجليزية',
      langHebrew: 'العبرية',
      langProfDetail: 'كفاءة مهنية (قراءة وكتابة تقنية قوية)',
      badgeNative: 'اللغة الأم',
      badgePro: 'إتقان مهني',
      projectsTitle: 'مشاريع هندسة البرمجيات',
      projectsDesc: 'مشروعان متكاملان بلغة C++ — كل مشروع مرفق بمحاكاة تفاعلية حية تشرح آلية الخيوط المتوازية، خوارزميات STL، أو منطق الذكاء الاصطناعي داخل المتصفح.',
      weatherContext: 'مشروع التخرج للمساق',
      weatherSub: '— عميل طقس لسطح المكتب بالوقت الفعلي',
      weatherSummary: 'تطوير وتوسيع تطبيق سطح مكتب بلغة C++ و Dear ImGui عبر تصميم واجهة الطقس، ربط واجهة برمجة التطبيقات REST API، وإدارة حالة التطبيق.',
      weatherBullet1: 'ربط التطبيق بواجهة OpenWeatherMap عبر <code>cpp-httplib</code> وتحليل استجابات JSON باستخدام <code>nlohmann/json</code>، مع فصل طلبات الشبكة إلى خيوط خلفية (<code>std::thread</code> و <code>std::atomic</code>) للحفاظ على استجابة الواجهة أثناء الجلب.',
      weatherBullet2: 'بناء واجهات تفاعلية للبحث عن المدن، عرض الحرارة والرطوبة والرياح، وقائمة مفضلة ديناميكية تعتمد على خوارزميات STL مثل <code>std::find_if</code> و <code>std::remove_if</code>.',
      viewSourceGithub: 'عرض الكود على GitHub',
      weatherLabNote: 'محاكاة محلية للبيانات',
      weatherTabClient: 'واجهة التطبيق',
      weatherTabThreads: 'مسار الخيوط',
      weatherTabJson: 'بيانات JSON',
      weatherSearchLabel: 'اسم المدينة',
      weatherSearchPlaceholder: 'ابحث عن مدينة (مثل Jerusalem, Haifa, London)',
      weatherFetchBtn: 'جلب',
      favoritedLabel: 'في المفضلة',
      addFavoriteLabel: 'إضافة للمفضلة',
      replayThreadBtn: 'محاكاة دورة الجلب غير المعطِّلة',
      diggerContext: 'مشروع مساق البرمجة كائنية التوجه (OOP)',
      diggerSub: '— لعبة استراتيجية عبر سطر الأوامر',
      diggerSummary: 'تصميم محرك لعبة متعدد الفئات بلغة C++ يفرض فصلاً صارماً للمسؤوليات بين <code>Controller</code> و <code>Board</code> و <code>Digger</code> و <code>Guard</code> باعتمادية أحادية الاتجاه والوصول الآمن عبر <code>const</code>.',
      diggerBullet1: 'بناء محلل ومُدقق للمراحل من ملفات خارجية (<code>Board.txt</code>)، وإدارة شبكة ثنائية الأبعاد (<code>std::vector&lt;std::vector&lt;char&gt;&gt;</code>) مع حساب عدد الصخور المسموح وحفظ النقاط واللوحة عند فقدان الحياة.',
      diggerBullet2: 'تطوير خوارزمية مطاردة حتمية للعدو باستخدام أولوية المحاور وفق مسافة مانهاتن، مع حلقة رسم خالية من الوميض عبر التحكم بموضع المؤشر.',
      diggerLabNote: 'محرك تفاعلي وذكاء اصطناعي',
      diggerTabPlay: 'تشغيل اللعبة',
      diggerTabArch: 'هيكلة OOP',
      diggerTabBoard: 'ملف Board.txt',
      level1Btn: 'المرحلة 01',
      level2Btn: 'المرحلة 02',
      resetBtn: 'إعادة ضبط',
      skillsTitle: 'المهارات التقنية والمرجع التطبيقي',
      skillsDesc: 'اضغط على أي مهارة لمعاينة المشاريع والمساقات الجامعية التي استُخدمت فيها عملياً — بدون أشرطة نسب وهمية.',
      filterAll: 'الكل',
      filterLanguages: 'اللغات',
      filterLibraries: 'المكتبات والواجهات',
      filterConcepts: 'المفاهيم الأساسية',
      filterTools: 'الأدوات والبناء',
      evidenceHeading: 'استُخدمت عملياً في',
      educationTitle: 'الخلفية الأكاديمية والمساقات',
      educationDesc: 'تصفح المساقات الجامعية المنجزة والحالية حسب المسار الهندسي.',
      courseAll: 'جميع المساقات',
      courseSystems: 'الأنظمة و C/C++',
      courseOop: 'OOP وهياكل البيانات',
      courseWebNet: 'الشبكات والويب',
      courseMath: 'الرياضيات والمنطق',
      jmcName: 'الكلية الأكاديمية متعددة التخصصات في القدس (JMC)',
      jmcDegree: 'بكالوريوس علوم الحاسوب (السنة الثانية)',
      jceName: 'كلية عزرائيلي للهندسة (JCE)',
      jceDegree: 'مساقات علوم الحاسوب وهندسة البرمجيات',
      jerusalemLoc: 'القدس',
      contactTitle: 'تواصل معي',
      contactLead: 'متاح لفرص التدريب العملي في علوم الحاسوب، أو وظائف مطور مبتدئ في C/C++ وتطوير البرمجيات، والمشاريع الهندسية المشتركة.',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف',
      openBadge: 'فتح',
      composerTitle: 'إعداد رسالة سريعة',
      composerNote: 'يتحقق من الحقول ويفتح برنامج البريد لديك (أو ينسخ المسودة) مباشرةً بدون أي تتبع أو خوادم وسيطة.',
      errorSummaryTitle: 'يرجى مراجعة الحقول التالية:',
      fieldName: 'الاسم',
      fieldEmail: 'البريد الإلكتروني',
      fieldMessage: 'الرسالة',
      sendMailBtn: 'فتح في برنامج البريد',
      copyDraftBtn: 'نسخ نص الرسالة',
      footerCopy: 'عبد الرحمن بدرية · علوم الحاسوب (B.Sc.) · القدس',
      backToTop: 'العودة للأعلى',
      paletteTitle: 'انتقال سريع',
      palettePlaceholder: 'اكتب للانتقال (مثل WeatherApp, Digger, CMake, Theme)...',
      errNameRequired: 'يرجى إدخال اسمك.',
      errEmailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
      errMessageRequired: 'يرجى كتابة رسالة قصيرة قبل الإرسال.',
      draftCopiedStatus: 'تم نسخ مسودة الرسالة إلى الحافظة.',
      mailtoOpenedStatus: 'جارٍ فتح برنامج البريد بالرسالة المُعدّة.'
    }
  };

  var SKILL_GROUPS = [
    {
      id: 'languages',
      titleEn: 'Languages',
      titleAr: 'لغات البرمجة',
      items: [
        {
          id: 'cpp',
          name: 'C++',
          summaryEn: 'Primary engineering language for multi-class OOP systems, desktop Dear ImGui apps, and STL-driven data pipelines.',
          summaryAr: 'اللغة الأساسية لبناء الأنظمة الكائنية، تطبيقات سطح المكتب عبر Dear ImGui، ومعالجة البيانات بـ STL.',
          evidenceEn: ['WeatherApp — Desktop Weather Client (C++ / ImGui)', 'Digger — Multi-class OOP Game Engine', 'JMC — Object-Oriented Programming in C++'],
          evidenceAr: ['تطبيق WeatherApp — واجهة سطح مكتب متعددة الخيوط', 'لعبة Digger — محرك ألعاب OOP متعدد الفئات', 'كلية JMC — مساق البرمجة كائنية التوجه بلغة C++']
        },
        {
          id: 'c',
          name: 'C',
          summaryEn: 'Low-level programming, pointer arithmetic, memory management, and POSIX/network socket applications.',
          summaryAr: 'البرمجة منخفضة المستوى، إدارة الذاكرة والمؤشرات، وتطبيقات الشبكات والمقابس.',
          evidenceEn: ['JMC — C Programming & Computer Architecture', 'JCE — Network Applications in C'],
          evidenceAr: ['كلية JMC — برمجة C ومعمارية الحاسوب', 'كلية JCE — تطبيقات الشبكات بلغة C']
        },
        {
          id: 'java',
          name: 'Java',
          summaryEn: 'Object-oriented design principles, polymorphism, interfaces, and advanced OOP modeling.',
          summaryAr: 'مبادئ البرمجة كائنية التوجه، تعدد الأشكال، والنمذجة المتقدمة.',
          evidenceEn: ['JCE — Object-Oriented Programming & Advanced OOP in Java'],
          evidenceAr: ['كلية JCE — البرمجة كائنية التوجه والبرمجة المتقدمة بلغة Java']
        },
        {
          id: 'js',
          name: 'JavaScript',
          summaryEn: 'Interactive client-side DOM logic, asynchronous browser workflows, and web fundamentals.',
          summaryAr: 'تطوير واجهات الويب التفاعلية ومنطق المتصفح.',
          evidenceEn: ['JCE — Internet Programming (HTML, CSS, JavaScript)'],
          evidenceAr: ['كلية JCE — برمجة الإنترنت (HTML, CSS, JavaScript)']
        },
        {
          id: 'html5',
          name: 'HTML5',
          summaryEn: 'Semantic document architecture and accessible web markup.',
          summaryAr: 'بناء صفحات الويب الدلالية وفق معايير الوصول.',
          evidenceEn: ['JCE — Internet Programming (HTML, CSS, JavaScript)'],
          evidenceAr: ['كلية JCE — برمجة الإنترنت (HTML, CSS, JavaScript)']
        },
        {
          id: 'css3',
          name: 'CSS3',
          summaryEn: 'Responsive layout systems, CSS Grid/Flexbox, and token-driven styling.',
          summaryAr: 'تصميم التخطيطات المتجاوبة وأنظمة الشبكات والأنماط.',
          evidenceEn: ['JCE — Internet Programming (HTML, CSS, JavaScript)'],
          evidenceAr: ['كلية JCE — برمجة الإنترنت (HTML, CSS, JavaScript)']
        }
      ]
    },
    {
      id: 'libraries',
      titleEn: 'Libraries & APIs',
      titleAr: 'المكتبات وواجهات البرمجة',
      items: [
        {
          id: 'stl',
          name: 'STL (std::vector)',
          summaryEn: 'Managing 2D grids and dynamic collections with standard algorithms such as std::find_if and std::remove_if.',
          summaryAr: 'إدارة الشبكات ثنائية الأبعاد والمجموعات الديناميكية مع خوارزميات std::find_if و std::remove_if.',
          evidenceEn: ['WeatherApp — Dynamic Favorites via std::find_if / std::remove_if', 'Digger — 2D Board grid (std::vector<std::vector<char>>)', 'JCE — Data Structures'],
          evidenceAr: ['تطبيق WeatherApp — إدارة قائمة المفضلة بخوارزميات STL', 'لعبة Digger — تمثيل اللوحة ثنائية الأبعاد', 'كلية JCE — مساق هياكل البيانات']
        },
        {
          id: 'imgui',
          name: 'Dear ImGui',
          summaryEn: 'Immediate-mode C++ GUI design for interactive search views, weather metrics, and responsive desktop state.',
          summaryAr: 'تصميم واجهات مستخدم فورية بلغة C++ للبحث، عرض المقاييس الحية، وإدارة الحالة.',
          evidenceEn: ['WeatherApp — Custom Desktop GUI & State Views'],
          evidenceAr: ['تطبيق WeatherApp — واجهة البحث وعرض الطقس وقائمة المفضلة']
        },
        {
          id: 'dx9',
          name: 'DirectX 9',
          summaryEn: 'Graphics backend supporting the C++ / Dear ImGui desktop rendering loop.',
          summaryAr: 'الواجهة الرسومية المشغّلة لحلقة العرض في تطبيق Dear ImGui.',
          evidenceEn: ['WeatherApp — Desktop Application Framework & Render Loop'],
          evidenceAr: ['تطبيق WeatherApp — بيئة العرض الرسومية لتطبيق سطح المكتب']
        },
        {
          id: 'httplib',
          name: 'cpp-httplib',
          summaryEn: 'Synchronous HTTP client requests executed safely on worker threads to fetch REST endpoints.',
          summaryAr: 'تنفيذ طلبات HTTP لجلب البيانات من واجهات REST عبر خيوط خلفية.',
          evidenceEn: ['WeatherApp — OpenWeatherMap API Integration'],
          evidenceAr: ['تطبيق WeatherApp — الاتصال بواجهة OpenWeatherMap API']
        },
        {
          id: 'json',
          name: 'nlohmann/json',
          summaryEn: 'Parsing and validating structured REST API JSON payloads cleanly in modern C++.',
          summaryAr: 'تحليل وقراءة بيانات JSON القادمة من واجهات البرمجة بلغة C++.',
          evidenceEn: ['WeatherApp — Live Weather Payload Parsing'],
          evidenceAr: ['تطبيق WeatherApp — تحليل بيانات الحرارة والرطوبة والرياح']
        },
        {
          id: 'win32',
          name: 'Win32 API',
          summaryEn: 'Windows desktop windowing, console cursor positioning, and native OS integration.',
          summaryAr: 'التكامل مع نظام ويندوز وإدارة نوافذ ومؤشر سطر الأوامر.',
          evidenceEn: ['WeatherApp — Windows Desktop Shell', 'Digger — Flicker-Free Console Cursor Positioning'],
          evidenceAr: ['تطبيق WeatherApp — نافذة التطبيق على ويندوز', 'لعبة Digger — التحكم بمؤشر الطرفية لمنع الوميض']
        }
      ]
    },
    {
      id: 'concepts',
      titleEn: 'Core Concepts',
      titleAr: 'المفاهيم الهندسية الأساسية',
      items: [
        {
          id: 'oop',
          name: 'Object-Oriented Design (OOP)',
          summaryEn: 'Encapsulation, one-directional class dependencies, const-correctness, and clear ownership boundaries.',
          summaryAr: 'التغليف، الاعتمادية أحادية الاتجاه بين الفئات، واستخدام const بشكل منضبط.',
          evidenceEn: ['Digger — Controller, Board, Digger & Guard Class Architecture', 'JMC & JCE — OOP in C++ & Advanced OOP in Java'],
          evidenceAr: ['لعبة Digger — فصل الفئات Controller و Board و Digger و Guard', 'كليتا JMC و JCE — مساقات OOP بلغة C++ و Java']
        },
        {
          id: 'ds',
          name: 'Data Structures',
          summaryEn: 'Practical selection of contiguous containers, 2D grids, and algorithmic traversal strategies.',
          summaryAr: 'اختيار هياكل البيانات المناسبة والمصفوفات ثنائية الأبعاد وخوارزميات البحث.',
          evidenceEn: ['Digger — 2D Grid State & Manhattan Chase Logic', 'JCE — Data Structures Coursework'],
          evidenceAr: ['لعبة Digger — حالة الشبكة ثنائية الأبعاد وخوارزمية المطاردة', 'كلية JCE — مساق هياكل البيانات']
        },
        {
          id: 'threads',
          name: 'Multithreading (std::thread, std::atomic)',
          summaryEn: 'Offloading blocking network I/O to worker threads while synchronizing state cleanly with atomics.',
          summaryAr: 'نقل عمليات الشبكة المعطّلة إلى خيوط خلفية ومزامنة الحالة بأمان عبر std::atomic.',
          evidenceEn: ['WeatherApp — Non-Blocking Live HTTP Fetches'],
          evidenceAr: ['تطبيق WeatherApp — جلب بيانات الطقس دون تجميد الواجهة']
        },
        {
          id: 'rest',
          name: 'REST APIs & JSON Parsing',
          summaryEn: 'Querying external HTTP endpoints, handling responses, and mapping JSON fields into typed structs.',
          summaryAr: 'استهلاك واجهات REST وتحويل حقول JSON إلى هياكل بيانات منظمة.',
          evidenceEn: ['WeatherApp — OpenWeatherMap Client'],
          evidenceAr: ['تطبيق WeatherApp — عميل OpenWeatherMap']
        },
        {
          id: 'sockets',
          name: 'Network & Socket Programming',
          summaryEn: 'Protocol fundamentals and socket-level client/server programming in C.',
          summaryAr: 'أساسيات الشبكات وبرمجة المقابس بلغة C.',
          evidenceEn: ['JCE — Network Applications in C'],
          evidenceAr: ['كلية JCE — مساق تطبيقات الشبكات بلغة C']
        },
        {
          id: 'memory',
          name: 'Memory Management & Pointers',
          summaryEn: 'Manual pointer discipline, value/reference semantics, and safe resource lifetimes in C and C++.',
          summaryAr: 'التعامل الدقيق مع المؤشرات وإدارة دورة حياة الذاكرة في C و C++.',
          evidenceEn: ['JMC — C Programming & C++ OOP', 'Digger — Const-Correct Board References'],
          evidenceAr: ['كلية JMC — مساق برمجة C و C++', 'لعبة Digger — تمرير المراجع الثابتة للوحة']
        },
        {
          id: 'soc',
          name: 'Separation of Concerns',
          summaryEn: 'Dividing UI rendering, business state, parsing, and entity rules into isolated testable modules.',
          summaryAr: 'فصل العرض الرسومي عن منطق الحالة وتحليل الملفات وقواعد الكائنات.',
          evidenceEn: ['WeatherApp — UI vs Worker Fetch State', 'Digger — Controller / Board / Entities Split'],
          evidenceAr: ['تطبيق WeatherApp — فصل واجهة ImGui عن منطق الشبكة', 'لعبة Digger — فصل المحرك عن اللوحة والكائنات']
        }
      ]
    },
    {
      id: 'tools',
      titleEn: 'Tools & Build',
      titleAr: 'الأدوات وبيئات البناء',
      items: [
        {
          id: 'git',
          name: 'Git',
          summaryEn: 'Version control workflows, clean commit history, and iterative feature branching.',
          summaryAr: 'إدارة الإصدارات وسجل التعديلات وتنظيم الفروع البرمجية.',
          evidenceEn: ['WeatherApp & Digger Repositories'],
          evidenceAr: ['مستودعات مشروعي WeatherApp و Digger']
        },
        {
          id: 'github',
          name: 'GitHub',
          summaryEn: 'Hosting public coursework repositories and source documentation.',
          summaryAr: 'استضافة المشاريع البرمجية ومشاركة الشيفرة المصدرية.',
          evidenceEn: ['github.com/AbedAlrahmanBadriah'],
          evidenceAr: ['الحساب الرسمي: github.com/AbedAlrahmanBadriah']
        },
        {
          id: 'cmake',
          name: 'CMake',
          summaryEn: 'Cross-platform C/C++ project configuration, target definition, and dependency wiring.',
          summaryAr: 'إعداد مشاريع C و C++ وربط المكتبات وبناء الأهداف التنفيذية.',
          evidenceEn: ['Digger (oop1_ex02) — CMake Build Setup', 'WeatherApp — Build Configuration'],
          evidenceAr: ['لعبة Digger — إعداد البناء بـ CMake', 'تطبيق WeatherApp — تهيئة المشروع']
        },
        {
          id: 'vs',
          name: 'Visual Studio',
          summaryEn: 'Windows C++ IDE, DirectX 9 / Win32 linking, and step-through native debugging.',
          summaryAr: 'بيئة تطوير C++ على ويندوز وربط مكتبات DirectX 9 و Win32 والتنقيح.',
          evidenceEn: ['WeatherApp — Win32 & DirectX 9 Build'],
          evidenceAr: ['تطبيق WeatherApp — التطوير والبناء على ويندوز']
        },
        {
          id: 'clion',
          name: 'CLion',
          summaryEn: 'CMake-native C/C++ development environment for OOP labs and refactoring.',
          summaryAr: 'بيئة تطوير C/C++ معتمدة على CMake لتنفيذ مشاريع OOP.',
          evidenceEn: ['Digger (oop1_ex02) — C++ OOP Workflow'],
          evidenceAr: ['لعبة Digger — بيئة التطوير وإعادة الهيكلة']
        },
        {
          id: 'linux',
          name: 'Linux / UNIX',
          summaryEn: 'Shell tooling, compilation pipelines, and UNIX systems programming.',
          summaryAr: 'بيئة سطر الأوامر وأدوات الترجمة وبرمجة الأنظمة على UNIX/Linux.',
          evidenceEn: ['JCE — Network Applications in C & Systems Coursework'],
          evidenceAr: ['كلية JCE — مساقات تطبيقات الشبكات والأنظمة']
        },
        {
          id: 'debug',
          name: 'Debugging',
          summaryEn: 'Breakpoints, state inspection, memory/bounds verification, and race-condition checks.',
          summaryAr: 'تتبع الأخطاء، فحص حدود المصفوفات، والتحقق من تزامن الخيوط.',
          evidenceEn: ['WeatherApp — Thread State Checks', 'Digger — Board.txt Validation & Reset Logic'],
          evidenceAr: ['تطبيق WeatherApp — فحص تزامن الخيوط', 'لعبة Digger — التحقق من صحة المراحل وإعادة التهيئة']
        }
      ]
    }
  ];

  var COURSES = {
    jmc: [
      { labelEn: 'Object-Oriented Programming in C++', labelAr: 'البرمجة كائنية التوجه بلغة C++', tracks: ['systems', 'oop'] },
      { labelEn: 'C Programming', labelAr: 'برمجة لغة C', tracks: ['systems'] },
      { labelEn: 'Computer Architecture', labelAr: 'معمارية الحاسوب', tracks: ['systems'] },
      { labelEn: 'Linear Algebra 1 & 2', labelAr: 'الجبر الخطي 1 و 2', tracks: ['math'] },
      { labelEn: 'Calculus 1', labelAr: 'التفاضل والتكامل 1', tracks: ['math'] },
      { labelEn: 'Discrete Mathematics', labelAr: 'الرياضيات المتقطعة', tracks: ['math'] }
    ],
    jce: [
      { labelEn: 'Data Structures', labelAr: 'هياكل البيانات', tracks: ['oop', 'systems'] },
      { labelEn: 'OOP & Advanced OOP in Java', labelAr: 'البرمجة كائنية التوجه المتقدمة بلغة Java', tracks: ['oop'] },
      { labelEn: 'Network Applications in C', labelAr: 'تطبيقات الشبكات بلغة C', tracks: ['systems', 'webnet'] },
      { labelEn: 'Internet Programming (HTML, CSS, JS)', labelAr: 'برمجة الإنترنت (HTML, CSS, JS)', tracks: ['webnet'] },
      { labelEn: 'Computer Architecture', labelAr: 'معمارية الحاسوب', tracks: ['systems'] },
      { labelEn: 'Mathematical Logic', labelAr: 'المنطق الرياضي', tracks: ['math'] },
      { labelEn: 'Discrete Mathematics 1 & 2', labelAr: 'الرياضيات المتقطعة 1 و 2', tracks: ['math'] },
      { labelEn: 'Calculus 1 & 2', labelAr: 'التفاضل والتكامل 1 و 2', tracks: ['math'] }
    ]
  };

  var WEATHER_FIXTURES = {
    jerusalem: {
      city: 'Jerusalem',
      country: 'IL',
      temp: 18.4,
      feelsLike: 17.8,
      humidity: 48,
      wind: 3.6,
      conditionEn: 'Clear Sky · Daylight',
      conditionAr: 'سماء صافية · نهار معتدل',
      weatherMain: 'Clear'
    },
    haifa: {
      city: 'Haifa',
      country: 'IL',
      temp: 21.2,
      feelsLike: 21.0,
      humidity: 64,
      wind: 4.9,
      conditionEn: 'Coastal Breeze · Scattered Clouds',
      conditionAr: 'نسيم بحري · غيوم متفرقة',
      weatherMain: 'Clouds'
    },
    'tel aviv': {
      city: 'Tel Aviv',
      country: 'IL',
      temp: 23.0,
      feelsLike: 22.9,
      humidity: 61,
      wind: 5.2,
      conditionEn: 'Sunny · Light Sea Wind',
      conditionAr: 'مشمس · رياح بحرية خفيفة',
      weatherMain: 'Clear'
    },
    london: {
      city: 'London',
      country: 'GB',
      temp: 11.6,
      feelsLike: 10.2,
      humidity: 78,
      wind: 6.1,
      conditionEn: 'Overcast · Light Mist',
      conditionAr: 'غائم · ضباب خفيف',
      weatherMain: 'Clouds'
    },
    tokyo: {
      city: 'Tokyo',
      country: 'JP',
      temp: 15.8,
      feelsLike: 15.1,
      humidity: 55,
      wind: 2.9,
      conditionEn: 'Crisp Evening · Clear',
      conditionAr: 'مساء لطيف · سماء صافية',
      weatherMain: 'Clear'
    }
  };

  var DIGGER_LEVELS = [
    {
      name: 'Level 01 · Corridor',
      stones: 2,
      rows: [
        '###########',
        '#D..@..*..#',
        '#.##.#.##.#',
        '#*..@.*..G#',
        '#.#.###.#.#',
        '#....*....#',
        '###########'
      ]
    },
    {
      name: 'Level 02 · Diamond Vault',
      stones: 3,
      rows: [
        '###########',
        '#D.#.*.#*G#',
        '#..@...@..#',
        '#.##.#.##.#',
        '#*...@...*#',
        '#...*.*...#',
        '###########'
      ]
    }
  ];

  global.PORTFOLIO_DATA = {
    i18n: I18N,
    skillGroups: SKILL_GROUPS,
    courses: COURSES,
    weatherFixtures: WEATHER_FIXTURES,
    diggerLevels: DIGGER_LEVELS
  };
})(window);
