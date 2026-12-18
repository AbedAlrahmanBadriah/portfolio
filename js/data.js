/* ==========================================================================
   window.PORTFOLIO_DATA — v7 Swipeable Carousel Edition
   Exact v6 design · Clean MSA · Honest Student Copy · 4 Projects
   ========================================================================== */
(function (root) {
  'use strict';

  root.PORTFOLIO_DATA = {
    meta: {
      email: 'abedbadriah2002@gmail.com',
      phoneDisplay: '053-3056745',
      phoneHref: 'tel:0533056745',
      githubUrl: 'https://github.com/AbedAlrahmanBadriah',
      githubDisplay: 'github.com/AbedAlrahmanBadriah'
    },

    languages: [
      { code: 'en', label: 'English', dir: 'ltr' },
      { code: 'ar', label: 'العربية', dir: 'rtl' },
      { code: 'he', label: 'עברית', dir: 'rtl' }
    ],

    projects: [
      {
        id: 'hekayet-hajar',
        num: '01',
        featured: true,
        posterTheme: 'theme-hackathon',
        yearTag: '2026 · ITIQ HACKATHON',
        badge: { en: 'Winner · Team', ar: 'فريق فائز', he: 'צוות זוכה' },
        title: {
          en: 'Hekayet Hajar w Zawiya',
          ar: 'حكاية حجر وزاوية',
          he: 'סיפור של אבן ופינה'
        },
        subtitle: 'JERUSALEM INNOVATES 2026 · TOURISM TRACK',
        description: {
          en: 'Bilingual, offline-first PWA built with a winning team at Jerusalem Innovates 2026 (ITIQ). QR plaques on Old City doors open each shop and landmark story in Arabic and English with audio; a Leaflet map and trail planner route visitors past local artisans, a Gemini-powered guide answers from verified place facts, and a story passport awards points for discoveries.',
          ar: 'تطبيق ويب تقدّمي ثنائي اللغة يعمل دون اتصال، طوّرناه ضمن فريق فائز في هاكاثون Jerusalem Innovates 2026 (تنظيم ITIQ). رموز QR على أبواب البلدة القديمة تفتح قصة كل متجر ومعلم بالعربية والإنجليزية مع سرد صوتي، وخريطة Leaflet ومخطّط مسارات يمرّ بالحرفيين المحليين، ودليل ذكي مدعوم بـGemini يجيب من معلومات موثّقة، وجواز قصص يمنح نقاطاً عند الاكتشاف.',
          he: 'אפליקציית PWA דו־לשונית שעובדת גם בלי חיבור, שפיתחנו בצוות זוכה בהאקתון Jerusalem Innovates 2026 (של ITIQ). קודי QR על דלתות העיר העתיקה פותחים את סיפורו של כל חנות ואתר בערבית ובאנגלית עם קריינות, מפת Leaflet ומתכנן מסלולים שעובר אצל בעלי מלאכה מקומיים, מדריך מבוסס Gemini שעונה ממידע מאומת, ודרכון סיפורים שמעניק נקודות על גילויים.'
        },
        stack: ['React', 'Vite', 'Leaflet', 'Gemini API', 'PWA', 'QR'],
        linkUrl: 'https://github.com/Mohammad-Othman-del/HACKATHON_2026',
        linkLabel: { en: 'Source on GitHub', ar: 'الشيفرة على GitHub', he: 'קוד ב-GitHub' },
        demo: 'hekayet'
      },
      {
        id: 'digger',
        num: '02',
        featured: false,
        posterTheme: 'theme-cpp-b',
        yearTag: 'C++ · SFML · OOP',
        badge: null,
        title: { en: 'Digger', ar: 'Digger', he: 'Digger' },
        subtitle: 'COLLABORATIVE C++ / OOP GAME PROJECT',
        description: {
          en: 'Collaborative C++ and SFML game project practicing object-oriented design, clean separation between Controller, Board, Digger, and Guard classes, and level parsing from Board.txt. Collect the gems while the guard hunts you down with greedy Manhattan-distance chasing.',
          ar: 'مشروع لعبة جماعي بلغة ‏C++‏ ومكتبة SFML لتطبيق مبادئ البرمجة كائنية التوجّه (OOP)، مع فصل المسؤوليات بين فئات Controller وBoard وDigger وGuard وقراءة المراحل من Board.txt. اجمع الجواهر بينما يطاردك الحارس بخوارزمية جشعة تعتمد مسافة مانهاتن.',
          he: 'פרויקט משחק משותף ב־C++‏ ו-SFML לתרגול תכנות מונחה עצמים (OOP), עם הפרדה בין המחלקות Controller, Board, Digger ו-Guard וטעינת שלבים מ-Board.txt. אספו את האבנים בזמן שהשומר רודף אחריכם במרדף חמדני לפי מרחק מנהטן.'
        },
        stack: ['C++', 'SFML', 'OOP', 'CMake', 'Team Repo'],
        linkUrl: null,
        linkLabel: { en: 'Source on GitHub', ar: 'الشيفرة على GitHub', he: 'קוד ב-GitHub' },
        demo: 'digger'
      },
      {
        id: 'guess-the-number',
        num: '03',
        featured: false,
        posterTheme: 'theme-cpp-a',
        yearTag: 'C · TCP SERVER · select()',
        badge: null,
        title: { en: 'Guess the Number Server', ar: 'خادم «خمّن الرقم»', he: 'שרת ניחוש המספר' },
        subtitle: 'MULTIPLAYER NETWORKING IN C',
        description: {
          en: 'Multiplayer number-guessing game server written in C with TCP sockets and select() — no threads. The server assigns each connected player an ID, broadcasts every guess to all players, replies whether it was too low or too high, announces the winner, then resets with a new number. Per-player message queues and SIGINT cleanup keep disconnects tidy.',
          ar: 'خادم لعبة تخمين أرقام متعدّد اللاعبين مكتوب بلغة C باستخدام مقابس TCP ودالة select() دون خيوط. يمنح الخادم كل لاعب متصل رقماً تعريفياً، ويبثّ كل تخمين إلى جميع اللاعبين، ويردّ بما إذا كان التخمين أقل أو أعلى من الرقم الصحيح، ويعلن الفائز ثم يعيد اللعبة برقم جديد. قوائم رسائل خاصة بكل لاعب وتنظيف عند إشارة SIGINT يجعلان قطع الاتصال مرتّباً.',
          he: 'שרת משחק ניחוש מספרים מרובה משתתפים ב-C עם שקעי TCP ו-select()‎ — בלי חוטים. השרת מקצה לכל שחקן מחובר מזהה, משדר כל ניחוש לכל השחקנים, משיב אם הניחוש נמוך או גבוה מדי, מכריז על המנצח ומאתחל עם מספר חדש. תורי הודעות לכל שחקן וניקוי ב-SIGINT שומרים על ניתוקים מסודרים.'
        },
        stack: ['C', 'TCP Sockets', 'select()', 'POSIX'],
        linkUrl: 'https://github.com/AbedAlrahmanBadriah/guessTheNumber',
        linkLabel: { en: 'Source on GitHub', ar: 'الشيفرة على GitHub', he: 'קוד ב-GitHub' },
        demo: 'guess'
      },
      {
        id: 'markov-chain',
        num: '04',
        featured: false,
        posterTheme: 'theme-cpp-b',
        yearTag: 'C · MARKOV CHAIN',
        badge: null,
        title: { en: 'Markov Chain Tweet Generator', ar: 'مولّد تغريدات بسلسلة ماركوف', he: 'מחולל ציוצים בשרשרת מרקוב' },
        subtitle: 'TEXT GENERATION IN C',
        description: {
          en: 'Tweet generator in C built on a Markov chain: words from a corpus file become nodes in a linked-list database, each holding a frequency list of the words that followed it. Generation picks a random starting word and then chooses each next word weighted by frequency, producing sentences of up to 20 words in the style of the source text.',
          ar: 'مولّد تغريدات بلغة C يعتمد سلسلة ماركوف: تتحوّل كلمات ملف نصي إلى عقد في قاعدة بيانات مبنية على قائمة مرتبطة، وتحمل كل عقدة قائمة بتكرار الكلمات التي تلتها. يبدأ التوليد من كلمة عشوائية ثم يختار كل كلمة تالية باحتمال يتناسب مع تكرارها، فينتج جملاً حتى 20 كلمة بأسلوب النص الأصلي.',
          he: 'מחולל ציוצים ב-C המבוסס על שרשרת מרקוב: מילים מקובץ טקסט הופכות לצמתים במסד נתונים של רשימה מקושרת, וכל צומת מחזיק רשימת שכיחויות של המילים שבאו אחריו. היצירה מתחילה ממילה אקראית ובוחרת כל מילה הבאה בהסתברות לפי שכיחותה, ומפיקה משפטים של עד 20 מילים בסגנון טקסט המקור.'
        },
        stack: ['C', 'Linked Lists', 'Markov Chain', 'File I/O'],
        linkUrl: 'https://github.com/AbedAlrahmanBadriah/markov-chain',
        linkLabel: { en: 'Source on GitHub', ar: 'الشيفرة على GitHub', he: 'קוד ב-GitHub' },
        demo: 'markov'
      },
      {
        id: 'http-server',
        num: '05',
        featured: false,
        posterTheme: 'theme-cpp-a',
        yearTag: 'C · HTTP · THREAD POOL',
        badge: null,
        title: { en: 'HTTP Server with Thread Pool', ar: 'خادم HTTP مع تجمّع خيوط', he: 'שרת HTTP עם מאגר חוטים' },
        subtitle: 'MULTITHREADED WEB SERVER IN C',
        description: {
          en: 'Multithreaded HTTP server in C: a thread pool with a bounded work queue handles client requests concurrently. It serves static files with MIME types by extension, streams file content, generates HTML directory listings, redirects directories missing a trailing slash (302), and answers with proper status codes — 400, 403, 404, 500, and 501 for unsupported methods.',
          ar: 'خادم HTTP متعدّد الخيوط بلغة C: تجمّع خيوط مع قائمة عمل محدودة الحجم يعالج طلبات العملاء بالتزامن. يقدّم الملفات الثابتة مع نوع MIME بحسب الامتداد، ويبثّ محتوى الملفات، ويولّد قوائم HTML لمحتويات المجلدات، ويعيد توجيه المجلدات التي ينقصها الشرطة المائلة الأخيرة (302)، ويردّ برموز حالة صحيحة — 400 و403 و404 و500 و501 للطرق غير المدعومة.',
          he: 'שרת HTTP מרובה חוטים ב-C: מאגר חוטים עם תור עבודה מוגבל מטפל בבקשות לקוחות במקביל. מגיש קבצים סטטיים עם סוג MIME לפי סיומת, מזרים תוכן קבצים, מייצר רשימות HTML של תוכן תיקיות, מפנה תיקיות בלי לוכסן סוגר (302), ומשיב בקודי סטטוס נכונים — 400, 403, 404, 500 ו-501 לשיטות לא נתמכות.'
        },
        stack: ['C', 'pthreads', 'Thread Pool', 'TCP Sockets', 'HTTP/1.0'],
        linkUrl: 'https://github.com/AbedAlrahmanBadriah/http_server',
        linkLabel: { en: 'Source on GitHub', ar: 'الشيفرة على GitHub', he: 'קוד ב-GitHub' },
        demo: 'http'
      }
    ],

    skillBoxes: [
      {
        idx: '01',
        title: { en: 'Systems & C++', ar: 'الأنظمة ولغة \u2066C++\u2069', he: 'מערכות ו-\u2066C++\u2069' },
        items: ['C++', 'C', 'OOP', 'STL', 'SFML', 'Win32', 'Sockets', 'Data Structures']
      },
      {
        idx: '02',
        title: { en: 'Web & AI Stack', ar: 'تطوير الويب والذكاء الاصطناعي', he: 'פיתוח ווב ו-AI' },
        items: ['React', 'Vite', 'JavaScript', 'HTML5', 'CSS3', 'Leaflet', 'Gemini API', 'PWA']
      },
      {
        idx: '03',
        title: { en: 'Tools & Workflow', ar: 'الأدوات وسير العمل', he: 'כלים וסביבת עבודה' },
        items: ['Git', 'GitHub', 'CMake', 'Visual Studio', 'CLion', 'Linux / UNIX', 'Java', 'Debugging']
      }
    ],

    courses: {
      jmc: [
        { en: 'OOP in C++', ar: 'OOP بلغة \u2066C++\u2069', he: 'OOP ב-\u2066C++\u2069', tracks: ['systems', 'oop'] },
        { en: 'C Programming', ar: 'البرمجة بلغة C', he: 'תכנות ב-C', tracks: ['systems'] },
        { en: 'Computer Architecture', ar: 'معمارية الحاسوب', he: 'ארכיטקטורת מחשב', tracks: ['systems'] },
        { en: 'Linear Algebra 1 & 2', ar: 'الجبر الخطي 1 و2', he: 'אלגברה לינארית 1 ו-2', tracks: ['math'] },
        { en: 'Calculus 1', ar: 'التفاضل والتكامل 1', he: 'חדו״א 1', tracks: ['math'] },
        { en: 'Discrete Math', ar: 'الرياضيات المتقطّعة', he: 'מתמטיקה בדידה', tracks: ['math'] }
      ],
      jce: [
        { en: 'Data Structures', ar: 'هياكل البيانات', he: 'מבני נתונים', tracks: ['oop', 'systems'] },
        { en: 'OOP & Advanced OOP (Java)', ar: 'OOP وOOP متقدّم (Java)', he: 'OOP ו-OOP מתקדם (Java)', tracks: ['oop'] },
        { en: 'Network Applications in C', ar: 'تطبيقات الشبكات بلغة C', he: 'יישומי רשת ב-C', tracks: ['systems', 'webnet'] },
        { en: 'Internet Programming', ar: 'برمجة الإنترنت', he: 'תכנות אינטרנט', tracks: ['webnet'] },
        { en: 'Computer Architecture', ar: 'معمارية الحاسوب', he: 'ארכיטקטורת מחשב', tracks: ['systems'] },
        { en: 'Mathematical Logic', ar: 'المنطق الرياضي', he: 'לוגיקה מתמטית', tracks: ['math'] },
        { en: 'Discrete Math 1 & 2', ar: 'الرياضيات المتقطّعة 1 و2', he: 'מתמטיקה בדידה 1 ו-2', tracks: ['math'] },
        { en: 'Calculus 1 & 2', ar: 'التفاضل والتكامل 1 و2', he: 'חדו״א 1 ו-2', tracks: ['math'] }
      ]
    },

    i18n: {
      en: {
        skipLink: 'Skip to content',
        brand: 'Abed Badriah',
        navProjects: 'Projects', navSkills: 'Stack', navJourney: 'Journey', navContact: 'Contact',
        statusPill: 'Jerusalem · CS Student',
        heroL1: 'From C servers',
        heroL2: 'to',
        heroAccent: 'web apps.',
        heroSub: 'I am Abed Alrahman Badriah, a Computer Science student in Jerusalem. I build network servers and simulations in C/C++, and web apps with React — most recently a winning hackathon PWA for Jerusalem’s Old City.',
        ctaWork: 'View Projects',
        ctaContact: 'Get in Touch',
        hl1T: 'Jerusalem Innovates 2026', hl1S: 'Winning team · Tourism track',
        hl2T: 'C++ & Full-Stack', hl2S: 'From C servers to React apps',
        hl3T: 'EN / AR / HE', hl3S: 'CS student · Expected 2028',
        secWorkTitle: 'Selected Projects',
        secWorkSub: 'Swipe, drag, or use the arrows to explore each project — and try a small live demo of how it works.',
        tabOverview: 'Overview',
        tabDemo: 'Live Demo',
        demoHekayetHint: 'Discover a place to earn its passport stamp (+10 points), just like in the app.',
        demoPoints: 'points',
        demoStamps: 'stamps',
        demoDiggerHint: 'Collect every gem. The guard moves after you — greedy Manhattan chase, as in the game.',
        demoScore: 'Score', demoLives: 'Lives', demoGems: 'Gems', demoReset: 'Reset',
        demoDiggerWin: 'Level cleared!', demoDiggerCaught: 'Caught by the guard!',
        demoGuessHint: 'You are Player 1 on the server. Two simulated players guess between your turns — first to hit the number (1–100) wins.',
        demoGuessBtn: 'Guess', demoGuessPh: '1–100', demoNewGame: 'New game',
        demoMarkovHint: 'Generates a sentence from a small corpus, choosing each next word by frequency — up to 20 words.',
        demoGenerate: 'Generate tweet',
        demoHttpHint: 'Send requests to the server — a pool of 4 threads handles them concurrently, extra requests wait in the queue.',
        demoThread: 'Thread', demoQueue: 'In queue',
        prevSlide: 'Previous project',
        nextSlide: 'Next project',
        secStackTitle: 'Technologies & Tools',
        secStackSub: 'Languages and tools I am actively learning and using in projects and coursework.',
        secJourneyTitle: 'Journey & Education',
        secJourneySub: 'My academic path and key milestones so far.',
        trackAll: 'All', trackSystems: 'Systems', trackOop: 'OOP', trackWebnet: 'Web & Net', trackMath: 'Math',
        tlWinTitle: 'Jerusalem Innovates 2026 — Winning Team',
        tlWinSub: 'Built Hekayet Hajar w Zawiya with a team (ITIQ, Tourism track): a React/Vite PWA with QR place stories, Leaflet maps, and a Gemini guide.',
        tlJmcTitle: 'Hadassah Academic College (JMC)',
        tlJmcSub: 'B.Sc. Computer Science · 2nd Year · Expected 2028',
        tlJceTitle: 'Azrieli College of Engineering (JCE)',
        tlJceSub: '3 years of CS & Software Engineering coursework completed',
        ctaBandTitle: 'Always open to learn and collaborate.',
        ctaBandSub: 'Looking for CS internships, junior opportunities, or team projects where I can contribute and keep growing.',
        labelEmail: 'Email', labelPhone: 'Phone', labelGithub: 'GitHub',
        copy: 'Copy', copied: 'Copied',
        formName: 'Name', formEmail: 'Email', formMsg: 'Message',
        formSend: 'Open Email App', formCopy: 'Copy Draft',
        errTitle: 'Please check:', errName: 'Enter your name.', errEmail: 'Enter a valid email.', errMsg: 'Write a short message.',
        statusSent: 'Opening your email app…', statusCopied: 'Draft copied to clipboard.',
        palettePh: 'Jump to section, switch language, or theme…',
        footerLeft: 'Abed Alrahman Badriah · Jerusalem',
        backTop: 'Top ↑'
      },
      ar: {
        skipLink: 'انتقل إلى المحتوى',
        brand: 'عبد الرحمن بدرية',
        navProjects: 'المشاريع', navSkills: 'التقنيات', navJourney: 'المسار', navContact: 'التواصل',
        statusPill: 'القدس · طالب علوم حاسوب',
        heroL1: 'من خوادم C',
        heroL2: 'إلى',
        heroAccent: 'تطبيقات الويب.',
        heroSub: 'أنا عبد الرحمن بدرية، طالب علوم حاسوب في القدس. أبني خوادم شبكات ومحاكاة بلغة C و\u2066C++\u2069، وتطبيقات ويب بـReact — وآخرها تطبيق فائز في هاكاثون لبلدة القدس القديمة.',
        ctaWork: 'تصفّح المشاريع',
        ctaContact: 'تواصل معي',
        hl1T: 'Jerusalem Innovates 2026', hl1S: 'فريق فائز · مسار السياحة',
        hl2T: '\u2066C++\u2069 وFull-Stack', hl2S: 'من خوادم C إلى تطبيقات React',
        hl3T: 'العربية · الإنجليزية · العبرية', hl3S: 'تخرّج متوقع 2028 · القدس',
        secWorkTitle: 'مشاريع مختارة',
        secWorkSub: 'اسحب أو استخدم الأسهم للتنقّل بين المشاريع — وجرّب عرضاً حياً صغيراً لطريقة عمل كل مشروع.',
        tabOverview: 'نظرة عامة',
        tabDemo: 'عرض حي',
        demoHekayetHint: 'اكتشف مكاناً لتحصل على ختمه في الجواز (+10 نقاط)، تماماً كما في التطبيق.',
        demoPoints: 'نقطة',
        demoStamps: 'أختام',
        demoDiggerHint: 'اجمع كل الجواهر. الحارس يتحرّك بعدك — مطاردة جشعة بمسافة مانهاتن كما في اللعبة.',
        demoScore: 'النقاط', demoLives: 'المحاولات', demoGems: 'الجواهر', demoReset: 'إعادة',
        demoDiggerWin: 'أنهيت المرحلة!', demoDiggerCaught: 'أمسك بك الحارس!',
        demoGuessHint: 'أنت اللاعب 1 على الخادم. لاعبان محاكيان يخمّنان بين أدوارك — أول من يصيب الرقم (1–100) يفوز.',
        demoGuessBtn: 'خمّن', demoGuessPh: '1–100', demoNewGame: 'لعبة جديدة',
        demoMarkovHint: 'يولّد جملة من نص صغير، مختاراً كل كلمة تالية بحسب تكرارها — حتى 20 كلمة.',
        demoGenerate: 'ولّد تغريدة',
        demoHttpHint: 'أرسل طلبات إلى الخادم — تجمّع من 4 خيوط يعالجها بالتزامن، والطلبات الزائدة تنتظر في القائمة.',
        demoThread: 'خيط', demoQueue: 'في الانتظار',
        prevSlide: 'المشروع السابق',
        nextSlide: 'المشروع التالي',
        secStackTitle: 'التقنيات والأدوات',
        secStackSub: 'اللغات والأدوات التي أتعلّمها وأستخدمها فعلياً في المشاريع والمساقات.',
        secJourneyTitle: 'المسار والتعليم',
        secJourneySub: 'خلفيتي الأكاديمية وأبرز المحطات العملية حتى الآن.',
        trackAll: 'الكل', trackSystems: 'أنظمة', trackOop: 'OOP', trackWebnet: 'ويب وشبكات', trackMath: 'رياضيات',
        tlWinTitle: 'Jerusalem Innovates 2026 — فريق فائز',
        tlWinSub: 'عملت ضمن فريق على تطوير مشروع حكاية حجر وزاوية (تنظيم ITIQ): تطبيق React/Vite تقدّمي بقصص أماكن عبر QR وخرائط Leaflet ودليل Gemini.',
        tlJmcTitle: 'كلية هداسا الأكاديمية (JMC)',
        tlJmcSub: 'بكالوريوس علوم الحاسوب · السنة الثانية · التخرّج المتوقع 2028',
        tlJceTitle: 'كلية عزرائيلي للهندسة (JCE)',
        tlJceSub: 'ثلاث سنوات مكتملة من مساقات علوم الحاسوب وهندسة البرمجيات',
        ctaBandTitle: 'منفتح على التعلّم والتعاون.',
        ctaBandSub: 'أبحث عن فرص تدريب عملي أو وظائف للمبتدئين أو مشاريع جماعية أستطيع المساهمة فيها والتطوّر من خلالها.',
        labelEmail: 'البريد الإلكتروني', labelPhone: 'الهاتف', labelGithub: 'GitHub',
        copy: 'نسخ', copied: 'تم النسخ',
        formName: 'الاسم', formEmail: 'البريد الإلكتروني', formMsg: 'الرسالة',
        formSend: 'فتح تطبيق البريد', formCopy: 'نسخ المسودة',
        errTitle: 'يُرجى التحقق من الحقول التالية:', errName: 'يُرجى إدخال الاسم.', errEmail: 'يُرجى إدخال بريد إلكتروني صحيح.', errMsg: 'يُرجى كتابة رسالة قصيرة.',
        statusSent: 'جارٍ فتح تطبيق البريد…', statusCopied: 'تم نسخ المسودة إلى الحافظة.',
        palettePh: 'انتقل إلى قسم، أو بدّل اللغة أو المظهر…',
        footerLeft: 'عبد الرحمن بدرية · القدس',
        backTop: 'إلى الأعلى ↑'
      },
      he: {
        skipLink: 'דלג לתוכן',
        brand: 'עבד אלרחמן בדריה',
        navProjects: 'פרויקטים', navSkills: 'טכנולוגיות', navJourney: 'מסלול', navContact: 'צור קשר',
        statusPill: 'ירושלים · סטודנט למדעי המחשב',
        heroL1: 'משרתי C',
        heroL2: 'ועד',
        heroAccent: 'אפליקציות ווב.',
        heroSub: 'אני עבד אלרחמן בדריה, סטודנט למדעי המחשב בירושלים. בונה שרתי רשת וסימולציות ב־C/C++‏ ואפליקציות ווב ב-React — האחרונה שבהן אפליקציה זוכת האקתון לעיר העתיקה בירושלים.',
        ctaWork: 'לפרויקטים',
        ctaContact: 'צור קשר',
        hl1T: 'Jerusalem Innovates 2026', hl1S: 'צוות זוכה · מסלול תיירות',
        hl2T: '\u2066C++\u2069 ו-Full-Stack', hl2S: 'משרתי C ועד אפליקציות React',
        hl3T: 'ערבית · אנגלית · עברית', hl3S: 'סיום משוער 2028 · ירושלים',
        secWorkTitle: 'פרויקטים נבחרים',
        secWorkSub: 'החליקו, גררו או השתמשו בחצים כדי לדפדף בין הפרויקטים — ונסו הדגמה חיה קטנה של כל פרויקט.',
        tabOverview: 'סקירה',
        tabDemo: 'הדגמה חיה',
        demoHekayetHint: 'גלו מקום כדי לקבל את חותמת הדרכון שלו (+10 נקודות), בדיוק כמו באפליקציה.',
        demoPoints: 'נקודות',
        demoStamps: 'חותמות',
        demoDiggerHint: 'אספו את כל האבנים. השומר זז אחריכם — מרדף חמדני במרחק מנהטן, כמו במשחק.',
        demoScore: 'ניקוד', demoLives: 'חיים', demoGems: 'אבנים', demoReset: 'איפוס',
        demoDiggerWin: 'השלב הושלם!', demoDiggerCaught: 'השומר תפס אתכם!',
        demoGuessHint: 'אתם שחקן 1 בשרת. שני שחקנים מדומים מנחשים בין התורות שלכם — הראשון שפוגע במספר (1–100) מנצח.',
        demoGuessBtn: 'נחשו', demoGuessPh: '1–100', demoNewGame: 'משחק חדש',
        demoMarkovHint: 'מייצר משפט מטקסט קטן, בבחירת כל מילה הבאה לפי שכיחותה — עד 20 מילים.',
        demoGenerate: 'יצירת ציוץ',
        demoHttpHint: 'שלחו בקשות לשרת — מאגר של 4 חוטים מטפל בהן במקביל, ובקשות נוספות ממתינות בתור.',
        demoThread: 'חוט', demoQueue: 'בתור',
        prevSlide: 'הפרויקט הקודם',
        nextSlide: 'הפרויקט הבא',
        secStackTitle: 'כלים וטכנולוגיות',
        secStackSub: 'השפות והכלים שאני לומד ומשתמש בהם בפועל בפרויקטים ובקורסים.',
        secJourneyTitle: 'מסלול והשכלה',
        secJourneySub: 'הרקע האקדמי ואבני הדרך המרכזיות עד כה.',
        trackAll: 'הכל', trackSystems: 'מערכות', trackOop: 'OOP', trackWebnet: 'ווב ורשתות', trackMath: 'מתמטיקה',
        tlWinTitle: 'Jerusalem Innovates 2026 — צוות זוכה',
        tlWinSub: 'פיתחנו בצוות את סיפור של אבן ופינה (ITIQ): אפליקציית React/Vite עם סיפורי מקומות ב-QR, מפות Leaflet ומדריך Gemini.',
        tlJmcTitle: 'המכללה האקדמית הדסה (JMC)',
        tlJmcSub: 'תואר ראשון במדעי המחשב · שנה ב׳ · סיום משוער 2028',
        tlJceTitle: 'המכללה האקדמית להנדסה עזריאלי (JCE)',
        tlJceSub: '3 שנים הושלמו בקורסי מדמ״ח והנדסת תוכנה',
        ctaBandTitle: 'פתוח ללמידה ושיתופי פעולה.',
        ctaBandSub: 'מחפש התמחות, משרות התחלתיות או פרויקטים משותפים שבהם אוכל לתרום ולהמשיך להתפתח.',
        labelEmail: 'אימייל', labelPhone: 'טלפון', labelGithub: 'GitHub',
        copy: 'העתקה', copied: 'הועתק',
        formName: 'שם', formEmail: 'אימייל', formMsg: 'הודעה',
        formSend: 'פתיחה במייל', formCopy: 'העתקת טיוטה',
        errTitle: 'בדוק את השדות:', errName: 'נא להזין שם.', errEmail: 'נא להזין אימייל תקין.', errMsg: 'נא לכתוב הודעה קצרה.',
        statusSent: 'פותח את אפליקציית המייל…', statusCopied: 'הטיוטה הועתקה.',
        palettePh: 'קפיצה למדור, החלפת שפה או ערכת נושא…',
        footerLeft: 'עבד אלרחמן בדריה · ירושלים',
        backTop: 'למעלה ↑'
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
