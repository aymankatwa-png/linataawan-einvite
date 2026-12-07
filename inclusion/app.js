/* Inclusion Days invitation. Edit CONFIG and the T (texts) object to change content. */
const CONFIG = {
  whatsapp: '218912617410',                       // RC booking number (WhatsApp), international format
  phoneShown: '091-2617410',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=32.8745835%2C13.1329629',
  days: [
    { start: '20261219T080000Z', end: '20261219T120000Z' },   // 10:00 to 14:00 Libya time
    { start: '20261220T080000Z', end: '20261220T120000Z' }    // 10:00 to 14:00 Libya time
  ]
};

const T = {
  ar: {
    dir: 'rtl', other: 'English', skip: 'تخطَّ إلى المحتوى', tools: 'أدوات الوصول',
    logoAlt: 'مركز الموارد طرابلس، مشروع لنتعاون',
    gT: 'أيام الشمول', gS: 'دعوة · 19 و20 ديسمبر 2026', gQ: 'كيف تحب أن تستقبل الدعوة؟',
    gL1: 'استمع إليها', gL2: 'صوت يقرأ لك الدعوة كاملة، حوالي دقيقتين ونصف',
    gR1: 'اقرأها', gR2: 'يمكنك تكبير الخط وتغيير الألوان من الشريط في الأسفل',
    chip: 'اليوم العالمي للأشخاص ذوي الإعاقة',
    h1a: 'أيام', h1b: 'الشمول',
    sim1: 'هكذا تبدو الدعوة حين لا تُصمَّم للجميع.', sim2: 'هذه الدعوة صُمِّمت لتصل إلى الجميع.',
    lead: 'تتشرف منظمة ممكن، بالتعاون مع اليونيسف، وضمن مشروع لنتعاون الممول من الاتحاد الأوروبي، بدعوتكم إلى يومين من التعلّم والتجربة والحوار.',
    f1: 'السبت 19 والأحد 20 ديسمبر 2026', f1s: 'يومان متصلان',
    f2: 'من 10:00 صباحاً إلى 14:00', f2s: 'في اليومين',
    f3: 'مركز الموارد طرابلس', f3s: 'حي الأندلس',
    listen: 'استمع لهذا الجزء', stopL: 'أوقف الصوت', tr: 'نص التعليق الصوتي',
    k2: 'الرحلة', t2: 'من الوعي إلى الفعل', i2: 'يومان صُمِّما كرحلة واحدة.',
    d1: 'نتعلّم معاً', d1p: 'جلسة توعوية مبنية على حقيبة اليونيسف التدريبية: من فهم أنفسنا إلى الحقوق والمشاركة.',
    d2: 'نعيش ونتحاور', d2p: 'لعبة الحياة، ثم حلقة نقاش، ثم تجربة واقع افتراضي، وختام بخطوات عملية.',
    day: 'اليوم', q2: 'الأشخاص ذوو الإعاقة ومنظماتهم شركاء في هذا الحوار، لا ضيوف فقط.',
    k3: 'اليوم الأول · السبت 19 ديسمبر', t3: 'من الوعي بالحقوق إلى المشاركة الفاعلة والشمول', i3: 'جلسة توعوية: فهم الإعاقة، والحقوق، والمشاركة.',
    time1: '10:00 إلى 14:00', type1: 'جلسة توعوية', unit: 'وحدة', who1: 'المدرب: أحمد شلبيك',
    a1: [
      ['10:00', 'التسجيل والترحيب', 'كلمة افتتاحية وتعريف بأهداف الجلسة.'],
      ['10:30', 'من نحن؟', 'الهوية والتنوع، وفهم الإعاقة بعيداً عن الصور النمطية والافتراضات.', 1],
      ['11:15', 'النهج القائم على حقوق الإنسان في التعامل مع الإعاقة', 'اتفاقية حقوق الأشخاص ذوي الإعاقة، والكرامة والإنصاف وعدم التمييز.', 2],
      ['12:00', 'استراحة قهوة', 'تعارف وضيافة.', 'br'],
      ['12:30', 'المشاركة', 'مشاركة فاعلة وتمثيل للأشخاص ذوي الإعاقة في صنع القرار.', 3],
      ['13:15', 'نظرة على حقيبة اليونيسف التدريبية', 'تعريف قصير بمواد اليونيسف لشمول الأشخاص ذوي الإعاقة، وكيف تستفيد منها المنظمات.'],
      ['13:25', 'تأمل ونقاش وخطة عمل وختام', 'أهم الخلاصات، وخطة عمل لممارسات أكثر شمولاً.']
    ],
    k4: 'اليوم الثاني · الأحد 20 ديسمبر', t4: 'حوار حول شمول الأشخاص ذوي الإعاقة وإمكانية الوصول', i4: 'من الحقوق إلى المشاركة الفاعلة: كيف نبني مجتمعاً شاملاً لا يُترك فيه أحد؟',
    time2: '10:00 إلى 14:00', type2: 'جلسة حوارية', who2: 'مدير الحوار: أحمد شلبيك',
    a2: [
      ['10:00', 'التسجيل والترحيب', 'كلمة ترحيبية وتعريف بأهداف الجلسة الحوارية.'],
      ['10:20', 'لعبة الحياة', 'نشاط تفاعلي من حقيبة اليونيسف التدريبية، نرى فيه كيف تفتح الظروف والحواجز أبواب الفرص أو تغلقها أمام الأشخاص ذوي الإعاقة.'],
      ['11:00', 'حلقة نقاش: من الحقوق إلى المشاركة الفاعلة', 'نقاش مع إسراء الغالي واحميد الزيداني وزيد وممثل عن منظمات المجتمع المدني، حول ثلاثة محاور: الحقوق بين القانون والواقع، والمشاركة الفاعلة وصوت الأشخاص ذوي الإعاقة، ومنظمات المجتمع المدني كمحرّك للتغيير.'],
      ['11:55', 'باب مفتوح', 'أسئلتكم وتجاربكم ومقترحاتكم مع المتحدثين.'],
      ['12:15', 'استراحة قهوة', 'تعارف وضيافة.', 'br'],
      ['12:30', 'تجربة الواقع الافتراضي: أن تعيش الإقصاء', 'محاكاة تفاعلية لأشكال الإقصاء والحواجز التي يواجهها الأشخاص ذوو الإعاقة.', 'vr'],
      ['13:30', 'تأمل وخطوات عملية وختام', 'نربط لعبة الحياة والنقاش والتجربة بالحواجز في الحياة اليومية، ونتفق على خطوات عملية وتوصيات.']
    ],
    vr: 'المشاركة في تجربة الواقع الافتراضي اختيارية، وهي مصممة لتُتابَع بالصوت ومن وضع الجلوس.',
    k5: 'إمكانية الوصول', t5: 'رتّبنا المكان ليناسب الجميع', i5: 'هذه الترتيبات متوفرة في اليومين.',
    acc: [
      ['المكان', ['مدخل بلا درج إلى القاعة الرئيسية', 'دورات مياه مهيأة', 'ممرات ولافتات واضحة', 'ركن هادئ']],
      ['التواصل', ['ميكروفونات في كل الجلسات', 'مواد بخط كبير وبصيغ رقمية ميسّرة', 'وصف صوتي للمحتوى المرئي', 'نصوص مكتوبة لكل ما يُسمع']],
      ['المشاركة', ['نسألكم عن احتياجاتكم عند التسجيل', 'نخاطب المشارك مباشرة', 'وقت كافٍ لكل مداخلة', 'لا تصوير دون موافقتكم']],
      ['السلامة', ['مخارج طوارئ مهيأة', 'فريق مُطّلع ومستعد للمساعدة', 'استخدام نظارة الواقع الافتراضي اختياري']]
    ],
    k6: 'تأكيد الحضور', t6: 'أخبرونا بحضوركم وبما تحتاجونه', i6: 'املؤوا ما يناسبكم، ثم أرسلوه لنا عبر واتساب بضغطة واحدة.',
    fName: 'الاسم', fOrg: 'المنظمة أو الجهة (اختياري)', fDays: 'أي يوم ستحضرون؟', fD1: 'اليوم الأول: السبت 19 ديسمبر', fD2: 'اليوم الثاني: الأحد 20 ديسمبر',
    fNeeds: 'ما الذي يجعل مشاركتكم مريحة؟ (اختياري)',
    needs: ['الدخول بكرسي متحرك', 'مترجم لغة إشارة', 'مواد بخط كبير', 'مواد بصيغة رقمية تُقرأ بقارئ الشاشة', 'مقعد قريب من المنصة', 'يرافقني شخص مساعد'],
    fOther: 'احتياج آخر أو ملاحظة (اختياري)', send: 'أرسل عبر واتساب',
    call: 'اتصال', map: 'افتح الموقع على الخريطة', cal1: 'أضف اليوم الأول إلى التقويم', cal2: 'أضف اليوم الثاني إلى التقويم',
    note: 'المقاعد محدودة: حتى 30 مشاركاً، من 2 إلى 3 أشخاص من كل منظمة.',
    msgHi: 'السلام عليكم، أؤكد حضوري لأيام الشمول في مركز الموارد طرابلس.', msgName: 'الاسم', msgOrg: 'الجهة', msgDays: 'الأيام', msgNeeds: 'احتياجاتي', msgOther: 'ملاحظة',
    needName: 'من فضلك اكتب الاسم أولاً.',
    disc: 'مشروع لنتعاون ممول من قبل الاتحاد الأوروبي في ليبيا. تُنظَّم أيام الشمول بالتعاون مع اليونيسف.',
    tVoice: 'الصوت', tBig: 'حجم الخط', tHC: 'تباين عالٍ', tRM: 'حركة أقل',
    aBig: ['حجم الخط: عادي', 'حجم الخط: كبير', 'حجم الخط: أكبر'], aHC: ['التباين العالي متوقف', 'التباين العالي يعمل'], aRM: ['الحركة تعمل', 'الحركة أقل'],
    pPrev: 'الجزء السابق', pNext: 'الجزء التالي', pPlay: 'تشغيل أو إيقاف مؤقت', pStop: 'إغلاق الصوت', part: 'الجزء', of: 'من',
    titles: ['الدعوة', 'الرحلة', 'اليوم الأول', 'اليوم الثاني', 'إمكانية الوصول', 'تأكيد الحضور'],
    scripts: [
      'أهلاً بكم. هذه دعوة صُمِّمت لتصل إلى الجميع: تُقرأ، وتُسمع، وتُكبَّر حروفها. تتشرف منظمة ممكن، بالتعاون مع اليونيسف، وضمن مشروع لنتعاون الممول من الاتحاد الأوروبي، بدعوتكم إلى أيام الشمول، بمناسبة اليوم العالمي للأشخاص ذوي الإعاقة. يومي السبت والأحد، التاسع عشر والعشرين من ديسمبر، في مركز الموارد طرابلس، بحي الأندلس.',
      'يومان متصلان، من الوعي إلى الفعل. في اليوم الأول نتعلّم معاً، في جلسة توعوية مبنية على حقيبة اليونيسف التدريبية. وفي اليوم الثاني نلعب لعبة الحياة، ثم نتحاور، ثم نعيش تجربة الواقع الافتراضي. والأشخاص ذوو الإعاقة ومنظماتهم شركاء في هذا الحوار، لا ضيوف فقط.',
      'اليوم الأول، السبت التاسع عشر من ديسمبر، من الساعة العاشرة صباحاً حتى الثانية ظهراً. جلسة توعوية بعنوان: من الوعي بالحقوق إلى المشاركة الفاعلة والشمول. ثلاث وحدات: من نحن؟ ثم النهج القائم على حقوق الإنسان في التعامل مع الإعاقة. ثم المشاركة. مع استراحة قهوة عند الساعة الثانية عشرة. وبعدها نظرة سريعة على حقيبة اليونيسف التدريبية، ثم نقاش وخطة عمل وختام.',
      'اليوم الثاني، الأحد العشرون من ديسمبر، من الساعة العاشرة صباحاً حتى الثانية ظهراً. نبدأ بلعبة الحياة، وهي نشاط تفاعلي يُرينا كيف تفتح الظروف والحواجز أبواب الفرص أو تغلقها. ثم حلقة نقاش بعنوان: من الحقوق إلى المشاركة الفاعلة، يتبعها باب مفتوح لأسئلتكم. وبعد استراحة القهوة، تجربة واقع افتراضي تضعك لدقائق في موقف الإقصاء، والمشاركة فيها اختيارية. ونختم بجلسة تأمل وخطوات عملية.',
      'رتّبنا المكان ليناسب الجميع. مدخل بلا درج، ودورات مياه مهيأة، وممرات واضحة، وركن هادئ. ميكروفونات في كل الجلسات. مواد بخط كبير وبصيغ رقمية ميسّرة. وصف صوتي للمحتوى المرئي، ونصوص مكتوبة لكل ما يُسمع. ولن تُلتقط أي صورة دون موافقتكم.',
      'أخبرونا بحضوركم، وبما تحتاجونه لتكون مشاركتكم مريحة. اختاروا احتياجاتكم من القائمة، ثم أرسلوها لنا عبر واتساب بضغطة واحدة. مكانكم محفوظ، ونحن في انتظاركم.'
    ],
    calT: ['أيام الشمول، اليوم الأول: جلسة توعوية', 'أيام الشمول، اليوم الثاني: جلسة حوارية'], calL: 'مركز الموارد طرابلس، حي الأندلس، طرابلس'
  },
  en: {
    dir: 'ltr', other: 'العربية', skip: 'Skip to content', tools: 'Accessibility tools',
    logoAlt: 'Tripoli Resource Center, Linataawan project',
    gT: 'Inclusion Days', gS: 'Invitation · 19 and 20 December 2026', gQ: 'How would you like to receive this invitation?',
    gL1: 'Listen to it', gL2: 'A voice reads the full invitation, about two and a half minutes',
    gR1: 'Read it', gR2: 'You can enlarge the text and change colors from the bar below',
    chip: 'International Day of Persons with Disabilities',
    h1a: 'Inclusion', h1b: 'Days',
    sim1: 'This is how an invitation looks when it is not made for everyone.', sim2: 'This invitation was made to reach everyone.',
    lead: 'Moomken Organization, in collaboration with UNICEF, and as part of the Linataawan project funded by the European Union, is honored to invite you to two days of learning, experience and dialogue.',
    f1: 'Saturday 19 and Sunday 20 December 2026', f1s: 'Two connected days',
    f2: 'From 10:00 to 14:00', f2s: 'On both days',
    f3: 'Tripoli Resource Center', f3s: 'Hay Al-Andalus',
    listen: 'Listen to this part', stopL: 'Stop the voice', tr: 'Text of the voice-over',
    k2: 'THE JOURNEY', t2: 'From awareness to action', i2: 'Two days designed as one journey.',
    d1: 'We learn together', d1p: 'An awareness session built on the UNICEF training package: from understanding ourselves to rights and participation.',
    d2: 'We experience and talk', d2p: 'The Game of Life, then a panel discussion, then a virtual reality experience, closing with practical actions.',
    day: 'Day', q2: 'Persons with disabilities and their organizations take part as contributors, not only as guests.',
    k3: 'DAY 1 · SATURDAY 5 DECEMBER', t3: 'From rights awareness to meaningful participation and inclusion', i3: 'An awareness session: understanding disability, rights and participation.',
    time1: '10:00 to 14:00', type1: 'Awareness session', unit: 'Unit', who1: 'Trainer: Ahmed Shlebik',
    a1: [
      ['10:00', 'Registration and welcome', 'Opening remarks and the session objectives.'],
      ['10:30', 'Who are we?', 'Identity, diversity, and disability beyond stereotypes and assumptions.', 1],
      ['11:15', 'The human rights based approach to disability', 'The CRPD, dignity, equity and non-discrimination.', 2],
      ['12:00', 'Coffee break', 'Networking and refreshments.', 'br'],
      ['12:30', 'Participation', 'Meaningful participation and representation of persons with disabilities in decisions.', 3],
      ['13:15', 'A look at the UNICEF training package', 'A short introduction to the UNICEF disability inclusion materials and how organizations can use them.'],
      ['13:25', 'Reflection, discussion, action plan and closing', 'Key takeaways and an action plan for inclusive practice.']
    ],
    k4: 'DAY 2 · SUNDAY 6 DECEMBER', t4: 'A dialogue on disability inclusion and accessibility', i4: 'From rights to meaningful participation: how do we build an inclusive society where no one is left behind?',
    time2: '10:00 to 14:00', type2: 'Dialogue session', who2: 'Moderator: Ahmed Shlebik',
    a2: [
      ['10:00', 'Registration and welcome', 'Welcoming remarks and the dialogue objectives.'],
      ['10:20', 'The Game of Life', 'An interactive activity from the UNICEF training package that shows how life circumstances and barriers open or close opportunities for persons with disabilities.'],
      ['11:00', 'Panel: from rights to meaningful participation', 'A discussion with Esraa Elghali, Ahmeed Zedani, Zaid and a civil society representative on three themes: rights between law and reality, meaningful participation and the voice of persons with disabilities, and civil society as a driver of change.'],
      ['11:55', 'Open floor', 'Your questions, experiences and proposals with the panelists.'],
      ['12:15', 'Coffee break', 'Networking and refreshments.', 'br'],
      ['12:30', 'VR experience: experiencing exclusion', 'An interactive simulation of the forms of exclusion and barriers that persons with disabilities face.', 'vr'],
      ['13:30', 'Reflection, actions and closing', 'We connect the Game of Life, the panel and the VR experience to everyday barriers, and agree on practical actions and recommendations.']
    ],
    vr: 'Taking part in the VR experience is your choice. It is designed to be followed by sound and while seated.',
    k5: 'ACCESSIBILITY', t5: 'We prepared the place for everyone', i5: 'These arrangements are in place on both days.',
    acc: [
      ['Venue', ['Step-free access to the main space', 'Accessible toilets', 'Clear pathways and signage', 'A quiet area']],
      ['Communication', ['Microphones in all sessions', 'Large-print and accessible digital materials', 'Spoken description of visual content', 'Transcripts for all audio']],
      ['Participation', ['We ask about your needs at registration', 'We address participants directly', 'Enough time for every contribution', 'No photographs without your consent']],
      ['Safety', ['Accessible emergency exits', 'A briefed team ready to help', 'Using the VR headset is voluntary']]
    ],
    k6: 'RSVP', t6: 'Tell us you are coming and what you need', i6: 'Fill in what applies, then send it to us on WhatsApp with one tap.',
    fName: 'Name', fOrg: 'Organization (optional)', fDays: 'Which day will you attend?', fD1: 'Day 1: Saturday 19 December', fD2: 'Day 2: Sunday 20 December',
    fNeeds: 'What would make taking part comfortable for you? (optional)',
    needs: ['Wheelchair access', 'Sign language interpreter', 'Large-print materials', 'Digital materials for a screen reader', 'A seat close to the stage', 'A personal assistant comes with me'],
    fOther: 'Another need or a note (optional)', send: 'Send on WhatsApp',
    call: 'Call', map: 'Open the location on the map', cal1: 'Add day 1 to calendar', cal2: 'Add day 2 to calendar',
    note: 'Places are limited: up to 30 participants, 2 to 3 people per organization.',
    msgHi: 'Hello, I confirm my attendance at the Inclusion Days at the Tripoli Resource Center.', msgName: 'Name', msgOrg: 'Organization', msgDays: 'Days', msgNeeds: 'My needs', msgOther: 'Note',
    needName: 'Please write the name first.',
    disc: 'Linataawan project is funded by the European Union in Libya. The Inclusion Days are organized in collaboration with UNICEF.',
    tVoice: 'Voice', tBig: 'Text size', tHC: 'High contrast', tRM: 'Less motion',
    aBig: ['Text size: normal', 'Text size: large', 'Text size: larger'], aHC: ['High contrast off', 'High contrast on'], aRM: ['Motion on', 'Less motion'],
    pPrev: 'Previous part', pNext: 'Next part', pPlay: 'Play or pause', pStop: 'Close the voice', part: 'Part', of: 'of',
    titles: ['The invitation', 'The journey', 'Day 1', 'Day 2', 'Accessibility', 'RSVP'],
    scripts: [
      'Welcome. This invitation was made to reach everyone: you can read it, listen to it, or make its text larger. Moomken Organization, in collaboration with UNICEF, and as part of the Linataawan project funded by the European Union, is honored to invite you to the Inclusion Days, marking the International Day of Persons with Disabilities. Saturday and Sunday, the nineteenth and twentieth of December, at the Tripoli Resource Center, Hay Al-Andalus.',
      "Two connected days, from awareness to action. On day one, we learn together, in an awareness session built on UNICEF's disability inclusion training package. On day two, we play the Game of Life, then we talk, then we live a virtual reality experience. Persons with disabilities and their organizations take part as contributors, not only as guests.",
      "Day one. Saturday, the nineteenth of December, from ten in the morning until two in the afternoon. An awareness session called: From rights awareness to meaningful participation and inclusion. Three units. Who are we? The human rights based approach to disability. And participation. With a coffee break at twelve. After that, a short look at UNICEF's training package, then discussion, an action plan, and closing.",
      'Day two. Sunday, the twentieth of December, from ten in the morning until two in the afternoon. We begin with the Game of Life, an interactive activity that shows how life circumstances and barriers open or close opportunities. Then a panel discussion: From rights to meaningful participation, followed by an open floor for your questions. After the coffee break, a virtual reality experience places you, for a few minutes, inside exclusion. Taking part is your choice. We close with reflection and practical actions.',
      'We prepared the place for everyone. Step-free access, accessible toilets, clear pathways, and a quiet area. Microphones in every session. Materials in large print and accessible digital formats. Spoken description of visual content, and written transcripts for all audio. And no photograph will be taken without your consent.',
      'Tell us you are coming, and what you need to take part comfortably. Choose your needs from the list, then send them to us on WhatsApp with one tap. Your place is saved, and we look forward to seeing you.'
    ],
    calT: ['Inclusion Days, Day 1: awareness session', 'Inclusion Days, Day 2: dialogue session'], calL: 'Tripoli Resource Center, Hay Al-Andalus, Tripoli'
  }
};

const $ = s => document.querySelector(s), H = document.documentElement;
const store = { get(k, d) { try { const v = localStorage.getItem('inc_' + k); return v === null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('inc_' + k, v); } catch (e) { } } };
const S = { lang: store.get('lang', (navigator.language || 'ar').startsWith('ar') ? 'ar' : (new URLSearchParams(location.search).get('lang') || 'ar')), size: +store.get('size', 0), hc: store.get('hc', '0') === '1', rm: store.get('rm', matchMedia('(prefers-reduced-motion: reduce)').matches ? '1' : '0') === '1' };
if (new URLSearchParams(location.search).get('lang')) S.lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar';
let t = T[S.lang];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const say = m => { const l = $('#live'); l.textContent = ''; setTimeout(() => l.textContent = m, 60); };
const I = {
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.200 7-11.500A7 7 0 005 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>',
  spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.500 8.500a5 5 0 010 7"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>',
  door: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="4.500" r="1.800"/><path d="M10 8v5h5l2.500 5M10 10.500h4"/><path d="M8 11a5.500 5.500 0 107.500 6.500"/></svg>',
  ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9.500a5.500 5.500 0 0111 0c0 3-2.500 3.800-3.500 5.500-.800 1.400-.500 3-1.500 4.200-1.400 1.600-4 .800-4.500-1"/><path d="M10 9.800a2.500 2.500 0 015 0c0 1.200-1.200 1.500-1.700 2.500"/></svg>',
  hands: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="7" r="2.500"/><circle cx="16.500" cy="8" r="2"/><path d="M3 20c0-3.300 2.200-6 5-6s5 2.700 5 6M14 14.500c.800-.400 1.600-.500 2.500-.500 2.500 0 4.500 2.400 4.500 6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5.500c0 4.500-3 8-7 9.500-4-1.500-7-5-7-9.500V6l7-3z"/><path d="M8.500 12l2.500 2.500 4.500-5"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a9 9 0 00-7.700 13.600L3 21l4.500-1.200A9 9 0 1012 3zm0 2a7 7 0 11-3.600 13l-.400-.200-2.200.600.600-2.100-.300-.400A7 7 0 0112 5zm-3 3.500c-.200 0-.500.100-.700.400-.300.300-.900.900-.900 2.100 0 1.300.900 2.500 1 2.700.200.200 1.800 2.900 4.500 3.900 2.200.900 2.700.700 3.200.600.500 0 1.500-.600 1.700-1.200.200-.600.200-1.100.200-1.200-.100-.100-.300-.200-.600-.400l-1.800-.900c-.300-.100-.500-.100-.700.200l-.800 1c-.100.200-.300.200-.600.100-.300-.200-1.100-.400-2.100-1.300-.800-.700-1.300-1.600-1.500-1.800-.100-.300 0-.400.100-.600l.500-.600c.100-.200.200-.300.300-.500.100-.200 0-.400 0-.500l-.800-1.900c-.200-.500-.400-.500-.600-.500H9z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>'
};
const accIcons = [I.door, I.ear, I.hands, I.shield];

function agenda(list) {
  return '<ol class="ag">' + list.map(r => {
    const u = typeof r[3] === 'number' ? `<span class="u">${t.unit} ${r[3]}</span>` : '';
    return `<li class="${r[3] === 'br' ? 'br' : ''}"><time datetime="${r[0]}">${r[0]}</time><div><h3>${u}${esc(r[1])}</h3><p>${esc(r[2])}</p>${r[3] === 'vr' ? `<p class="vr">${esc(t.vr)}</p>` : ''}</div></li>`;
  }).join('') + '</ol>';
}
function head(i, k, title, intro) {
  return `<p class="kick">${esc(k)}</p><h2 class="t" id="h${i}">${esc(title)}</h2><p class="intro">${esc(intro)}</p>
  <button class="listen" type="button" data-play="${i}" aria-pressed="false">${I.spk}<span>${t.listen}</span></button>
  <details class="tr"><summary>${t.tr}</summary><p>${esc(t.scripts[i])}</p></details>`;
}
function ics(i) {
  const d = CONFIG.days[i];
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Moomken//Inclusion Days//AR', 'BEGIN:VEVENT', 'UID:inclusion-day' + (i + 1) + '@moomken.org', 'DTSTAMP:20261207T000000Z', 'DTSTART:' + d.start, 'DTEND:' + d.end, 'SUMMARY:' + t.calT[i], 'LOCATION:' + t.calL.replace(/,/g, '\\,'), 'URL:' + CONFIG.mapUrl, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(body);
}
function render() {
  t = T[S.lang]; H.lang = S.lang; H.dir = t.dir;
  document.title = S.lang === 'ar' ? 'دعوة: أيام الشمول · 19 و20 ديسمبر 2026 · مركز الموارد طرابلس' : 'Invitation: Inclusion Days · 19 and 20 December 2026 · Tripoli Resource Center';
  $('#skip').textContent = t.skip; $('#bar').setAttribute('aria-label', t.tools);
  $('#gLogo').alt = t.logoAlt; $('#hLogo').alt = t.logoAlt;
  for (const k of ['gT', 'gS', 'gQ', 'gL1', 'gL2', 'gR1', 'gR2']) $('#' + k).textContent = t[k];
  $('#gLang').textContent = t.other; $('#gLang').lang = S.lang === 'ar' ? 'en' : 'ar';
  $('#heroTxt').innerHTML = `<p class="chip">${esc(t.chip)}</p><h1>${esc(t.h1a)} <span>${esc(t.h1b)}</span></h1>
    <p class="sim" id="sim" aria-hidden="true"></p><p class="lead">${esc(t.lead)}</p>
    <ul class="facts"><li>${I.cal}<span>${esc(t.f1)}<small>${esc(t.f1s)}</small></span></li><li>${I.clock}<span>${esc(t.f2)}<small>${esc(t.f2s)}</small></span></li><li>${I.pin}<span>${esc(t.f3)}<small>${esc(t.f3s)}</small></span></li></ul>
    <button class="listen" type="button" data-play="0" aria-pressed="false" style="border-color:#fff">${I.spk}<span>${t.listen}</span></button>
    <details class="tr"><summary>${t.tr}</summary><p style="color:var(--fg)">${esc(t.scripts[0])}</p></details>`;
  $('#main').innerHTML = `
  <section id="s1" aria-labelledby="h1"><div class="wrap">${head(1, t.k2, t.t2, t.i2)}
    <div class="jr"><div class="d"><b aria-hidden="true">1</b><p class="sr">${t.day} 1</p><h3>${esc(t.d1)}</h3><p>${esc(t.d1p)}</p></div><div class="ar" aria-hidden="true">${I.arrow}</div><div class="d"><b aria-hidden="true">2</b><p class="sr">${t.day} 2</p><h3>${esc(t.d2)}</h3><p>${esc(t.d2p)}</p></div></div>
    <p class="quote">${esc(t.q2)}</p></div></section>
  <section id="s2" aria-labelledby="h2"><div class="wrap">${head(2, t.k3, t.t3, t.i3)}
    <ul class="dayhead"><li>${t.time1}</li><li class="o">${esc(t.type1)}</li><li>${esc(t.who1)}</li></ul><div class="card">${agenda(t.a1)}</div></div></section>
  <section id="s3" aria-labelledby="h3"><div class="wrap">${head(3, t.k4, t.t4, t.i4)}
    <ul class="dayhead"><li>${t.time2}</li><li class="o">${esc(t.type2)}</li><li>${esc(t.who2)}</li></ul><div class="card">${agenda(t.a2)}</div></div></section>
  <section id="s4" aria-labelledby="h4"><div class="wrap">${head(4, t.k5, t.t5, t.i5)}
    <div class="grid4">${t.acc.map((a, i) => `<div class="card">${accIcons[i]}<h3>${esc(a[0])}</h3><ul>${a[1].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></div></section>
  <section id="s5" aria-labelledby="h5"><div class="wrap">${head(5, t.k6, t.t6, t.i6)}
    <div class="card"><form id="rsvp" novalidate>
      <label class="f">${t.fName}<input type="text" id="fName" autocomplete="name" required aria-describedby="fErr"></label><p id="fErr" role="alert" style="color:var(--pink);font-weight:900" hidden>${t.needName}</p>
      <label class="f">${t.fOrg}<input type="text" id="fOrg" autocomplete="organization"></label>
      <fieldset><legend>${t.fDays}</legend><label class="ck"><input type="checkbox" name="day" value="${esc(t.fD1)}" checked>${esc(t.fD1)}</label><label class="ck"><input type="checkbox" name="day" value="${esc(t.fD2)}" checked>${esc(t.fD2)}</label></fieldset>
      <fieldset><legend>${t.fNeeds}</legend>${t.needs.map(n => `<label class="ck"><input type="checkbox" name="need" value="${esc(n)}">${esc(n)}</label>`).join('')}</fieldset>
      <label class="f">${t.fOther}<textarea id="fOther" rows="2"></textarea></label>
      <button class="cta" type="submit">${I.wa}<span>${t.send}</span></button>
    </form>
    <div class="row"><a class="btn2" href="tel:+${CONFIG.whatsapp}">${I.phone}<span>${t.call} <bdi dir="ltr">${CONFIG.phoneShown}</bdi></span></a><a class="btn2" href="${CONFIG.mapUrl}" target="_blank" rel="noopener">${I.pin}<span>${t.map}</span></a><a class="btn2" href="${ics(0)}" download="inclusion-day-1.ics">${I.cal}<span>${t.cal1}</span></a><a class="btn2" href="${ics(1)}" download="inclusion-day-2.ics">${I.cal}<span>${t.cal2}</span></a></div>
    <p class="note">${esc(t.note)}</p></div></div></section>`;
  $('#disc').textContent = t.disc;
  $('#tVoiceL').textContent = t.tVoice; $('#tBigL').textContent = t.tBig; $('#tHCL').textContent = t.tHC; $('#tRML').textContent = t.tRM; $('#tLangL').textContent = t.other;
  $('#tVoice').setAttribute('aria-label', t.tVoice); $('#tBig').setAttribute('aria-label', t.aBig[S.size]); $('#tHC').setAttribute('aria-label', t.tHC); $('#tRM').setAttribute('aria-label', t.tRM);
  $('#tLang').lang = S.lang === 'ar' ? 'en' : 'ar';
  $('#pPrev').setAttribute('aria-label', t.pPrev); $('#pNext').setAttribute('aria-label', t.pNext); $('#pPlay').setAttribute('aria-label', t.pPlay); $('#pStop').setAttribute('aria-label', t.pStop);
  document.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.play; (cur === i && !au.paused) ? stopVoice() : play(i, false); }));
  $('#rsvp').addEventListener('submit', sendRsvp);
  apply(); markPlaying();
}
function apply() {
  H.classList.toggle('s1', S.size === 1); H.classList.toggle('s2', S.size === 2); H.classList.toggle('hc', S.hc); H.classList.toggle('rm', S.rm);
  $('#tHC').setAttribute('aria-pressed', S.hc); $('#tRM').setAttribute('aria-pressed', S.rm);
  $('#gLogo').src = 'img/rc_w.png';
}

/* voice */
const au = $('#au'); let cur = -1, chain = false;
const sectionEl = i => i === 0 ? $('#hero') : $('#s' + i);
function play(i, auto) {
  if (i < 0 || i > 5) return stopVoice();
  cur = i; chain = auto || chain;
  au.src = `aud/${S.lang}_${i + 1}.mp3?v=4`; au.play().catch(() => { });
  $('#player').hidden = false; $('#pTitle').textContent = `${t.part} ${i + 1} ${t.of} 6 · ${t.titles[i]}`;
  $('#tVoice').setAttribute('aria-pressed', 'true');
  const el = sectionEl(i); if (el) el.scrollIntoView({ behavior: S.rm ? 'auto' : 'smooth', block: 'start' });
  markPlaying();
}
function stopVoice() { au.pause(); cur = -1; chain = false; $('#player').hidden = true; $('#tVoice').setAttribute('aria-pressed', 'false'); markPlaying(); }
function markPlaying() {
  document.querySelectorAll('section,.hero').forEach(s => s.classList.remove('on'));
  document.querySelectorAll('[data-play]').forEach(b => { const on = +b.dataset.play === cur; b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? t.stopL : t.listen; });
  if (cur > 0) $('#s' + cur).classList.add('on');
  $('#pIcon').innerHTML = au.paused ? '<path d="M7 4v16l13-8z"/>' : '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
}
au.addEventListener('ended', () => { if (chain && cur < 5) setTimeout(() => play(cur + 1, true), 700); else stopVoice(); });
au.addEventListener('timeupdate', () => { if (au.duration) $('#pProg').value = au.currentTime / au.duration; });
au.addEventListener('play', markPlaying); au.addEventListener('pause', markPlaying);
$('#pPlay').onclick = () => au.paused ? au.play() : au.pause();
$('#pPrev').onclick = () => play(Math.max(0, cur - 1), false);
$('#pNext').onclick = () => cur < 5 ? play(cur + 1, false) : stopVoice();
$('#pStop').onclick = stopVoice;
$('#tVoice').onclick = () => cur >= 0 ? stopVoice() : play(0, true);

/* tools */
$('#tBig').onclick = () => { S.size = (S.size + 1) % 3; store.set('size', S.size); apply(); $('#tBig').setAttribute('aria-label', t.aBig[S.size]); say(t.aBig[S.size]); };
$('#tHC').onclick = () => { S.hc = !S.hc; store.set('hc', S.hc ? '1' : '0'); apply(); say(t.aHC[+S.hc]); };
$('#tRM').onclick = () => { S.rm = !S.rm; store.set('rm', S.rm ? '1' : '0'); apply(); say(t.aRM[+S.rm]); };
function swapLang() { const was = cur, wasChain = chain; S.lang = S.lang === 'ar' ? 'en' : 'ar'; store.set('lang', S.lang); render(); if (was >= 0) { chain = wasChain; play(was, wasChain); } }
$('#tLang').onclick = swapLang; $('#gLang').onclick = swapLang;

/* gate */
const page = $('#page'), bar = $('#bar');
function openGate() { page.setAttribute('inert', ''); bar.setAttribute('inert', ''); $('#gListen').focus(); }
function closeGate(listen) {
  $('#gate').hidden = true; page.removeAttribute('inert'); bar.removeAttribute('inert');
  const hero = $('#hero'), sim = $('#sim');
  if (!S.rm) { hero.classList.add('barrier'); sim.textContent = t.sim1; setTimeout(() => { hero.classList.remove('barrier'); $('#sim').textContent = T[S.lang].sim2; }, 2400); } else sim.textContent = t.sim2;
  if (listen) play(0, true); else { $('#main').focus({ preventScroll: true }); $('#hero').scrollIntoView(); }
}
$('#gListen').onclick = () => closeGate(true); $('#gRead').onclick = () => closeGate(false);
$('#gate').addEventListener('keydown', e => {
  if (e.key !== 'Tab') return; const f = [...$('#gate').querySelectorAll('button')], a = document.activeElement;
  if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
});

/* rsvp */
function sendRsvp(e) {
  e.preventDefault(); const name = $('#fName').value.trim();
  if (!name) { $('#fErr').hidden = false; $('#fName').setAttribute('aria-invalid', 'true'); $('#fName').focus(); return; }
  $('#fErr').hidden = true; $('#fName').removeAttribute('aria-invalid');
  const v = n => [...document.querySelectorAll(`input[name=${n}]:checked`)].map(x => x.value);
  const L = [t.msgHi, `${t.msgName}: ${name}`]; const org = $('#fOrg').value.trim(), other = $('#fOther').value.trim();
  if (org) L.push(`${t.msgOrg}: ${org}`);
  if (v('day').length) L.push(`${t.msgDays}: ${v('day').join(' + ')}`);
  if (v('need').length) L.push(`${t.msgNeeds}:\n- ${v('need').join('\n- ')}`);
  if (other) L.push(`${t.msgOther}: ${other}`);
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(L.join('\n'))}`, '_blank', 'noopener');
}

/* hero dots: a calm field of raised dots, like tactile paving */
(function () {
  const c = $('#dots'), x = c.getContext('2d'); let w, h, raf, t0 = performance.now();
  function size() { const r = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); w = c.width = r.width * d; h = c.height = r.height * d; draw(performance.now()); }
  function draw(now) {
    const g = Math.max(26, w / 34), tt = S.rm ? 0 : (now - t0) / 1000; x.clearRect(0, 0, w, h);
    for (let yy = g / 2; yy < h; yy += g) for (let xx = g / 2; xx < w; xx += g) {
      const k = .5 + .5 * Math.sin(xx / w * 5 + yy / h * 3 - tt * .9), r = g * (.07 + .11 * k);
      x.fillStyle = k > .8 ? '#FED60E' : (k > .5 ? '#4FC2B6' : '#ffffff'); x.globalAlpha = .12 + .5 * k;
      x.beginPath(); x.arc(xx, yy, r, 0, 6.2832); x.fill();
    }
    x.globalAlpha = 1; if (!S.rm && !document.hidden) raf = requestAnimationFrame(draw);
  }
  addEventListener('resize', size); document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(draw); });
  setTimeout(size, 50); setInterval(() => { if (S.rm) draw(0); }, 1500);
})();

render(); openGate();
