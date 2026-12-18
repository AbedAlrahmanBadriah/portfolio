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
          en: 'Mobile-first heritage tourism web app built with a winning team at Jerusalem Innovates 2026 (ITIQ). Connects Old City landmarks with local artisans through interactive stories, audio narration, multimodal AI recognition, and a digital stamp passport.',
          ar: 'تطبيق ويب سياحي مخصّص للهاتف طوّرناه ضمن فريق فائز في هاكاثون Jerusalem Innovates 2026 (تنظيم ITIQ). يربط معالم البلدة القديمة في القدس بالحرفيين وأصحاب المتاجر المحلية عبر قصص تفاعلية، وسرد صوتي، وتعرّف ذكي بالصور، وجواز أختام رقمي.',
          he: 'אפליקציית ווב מובייל-פירסט לתיירות מורשת שפיתחנו בצוות זוכה בהאקתון Jerusalem Innovates 2026 (של ITIQ). מחברת את אתרי העיר העתיקה לבעלי מלאכה מקומיים באמצעות סיפורים אינטראקטיביים, קריינות קולית, זיהוי חזותי ב-AI ודרכון חותמות דיגיטלי.'
        },
        stack: ['Next.js', 'Leaflet', 'Supabase', 'Gemini API', 'gemini-2.5-flash'],
        linkUrl: 'https://github.com/Mohammad-Othman-del/HACKATHON_2026',
        linkLabel: { en: 'Source on GitHub', ar: 'الشيفرة على GitHub', he: 'קוד ב-GitHub' },
        codePreview: {
          lang: 'TypeScript · Next.js / Gemini API',
          note: {
            en: 'Simplified illustrative flow of landmark recognition and stamp saving.',
            ar: 'مثال توضيحي مبسّط لتدفّق التعرّف على المعلم وحفظ الختم الرقمي.',
            he: 'דוגמה מפושטת להמחשת זיהוי אתר ושמירת חותמת דיגיטלית.'
          },
          snippet: [
            '// app/api/recognize/route.ts',
            'const result = await gemini.generateContent({',
            '  model: "gemini-2.5-flash",',
            '  contents: [prompt, { inlineData: { data: imgBase64, mimeType } }]',
            '});',
            '',
            'const { data: landmark } = await supabase',
            '  .from("landmarks")',
            '  .select("id, title, story, audio_url, artisan_id")',
            '  .eq("slug", parsed.slug)',
            '  .single();',
            '',
            'return NextResponse.json({ landmark });'
          ].join('\n')
        }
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
          en: 'Collaborative C++ and SFML game project practicing object-oriented design, clean separation between Controller, Board, Digger, and Guard classes, and level parsing from Board.txt.',
          ar: 'مشروع لعبة جماعي بلغة \u2066C++\u2069 ومكتبة SFML لتطبيق مبادئ البرمجة كائنية التوجّه (OOP)، مع فصل المسؤوليات بين فئات Controller وBoard وDigger وGuard وقراءة المراحل من Board.txt.',
          he: 'פרויקט משחק משותף ב-\u2066C++\u2069 ו-SFML לתרגול תכנות מונחה עצמים (OOP), עם הפרדה בין המחלקות Controller, Board, Digger ו-Guard וטעינת שלבים מ-Board.txt.'
        },
        stack: ['C++', 'SFML', 'OOP', 'CMake', 'Team Repo'],
        linkUrl: 'https://github.com/iliya5432/Digger',
        linkLabel: { en: 'Source on GitHub', ar: 'الشيفرة على GitHub', he: 'קוד ב-GitHub' },
        codePreview: {
          lang: 'C++ · OOP / Entity Loop',
          note: {
            en: 'Simplified illustrative snippet showing board collision and guard chase logic.',
            ar: 'مثال توضيحي مبسّط يبيّن منطق التحقق من اللوحة ومطاردة الحارس.',
            he: 'דוגמה מפושטת להמחשת בדיקת לוח ומרדף של שומר.'
          },
          snippet: [
            '// Controller::step() — simplified logic',
            'Pos next = m_digger.nextPosition(input);',
            'if (m_board.isWalkable(next)) {',
            '    m_digger.moveTo(next);',
            '    if (m_board.collectGemAt(next)) {',
            '        m_score += GEM_POINTS;',
            '    }',
            '}',
            '',
            'for (auto& guard : m_guards) {',
            '    guard.chaseToward(m_digger.position(), m_board);',
            '    if (guard.collidesWith(m_digger)) handleLifeLost();',
            '}'
          ].join('\n')
        }
      },
      {
        id: 'guess-the-number',
        num: '03',
        featured: false,
        posterTheme: 'theme-cpp-a',
        yearTag: 'COLLEGE PROJECT',
        badge: null,
        title: { en: 'Guess the Number', ar: 'Guess the Number', he: 'Guess the Number' },
        subtitle: 'COURSEWORK PROJECT',
        description: {
          en: 'College coursework project built while practicing core programming logic, user input handling, and clean program flow.',
          ar: 'مشروع دراسي جامعي أنجزته لتطبيق أساسيات منطق البرمجة، والتعامل مع مدخلات المستخدم، وتنظيم تدفّق البرنامج.',
          he: 'פרויקט לימודים שנועד לתרגל לוגיקה בסיסית בתכנות, קליטת נתונים מהמשתמש וזרימת תוכנית נקייה.'
        },
        stack: ['Coursework', 'Logic', 'Programming'],
        // Note: Swap in the exact repo slug (e.g. /<repo-name>) when available.
        linkUrl: 'https://github.com/AbedAlrahmanBadriah',
        linkLabel: { en: 'GitHub Profile', ar: 'حساب GitHub', he: 'פרופיל GitHub' },
        codePreview: {
          lang: 'C++ · Core Loop (Illustrative)',
          note: {
            en: 'Representative simplified example of the core guess-checking loop.',
            ar: 'مثال تمثيلي مبسّط لحلقة التحقق من التخمين.',
            he: 'דוגמה מייצגת מפושטת ללולאת בדיקת הניחוש.'
          },
          snippet: [
            '// Core guess-checking loop (representative example)',
            'while (attempts < maxAttempts) {',
            '    int guess = readValidatedInt(minVal, maxVal);',
            '    ++attempts;',
            '',
            '    if (guess == secret) {',
            '        printWin(attempts);',
            '        return true;',
            '    }',
            '    printHint(guess < secret ? "Higher" : "Lower");',
            '}',
            'printGameOver(secret);'
          ].join('\n')
        }
      },
      {
        id: 'markov-chain',
        num: '04',
        featured: false,
        posterTheme: 'theme-cpp-b',
        yearTag: 'COLLEGE PROJECT',
        badge: null,
        title: { en: 'Markov Chain', ar: 'Markov Chain', he: 'Markov Chain' },
        subtitle: 'COURSEWORK PROJECT',
        description: {
          en: 'College coursework project exploring Markov chain modeling and state transitions through structured programming.',
          ar: 'مشروع دراسي جامعي يتناول تطبيق نموذج سلسلة ماركوف (Markov Chain) والانتقال بين الحالات ضمن إطار برمجي منظّم.',
          he: 'פרויקט לימודים העוסק ביישום מודל שרשרת מרקוב (Markov Chain) ומעברים בין מצבים בתכנות מובנה.'
        },
        stack: ['Coursework', 'Markov Chain', 'Algorithms'],
        // Note: Swap in the exact repo slug (e.g. /<repo-name>) when available.
        linkUrl: 'https://github.com/AbedAlrahmanBadriah',
        linkLabel: { en: 'GitHub Profile', ar: 'حساب GitHub', he: 'פרופיל GitHub' },
        codePreview: {
          lang: 'C / C++ · Transition Table (Illustrative)',
          note: {
            en: 'Representative simplified example of state-transition lookup.',
            ar: 'مثال تمثيلي مبسّط لبناء جدول الانتقالات واختيار الحالة التالية.',
            he: 'דוגמה מייצגת מפושטת לטבלת מעברים ובחירת מצב הבא.'
          },
          snippet: [
            '// Build transition table (representative example)',
            'for (size_t i = 0; i + 1 < tokens.size(); ++i) {',
            '    transitions[tokens[i]].push_back(tokens[i + 1]);',
            '}',
            '',
            '// Sample next state from current token',
            'const auto& nextList = transitions.at(current);',
            'size_t idx = static_cast<size_t>(rand()) % nextList.size();',
            'current = nextList[idx];'
          ].join('\n')
        }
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
        items: ['Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Leaflet', 'Supabase', 'Gemini API', 'REST APIs']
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
        heroL1: 'Learning systems,',
        heroL2: 'building',
        heroAccent: 'practical code.',
        heroSub: 'I am Abed Alrahman Badriah — a Computer Science student in Jerusalem learning C/C++ and full-stack web development through coursework, personal projects, and hackathons, aiming to grow and specialize over time.',
        ctaWork: 'View Projects',
        ctaContact: 'Get in Touch',
        hl1T: 'Jerusalem Innovates 2026', hl1S: 'Winning team · Tourism track',
        hl2T: 'C++ & Full-Stack', hl2S: 'From coursework labs to Next.js',
        hl3T: 'EN / AR / HE', hl3S: 'CS student · Expected 2028',
        secWorkTitle: 'Selected Projects',
        secWorkSub: 'Swipe, drag, or use the arrows to explore each project and view an illustrative code snippet.',
        tabOverview: 'Overview',
        tabCode: 'Code Preview',
        copyCode: 'Copy Code',
        prevSlide: 'Previous project',
        nextSlide: 'Next project',
        secStackTitle: 'Technologies & Tools',
        secStackSub: 'Languages and tools I am actively learning and using in projects and coursework.',
        secJourneyTitle: 'Journey & Education',
        secJourneySub: 'My academic path and key milestones so far.',
        trackAll: 'All', trackSystems: 'Systems', trackOop: 'OOP', trackWebnet: 'Web & Net', trackMath: 'Math',
        tlWinTitle: 'Jerusalem Innovates 2026 — Winning Team',
        tlWinSub: 'Built Hekayet Hajar w Zawiya with a team (ITIQ, Tourism track) using Next.js, Leaflet, Supabase, and Gemini 2.5 Flash.',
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
        heroL1: 'أتعلّم الأنظمة،',
        heroL2: 'وأبني',
        heroAccent: 'مشاريع عملية.',
        heroSub: 'أنا عبد الرحمن بدرية، طالب علوم حاسوب في القدس. أتعلّم تطوير البرمجيات بلغة C و\u2066C++\u2069 وتطبيقات الويب عبر المساقات الجامعية والمشاريع الشخصية والهاكاثونات، وأسعى لتطوير مهاراتي والتخصّص مستقبلاً.',
        ctaWork: 'تصفّح المشاريع',
        ctaContact: 'تواصل معي',
        hl1T: 'Jerusalem Innovates 2026', hl1S: 'فريق فائز · مسار السياحة',
        hl2T: '\u2066C++\u2069 وFull-Stack', hl2S: 'من مشاريع الدراسة إلى Next.js',
        hl3T: 'العربية · الإنجليزية · العبرية', hl3S: 'تخرّج متوقع 2028 · القدس',
        secWorkTitle: 'مشاريع مختارة',
        secWorkSub: 'اسحب أو استخدم الأسهم للتنقّل بين المشاريع واستعراض مقتطف كود توضيحي لكل مشروع.',
        tabOverview: 'نظرة عامة',
        tabCode: 'مقتطف كود',
        copyCode: 'نسخ الكود',
        prevSlide: 'المشروع السابق',
        nextSlide: 'المشروع التالي',
        secStackTitle: 'التقنيات والأدوات',
        secStackSub: 'اللغات والأدوات التي أتعلّمها وأستخدمها فعلياً في المشاريع والمساقات.',
        secJourneyTitle: 'المسار والتعليم',
        secJourneySub: 'خلفيتي الأكاديمية وأبرز المحطات العملية حتى الآن.',
        trackAll: 'الكل', trackSystems: 'أنظمة', trackOop: 'OOP', trackWebnet: 'ويب وشبكات', trackMath: 'رياضيات',
        tlWinTitle: 'Jerusalem Innovates 2026 — فريق فائز',
        tlWinSub: 'عملت ضمن فريق على تطوير مشروع حكاية حجر وزاوية (تنظيم ITIQ) باستخدام Next.js وLeaflet وSupabase وGemini 2.5 Flash.',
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
        heroL1: 'לומד מערכות,',
        heroL2: 'ובונה',
        heroAccent: 'קוד מעשי.',
        heroSub: 'אני עבד אלרחמן בדריה — סטודנט למדעי המחשב בירושלים. לומד \u2066C/C++\u2069 ופיתוח ווב דרך קורסים, פרויקטים אישיים והאקתונים, ושואף להעמיק ולהתמחות בהמשך.',
        ctaWork: 'לפרויקטים',
        ctaContact: 'צור קשר',
        hl1T: 'Jerusalem Innovates 2026', hl1S: 'צוות זוכה · מסלול תיירות',
        hl2T: '\u2066C++\u2069 ו-Full-Stack', hl2S: 'מקורסי לימוד ועד Next.js',
        hl3T: 'ערבית · אנגלית · עברית', hl3S: 'סיום משוער 2028 · ירושלים',
        secWorkTitle: 'פרויקטים נבחרים',
        secWorkSub: 'החליקו, גררו או השתמשו בחצים כדי לדפדף בין הפרויקטים ולצפות בדוגמת קוד לכל פרויקט.',
        tabOverview: 'סקירה',
        tabCode: 'הצצה לקוד',
        copyCode: 'העתקת קוד',
        prevSlide: 'הפרויקט הקודם',
        nextSlide: 'הפרויקט הבא',
        secStackTitle: 'כלים וטכנולוגיות',
        secStackSub: 'השפות והכלים שאני לומד ומשתמש בהם בפועל בפרויקטים ובקורסים.',
        secJourneyTitle: 'מסלול והשכלה',
        secJourneySub: 'הרקע האקדמי ואבני הדרך המרכזיות עד כה.',
        trackAll: 'הכל', trackSystems: 'מערכות', trackOop: 'OOP', trackWebnet: 'ווב ורשתות', trackMath: 'מתמטיקה',
        tlWinTitle: 'Jerusalem Innovates 2026 — צוות זוכה',
        tlWinSub: 'פיתחנו בצוות את סיפור של אבן ופינה (ITIQ) עם Next.js, Leaflet, Supabase ו-Gemini 2.5 Flash.',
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
