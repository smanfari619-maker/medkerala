export type TourPaceTag = 'easy' | 'companions' | 'recovery';

export interface TourItineraryDay {
  dayEn: string;
  dayAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export interface TourFaq {
  qEn: string;
  qAr: string;
  aEn: string;
  aAr: string;
}

export interface KeralaTour {
  slug: string;
  featured?: boolean;
  image: string;
  tags: TourPaceTag[];
  titleEn: string;
  titleAr: string;
  locationEn: string;
  locationAr: string;
  durationEn: string;
  durationAr: string;
  summaryEn: string;
  summaryAr: string;
  descriptionEn: string;
  descriptionAr: string;
  bestForEn: string;
  bestForAr: string;
  walkingLevelEn: string;
  walkingLevelAr: string;
  wheelchairEn: string;
  wheelchairAr: string;
  driveTimeEn: string;
  driveTimeAr: string;
  halalEn: string;
  halalAr: string;
  safetyNoteEn: string;
  safetyNoteAr: string;
  includedEn: string[];
  includedAr: string[];
  excludedEn: string[];
  excludedAr: string[];
  itinerary: TourItineraryDay[];
  faqs: TourFaq[];
}

export const KERALA_TOURS: KeralaTour[] = [
  {
    slug: 'houseboat',
    image: '/images/tours_houseboat.png',
    tags: ['easy', 'companions', 'recovery'],
    titleEn: 'The Backwater Retreat',
    titleAr: 'رحلة المياه الخلفية الهادئة',
    locationEn: 'Alleppey / Kumarakom',
    locationAr: 'ألباي / كوماراكوم',
    durationEn: '2 Days / 1 Night',
    durationAr: 'يومان / ليلة واحدة',
    summaryEn: 'A quiet overnight cruise on a private AC Kerala houseboat with meals prepared on board and gentle palm-lined canal views.',
    summaryAr: 'رحلة مبيت هادئة على متن قارب كيرلا تقليدي خاص ومكيّف مع وجبات طازجة وإطلالات طبيعية على القنوات المائية.',
    descriptionEn:
      'Glide slowly through the calm canals of Alleppey or Kumarakom aboard a private, air-conditioned wooden houseboat arranged through licensed local operators. Ideal for families wanting a peaceful pause before treatment, while companions rest, or after a patient has received fit-to-travel clearance from their treating doctor.',
    descriptionAr:
      'استمتع بالإبحار الهادئ عبر قنوات ألباي أو كوماراكوم على متن قارب خشبي تقليدي خاص ومكيّف يُرتَّب عبر شركائنا المرخصين. مناسبة للعائلات الباحثة عن استراحة هادئة قبل العلاج، أو للمرافقين، أو بعد حصول المريض على موافقة طبيبه للسفر.',
    bestForEn: 'Relaxed families, pre-treatment stays & cleared recovery rest',
    bestForAr: 'العائلات الباحثة عن الهدوء، ما قبل العلاج، وفترة النقاهة بعد موافقة الطبيب',
    walkingLevelEn: 'Very light (boarding step onto boat)',
    walkingLevelAr: 'خفيف جداً (درجات بسيطة عند الصعود للقارب)',
    wheelchairEn: 'Limited on traditional boats; lakeside resort alternative available',
    wheelchairAr: 'محدود على القوارب التقليدية؛ يتوفر بديل منتجع على البحيرة مناسب للكراسي المتحركة',
    driveTimeEn: '1.5–2 hrs from Kochi (COK) · ~4.5 hrs from Calicut (CCJ)',
    driveTimeAr: '١.٥–٢ ساعة من مطار كوتشين (COK) · ~٤.٥ ساعة من كاليكوت (CCJ)',
    halalEn: 'Certified Halal meals available on request',
    halalAr: 'وجبات حلال معتمدة عند الطلب المسبق',
    safetyNoteEn:
      'Patients recovering from surgery should travel only after written clearance from their treating physician. If boarding steps are unsuitable, we can arrange a step-free lakeside resort room instead.',
    safetyNoteAr:
      'يجب على المرضى بعد الجراحة عدم السفر إلا بعد موافقة الطبيب المعالج. وإذا لم تكن درجات الصعود للقارب مناسبة، يمكننا ترتيب إقامة أرضية في منتجع على ضفاف البحيرة.',
    includedEn: [
      'Private AC wooden houseboat arranged with a licensed local partner',
      'Private AC car and driver between Kochi/airport and the jetty',
      'Freshly prepared meals on board (Halal / mild dietary options on request)',
      'Dedicated Arabic/English coordinator support via phone or in person',
    ],
    includedAr: [
      'قارب تقليدي خاص ومكيّف بالتنسيق مع مشغل محلي مرخص',
      'سيارة خاصة مكيفة مع سائق بين كوتشين أو المطار والمرسى',
      'وجبات طازجة على متن القارب (خيارات حلال ومناسبة للنظام الغذائي عند الطلب)',
      'دعم منسق عربي/إنجليزي هاتفياً أو مرافقاً حسب الباقة',
    ],
    excludedEn: [
      'International or domestic flights and government visa fees',
      'Medical clearances, medications, or nursing assistance',
      'Personal purchases and optional excursions',
    ],
    excludedAr: [
      'تذاكر الطيران ورسوم التأشيرة الحكومية',
      'التصاريح الطبية أو الأدوية أو الرعاية التمريضية',
      'المشتريات الشخصية والجولات الإضافية الاختيارية',
    ],
    itinerary: [
      {
        dayEn: 'Day 1',
        dayAr: 'اليوم الأول',
        titleEn: 'Private Transfer, Check-in & Slow Canal Cruise',
        titleAr: 'النقل الخاص والصعود للقارب والإبحار الهادئ',
        descEn: 'Relaxed morning transfer to the jetty, boarding around noon, gentle cruise past paddy fields and villages, freshly cooked lunch and dinner on board, and overnight stay anchored in calm waters.',
        descAr: 'انتقال مريح صباحاً إلى المرسى، الصعود ظهراً، إبحار هادئ وسط الحقول والقرى، غداء وعشاء طازجان على متن القارب، ومبيت في مياه ساكنة.',
      },
      {
        dayEn: 'Day 2',
        dayAr: 'اليوم الثاني',
        titleEn: 'Morning Cruise, Breakfast & Return Transfer',
        titleAr: 'رحلة الصباح والإفطار والعودة',
        descEn: 'Early morning views with tea and breakfast on deck, smooth checkout by late morning, and private AC transfer back to your hotel, hospital area, or airport.',
        descAr: 'إطلالة صباحية هادئة مع الإفطار على السطح، تسجيل المغادرة قبل الظهر، وعودة بسيارة خاصة مكيفة إلى الفندق أو منطقة المستشفى أو المطار.',
      },
    ],
    faqs: [
      {
        qEn: 'Is an overnight houseboat safe right after surgery?',
        qAr: 'هل الإقامة في القارب مناسبة مباشرة بعد الجراحة؟',
        aEn: 'Not immediately after major surgery. Always confirm fit-to-travel clearance with your hospital surgeon first. For guests who prefer ground-level comfort closer to emergency care, a lakeside resort in Kumarakom is a better option.',
        aAr: 'ليس مباشرة بعد الجراحات الكبرى. يجب الحصول على موافقة الطبيب الجراح أولاً. وللضيوف الذين يفضلون سهولة الحركة والقرب من الخدمات الطبية، يُعد المنتجع الأرضي في كوماراكوم خياراً أنسب.',
      },
      {
        qEn: 'How is pricing calculated?',
        qAr: 'كيف يتم تحديد السعر؟',
        aEn: 'Rates vary by travel season (peak winter vs. monsoon), boat category, number of bedrooms, and group size. We send a written custom proposal once you share your dates.',
        aAr: 'تختلف الأسعار حسب الموسم السياحي وفئة القارب وعدد الغرف وعدد المسافرين. نرسل لك عرضاً مكتوباً ومخصصاً فور تحديد التواريخ.',
      },
    ],
  },
  {
    slug: 'munnar',
    image: '/images/tours_munnar.png',
    tags: ['companions', 'recovery'],
    titleEn: 'High-Altitude Wellness Escape',
    titleAr: 'ملاذ تلال مونار الهادئ',
    locationEn: 'Munnar Hill Station',
    locationAr: 'تلال مونار',
    durationEn: '3 Days / 2 Nights',
    durationAr: '٣ أيام / ليلتان',
    summaryEn: 'Cool mountain air, tea estate bungalows, and unhurried scenic drives across Kerala’s misty Western Ghats.',
    summaryAr: 'هواء جبلي منعش وإقامة في أكواخ مزارع الشاي وجولات هادئة في مرتفعات غاتس الغربية.',
    descriptionEn:
      'Set around 1,600 metres above sea level, Munnar offers crisp temperatures and sweeping tea gardens—ideal for family companions looking for a restorative break or patients cleared for road travel in the hills. Every itinerary is paced softly with private AC transport and stops tailored to your comfort.',
    descriptionAr:
      'تقع مونار على ارتفاع نحو ١٦٠٠ متر فوق سطح البحر بأجوائها اللطيفة ومزارع الشاي الخضراء، وتُعد خياراً مثالياً للمرافقين أو المرضى الذين سمح لهم الطبيب بالسفر البري في المرتفعات، بإيقاع هادئ وسيارة خاصة مكيفة.',
    bestForEn: 'Family companions & guests cleared for hill travel',
    bestForAr: 'مرافقو المرضى والضيوف المسموح لهم بالسفر للمرتفعات',
    walkingLevelEn: 'Light to moderate (adjustable)',
    walkingLevelAr: 'خفيف إلى متوسط (قابل للتعديل حسب راحتك)',
    wheelchairEn: 'Scenic drives accessible; tea slopes uneven',
    wheelchairAr: 'الجولات بالسيارة مريحة؛ منحدرات الشاي غير مستوية',
    driveTimeEn: '3.5–4 hrs from Kochi (COK) · ~6.5 hrs from Calicut (CCJ)',
    driveTimeAr: '٣.٥–٤ ساعات من كوتشين (COK) · ~٦.٥ ساعة من كاليكوت (CCJ)',
    halalEn: 'Halal-friendly dining options pre-arranged at partner stays',
    halalAr: 'خيارات طعام حلال متاحة بالتنسيق المسبق مع الإقامة',
    safetyNoteEn:
      'Munnar sits at ~1,600m altitude and is reached via winding mountain roads. It is generally not recommended immediately after cardiac, spine, or respiratory procedures—check with your treating specialist first.',
    safetyNoteAr:
      'تقع مونار على ارتفاع ١٦٠٠ متر ويُصل إليها عبر طرق جبلية متعرجة؛ لذا لا يُنصح بها مباشرة بعد جراحات القلب أو العمود الفقري أو الجهاز التنفسي إلا بعد موافقة الطبيب المختص.',
    includedEn: [
      '2 nights in a selected tea-estate hotel or boutique resort',
      'Private AC vehicle and experienced hill driver for all 3 days',
      'Breakfast and optional spice/tea garden entry guidance',
      'Arabic/English coordinator phone support throughout',
    ],
    includedAr: [
      'ليلتان في فندق أو منتجع مختار وسط مزارع الشاي',
      'سيارة خاصة مكيفة مع سائق خبير بالطرق الجبلية لمدة ٣ أيام',
      'وجبة الإفطار وتنسيق زيارات حدائق الشاي والبهارات',
      'دعم منسق عربي/إنجليزي طوال الرحلة',
    ],
    excludedEn: [
      'Flights, visas, and travel insurance',
      'Park/museum entry tickets and optional spa sessions',
      'Lunches, dinners, and personal expenses unless quoted',
    ],
    excludedAr: [
      'تذاكر الطيران والتأشيرات والتأمين',
      'تذاكر دخول المنتزهات وجلسات السبا الاختيارية',
      'وجبات الغداء والعشاء والمصاريف الشخصية ما لم يُذكر خلاف ذلك',
    ],
    itinerary: [
      {
        dayEn: 'Day 1',
        dayAr: 'اليوم الأول',
        titleEn: 'Scenic Drive to Munnar & Tea Estate Check-in',
        titleAr: 'الطريق الجبلي إلى مونار وتسجيل الدخول',
        descEn: 'Unwind on a paced drive past waterfalls with rest breaks whenever needed. Check into your hill resort and enjoy a quiet evening overlooking tea valleys.',
        descAr: 'رحلة برية مريحة بمحاذاة الشلالات مع توقفات للاستراحة عند الحاجة، ثم تسجيل الدخول وأمسية هادئة بإطلالة على وديان الشاي.',
      },
      {
        dayEn: 'Day 2',
        dayAr: 'اليوم الثاني',
        titleEn: 'Tea Gardens, Viewpoints & Relaxed Afternoon',
        titleAr: 'حدائق الشاي والإطلالات وفترة استرخاء',
        descEn: 'Easy morning visits to tea viewpoints and Mattupetty Dam, returning by afternoon for rest, fresh mountain air, or optional resort massage (non-clinical).',
        descAr: 'زيارة صباحية خفيفة لإطلالات الشاي وسد ماتوبيتي، ثم العودة عصراً للاستراحة في الهواء الجبلي اللطيف أو جلسة استرخاء اختيارية.',
      },
      {
        dayEn: 'Day 3',
        dayAr: 'اليوم الثالث',
        titleEn: 'Unhurried Morning & Return Transfer',
        titleAr: 'صباح هادئ والعودة',
        descEn: 'Breakfast overlooking the mist, optional tea shop stop for authentic Kerala tea and spices, and private transfer back to Kochi or airport.',
        descAr: 'إفطار وسط الضباب، وتوقف اختياري لشراء شاي وبهارات كيرلا الأصلية، ثم العودة بسيارة خاصة إلى كوتشين أو المطار.',
      },
    ],
    faqs: [
      {
        qEn: 'Can cardiac or post-op patients visit Munnar?',
        qAr: 'هل يمكن لمرضى القلب أو ما بعد الجراحة زيارة مونار؟',
        aEn: 'Always ask your treating doctor before travelling to 1,600m altitude or taking a 4-hour winding drive. For early recovery, coastal Kochi or a lakeside stay near hospitals is generally easier.',
        aAr: 'استشر طبيبك المعالج قبل السفر لارتفاع ١٦٠٠ متر أو طريق جبلي لمدة ٤ ساعات. وفي مراحل التعافي المبكرة يُفضَّل البقاء قرب الساحل في كوتشين أو قرب المستشفيات.',
      },
    ],
  },
  {
    slug: 'kochi',
    image: '/images/tours_kochi.png',
    tags: ['easy', 'companions', 'recovery'],
    titleEn: 'Coastal Heritage & Sea Breeze',
    titleAr: 'تراث كوتشين ونسيم البحر',
    locationEn: 'Fort Kochi & Marari Beach',
    locationAr: 'فورت كوتشين وشاطئ ماراري',
    durationEn: 'Full Day / Overnight',
    durationAr: 'يوم كامل أو ليلة',
    summaryEn: 'A flat, wheelchair-friendly cultural outing around historic Fort Kochi, spice lanes, and calm Arabian Sea sunsets.',
    summaryAr: 'جولة ثقافية مريحة ومناسبة للكراسي المتحركة في فورت كوتشين التاريخية وأسواق البهارات وغروب بحر العرب.',
    descriptionEn:
      'Close to Kochi’s major JCI-accredited hospitals, this light coastal tour is the easiest outing for patients between follow-ups and for accompanying family members. Expect short drive times, minimal walking, accessible waterfront paths, and certified Halal seafood and dining options.',
    descriptionAr:
      'تُعد هذه الجولة الساحلية الخفيفة الأقرب إلى مستشفيات كوتشين المعتمدة، والأنسب للمرضى بين مواعيد المتابعة ولمرافقيهم، بمسافات قيادة قصيرة ومشي خفيف ومسارات ساحلية مهيأة مع خيارات طعام حلال.',
    bestForEn: 'Seniors, wheelchair users, companions & hospital-area breaks',
    bestForAr: 'كبار السن ومستخدمو الكراسي المتحركة والمرافقون',
    walkingLevelEn: 'Easy (flat waterfront & optional vehicle drops)',
    walkingLevelAr: 'سهل (واجهات مستوية وإمكانية التوصيل للباب)',
    wheelchairEn: 'Wheelchair-friendly routes & accessible dining',
    wheelchairAr: 'مسارات ومطاعم مناسبة للكراسي المتحركة',
    driveTimeEn: '45–60 mins from Kochi (COK) & major hospitals',
    driveTimeAr: '٤٥–٦٠ دقيقة من مطار كوتشين والمستشفيات الرئيسية',
    halalEn: 'Wide selection of Halal restaurants available',
    halalAr: 'تشكيلة واسعة من المطاعم الحلال المعتمدة',
    safetyNoteEn:
      'Because this tour stays close to Kochi hospitals, it is our most accessible option—still confirm with your doctor before outings if you are actively under inpatient or early post-op care.',
    safetyNoteAr:
      'لقربها من مستشفيات كوتشين، تُعد هذه الجولة الأكثر مرونة وأماناً في التنقل، مع ضرورة التأكد من الطبيب قبل الخروج خلال مراحل التعافي الأولى.',
    includedEn: [
      'Private AC vehicle with door-to-door pickup from your hotel or serviced apartment',
      'Local English/Arabic-speaking guide option coordinated upfront',
      'Flexible pacing with frequent seating and shaded breaks',
    ],
    includedAr: [
      'سيارة خاصة مكيفة مع توصيل من وإلى الفندق أو الشقة',
      'خيار مرافق أو مرشد يتحدث العربية/الإنجليزية يتحدد مسبقاً',
      'وتيرة مرنة مع فترات جلوس واستراحة مظللة',
    ],
    excludedEn: [
      'Meals, shopping, and personal expenses',
      'Museum or heritage site admission tickets',
    ],
    excludedAr: [
      'الوجبات والتسوق والمصاريف الشخصية',
      'تذاكر دخول المتاحف والمعالم التراثية',
    ],
    itinerary: [
      {
        dayEn: 'Morning',
        dayAr: 'صباحاً',
        titleEn: 'Fort Kochi Waterfront & Chinese Fishing Nets',
        titleAr: 'واجهة فورت كوتشين وشباك الصيد التاريخية',
        descEn: 'Relaxed coastal drive with shaded stops along the harbour promenade and historic colonial-era streets.',
        descAr: 'جولة ساحلية مريحة مع وقفات مظللة على الكورنيش والشوارع التراثية التاريخية.',
      },
      {
        dayEn: 'Afternoon / Evening',
        dayAr: 'عصراً / مساءً',
        titleEn: 'Spice Market Visit & Arabian Sea Sunset',
        titleAr: 'سوق البهارات وغروب بحر العرب',
        descEn: 'Browse heritage spice lanes or café stops at your pace, finishing with a calm sunset meal near the sea or optional overnight stay at Marari Beach.',
        descAr: 'زيارة هادئة لمتاجر البهارات والمقاهي حسب راحتك، وختام بعشاء هادئ عند الغروب مع إمكانية المبيت الاختياري في شاطئ ماراري.',
      },
    ],
    faqs: [
      {
        qEn: 'Is this tour suitable for someone using a wheelchair?',
        qAr: 'هل تناسب هذه الجولة مستخدمي الكراسي المتحركة؟',
        aEn: 'Yes. We plan flat drop-off points, accessible cafés, and avoid cobbled or steep alleys. Let us know ahead of time so we arrange an appropriate vehicle.',
        aAr: 'نعم. نختار نقاط نزول مستوية ومقاهي مهيأة ونتجنب الأزقة الوعرة. أخبرنا مسبقاً لتوفير السيارة المناسبة.',
      },
    ],
  },
  {
    slug: 'thekkady',
    image: '/images/tours_thekkady.png',
    tags: ['companions', 'recovery'],
    titleEn: 'Spice Forest & Wildlife Retreat',
    titleAr: 'غابات البهارات ومحمية تيكادي',
    locationEn: 'Thekkady / Periyar',
    locationAr: 'تيكادي / بيريار',
    durationEn: '3 Days / 2 Nights',
    durationAr: '٣ أيام / ليلتان',
    summaryEn: 'Quiet forest-edge stays, calm Periyar lake boat cruises, and aromatic cardamom and pepper farm visits.',
    summaryAr: 'إقامة هادئة على أطراف الغابة وجولة قارب في بحيرة بيريار وزيارة مزارع الهيل والفلفل.',
    descriptionEn:
      'Surrounded by the lush hills of the Periyar sanctuary, Thekkady offers families and recovering guests (once cleared for travel) a calm, green change of scenery with guided spice-garden walks, quiet lake boating, and comfortable forest-edge cottages arranged via licensed local partners.',
    descriptionAr:
      'تقع تيكادي وسط التلال الخضراء لمحمية بيريار، وتمنح العائلات والضيوف أجواء طبيعية هادئة مع جولات خفيفة في مزارع البهارات ورحلة قارب مريحة في البحيرة وإقامة منتقاة عبر شركائنا المرخصين.',
    bestForEn: 'Nature-loving families & companions during longer stays',
    bestForAr: 'العائلات المحبة للطبيعة والمرافقون في الإقامات الطويلة',
    walkingLevelEn: 'Light to moderate (boat & jeep options available)',
    walkingLevelAr: 'خفيف إلى متوسط (تتوفر خيارات القارب والجيب)',
    wheelchairEn: 'Partial (resort rooms & lake area accessible on request)',
    wheelchairAr: 'جزئي (تتوفر غرف ومنطقة بحيرة مهيأة عند الطلب)',
    driveTimeEn: '4–4.5 hrs from Kochi (COK)',
    driveTimeAr: '٤–٤.٥ ساعة من مطار كوتشين (COK)',
    halalEn: 'Halal meal options arranged with partner cottages',
    halalAr: 'خيارات طعام حلال بالتنسيق مع الفندق الشريك',
    safetyNoteEn:
      'Wildlife sanctuary excursions follow forest department rules and timings. Guests with limited mobility or recent surgery should confirm road travel suitability first.',
    safetyNoteAr:
      'تخضع جولات المحمية لأنظمة ومواعيد إدارة الغابات، ويُنصح بالتأكد من ملاءمة السفر البري مع الطبيب بعد أي عملية حديثة.',
    includedEn: [
      '2 nights in a forest-edge resort arranged with a licensed partner',
      'Private AC car and driver throughout the 3-day trip',
      'Breakfast and spice plantation tour coordination',
    ],
    includedAr: [
      'ليلتان في منتجع على أطراف الغابة عبر مشغل محلي مرخص',
      'سيارة خاصة مكيفة وسائق طوال الأيام الثلاثة',
      'الإفطار وتنسيق زيارة مزرعة البهارات',
    ],
    excludedEn: [
      'Forest department boat/safari tickets (paid locally or quoted separately)',
      'Lunches, dinners, flights, and personal expenses',
    ],
    excludedAr: [
      'تذاكر القارب أو السفاري الرسمية الصادرة عن إدارة الغابات',
      'الغداء والعشاء وتذاكر الطيران والمصاريف الشخصية',
    ],
    itinerary: [
      {
        dayEn: 'Day 1',
        dayAr: 'اليوم الأول',
        titleEn: 'Transfer to Thekkady & Quiet Forest Check-in',
        titleAr: 'الوصول إلى تيكادي وتسجيل الدخول',
        descEn: 'Private drive from Kochi through spice country, arrival by afternoon, and restful evening amidst cool greenery.',
        descAr: 'رحلة خاصة من كوتشين وسط مزارع التوابل، والوصول عصراً لأمسية هادئة بين الطبيعة الخضراء.',
      },
      {
        dayEn: 'Day 2',
        dayAr: 'اليوم الثاني',
        titleEn: 'Periyar Lake Cruise & Spice Farm Walk',
        titleAr: 'رحلة بحيرة بيريار ومزرعة البهارات',
        descEn: 'Gentle morning boat ride on Periyar Lake followed by an aromatic, unhurried spice garden visit showcasing cardamom, pepper, and cinnamon.',
        descAr: 'جولة قارب صباحية هادئة في بحيرة بيريار تليها زيارة مريحة لمزرعة الهيل والفلفل والقرفة.',
      },
      {
        dayEn: 'Day 3',
        dayAr: 'اليوم الثالث',
        titleEn: 'Breakfast & Return Transfer',
        titleAr: 'الإفطار والعودة',
        descEn: 'Slow morning breakfast and private transfer back to Kochi, Alleppey, or the airport.',
        descAr: 'إفطار صباحي هادئ ثم العودة بسيارة خاصة إلى كوتشين أو ألباي أو المطار.',
      },
    ],
    faqs: [
      {
        qEn: 'Are wildlife sightings guaranteed?',
        qAr: 'هل مشاهدة الحيوانات البرية مضمونة؟',
        aEn: 'Periyar is a natural sanctuary, so wildlife sightings depend on season and weather—the lake cruise and spice forest scenery are rewarding year-round.',
        aAr: 'بيريار محمية طبيعية مفتوحة، لذا تعتمد المشاهدات على الموسم والطقس، وتبقى رحلة البحيرة ومزارع البهارات ممتعة طوال العام.',
      },
    ],
  },
  {
    slug: 'wayanad',
    image: '/images/tours_wayanad.png',
    tags: ['companions'],
    titleEn: 'Wayanad Nature & Relaxation Retreat',
    titleAr: 'ملاذ الطبيعة والهدوء في واياناد',
    locationEn: 'Wayanad Highlands',
    locationAr: 'مرتفعات واياناد',
    durationEn: '3 Days / 2 Nights',
    durationAr: '٣ أيام / ليلتان',
    summaryEn: 'Lush forest lodges, coffee plantations, and calm highland mornings just 2.5 hours from Calicut hospitals and CCJ airport.',
    summaryAr: 'أكواخ غابية هادئة ومزارع قهوة وأجواء جبلية لطيفة على بُعد ساعتين ونصف من كاليكوت ومطارها.',
    descriptionEn:
      'Located closest to Calicut’s major hospitals (Meitra, Aster MIMS, Baby Memorial) and Kottakkal, Wayanad is ideal for family companions or guests looking for a peaceful nature break and deep rest in eco-friendly forest lodges. This is a leisure and relaxation retreat—not clinical mental-health treatment.',
    descriptionAr:
      'تُعد واياناد الأقرب إلى مستشفيات كاليكوت وكوتاكال، مما يجعلها خياراً رائعاً للمرافقين أو الضيوف الباحثين عن استراحة طبيعية هادئة في منتجعات الغابات. هذه رحلة استجمام واسترخاء وليست علاجاً طبياً نفسياً.',
    bestForEn: 'Companions & families near Calicut / Kottakkal seeking quiet nature',
    bestForAr: 'المرافقون والعائلات القريبون من كاليكوت وكوتاكال الباحثون عن الهدوء',
    walkingLevelEn: 'Light to moderate (trail walks optional)',
    walkingLevelAr: 'خفيف إلى متوسط (جولات المشي اختيارية)',
    wheelchairEn: 'Limited on hillside estates; ground-floor resort suites available',
    wheelchairAr: 'محدود في المرتفعات؛ تتوفر أجنحة أرضية عند الطلب',
    driveTimeEn: '2.5–3 hrs from Calicut (CCJ) & Kozhikode hospitals',
    driveTimeAr: '٢.٥–٣ ساعات من مطار كاليكوت ومستشفيات كوزيكود',
    halalEn: 'Certified Halal meals readily available across Wayanad',
    halalAr: 'وجبات حلال معتمدة متوفرة بسهولة في واياناد',
    safetyNoteEn:
      'This is a relaxation and nature retreat, not a substitute for professional mental-health or medical treatment. Confirm hill-road travel with your doctor after surgery.',
    safetyNoteAr:
      'تُعد هذه الرحلة للاستجمام والهدوء وليست بديلاً عن العلاج النفسي أو الطبي المتخصص. استشر طبيبك قبل السفر عبر الطرق الجبلية بعد الجراحة.',
    includedEn: [
      '2 nights in a curated forest or coffee-estate lodge',
      'Private AC vehicle and driver from Calicut or Kottakkal',
      'Breakfast and optional gentle morning nature walk guidance',
    ],
    includedAr: [
      'ليلتان في منتجع غابي أو وسط مزارع القهوة',
      'سيارة خاصة مكيفة مع سائق من كاليكوت أو كوتاكال',
      'الإفطار وتنسيق جولة طبيعة صباحية اختيارية',
    ],
    excludedEn: [
      'Park/viewpoint admission fees, flights, and visas',
      'Lunches, dinners, and personal purchases',
    ],
    excludedAr: [
      'رسوم دخول المنتزهات وتذاكر الطيران والتأشيرات',
      'الغداء والعشاء والمشتريات الشخصية',
    ],
    itinerary: [
      {
        dayEn: 'Day 1',
        dayAr: 'اليوم الأول',
        titleEn: 'Calicut Ghat Drive & Lodge Check-in',
        titleAr: 'الصعود من كاليكوت وتسجيل الدخول',
        descEn: 'Scenic drive up the forested Wayanad hills with rest stops, arriving for a quiet afternoon surrounded by mist and coffee estates.',
        descAr: 'رحلة برية عبر غابات واياناد مع استراحات، والوصول لقضاء عصر هادئ وسط الضباب ومزارع القهوة.',
      },
      {
        dayEn: 'Day 2',
        dayAr: 'اليوم الثاني',
        titleEn: 'Quiet Nature, Lake Visit & Coffee Tasting',
        titleAr: 'الطبيعة الهادئة وزيارة البحيرة والقهوة',
        descEn: 'Gentle pace covering Pookode Lake or Banasura viewpoints, optional forest-edge rest, and local Malabar spice & coffee sampling.',
        descAr: 'جولة مريحة حول بحيرة بوكود أو إطلالات باناسورا مع وقت كافٍ للراحة وتذوق القهوة والبهارات المحلية.',
      },
      {
        dayEn: 'Day 3',
        dayAr: 'اليوم الثالث',
        titleEn: 'Morning Rest & Return to Calicut',
        titleAr: 'صباح مريح والعودة إلى كاليكوت',
        descEn: 'Unhurried breakfast and private transfer back down to Calicut hospitals, Kottakkal, or CCJ airport.',
        descAr: 'إفطار هادئ ثم العودة بسيارة خاصة إلى مستشفيات كاليكوت أو كوتاكال أو المطار.',
      },
    ],
    faqs: [
      {
        qEn: 'How close is Wayanad to Calicut hospitals?',
        qAr: 'ما مدى قرب واياناد من مستشفيات كاليكوت؟',
        aEn: 'About 2.5 to 3 hours by private car, making it our closest highland getaway for families staying in Kozhikode or Kottakkal.',
        aAr: 'نحو ٢.٥ إلى ٣ ساعات بالسيارة الخاصة، وهي أقرب وجهة جبلية هادئة للعائلات المقيمة في كوزيكود أو كوتاكال.',
      },
    ],
  },
  {
    slug: 'varkala',
    image: '/images/tours_varkala.png',
    tags: ['companions', 'recovery'],
    titleEn: 'Varkala Cliff & Sea Breeze Stay',
    titleAr: 'إقامة جرف فاركالا ونسيم البحر',
    locationEn: 'Varkala, South Kerala',
    locationAr: 'فاركالا، جنوب كيرلا',
    durationEn: '4 Days / 3 Nights',
    durationAr: '٤ أيام / ٣ ليالٍ',
    summaryEn: 'Relaxed cliffside ocean views, gentle morning yoga sessions, and quiet evenings overlooking the Arabian Sea.',
    summaryAr: 'إطلالات ساحلية هادئة من أعلى الجرف وجلسات يوغا خفيفة وأمسيات مريحة أمام بحر العرب.',
    descriptionEn:
      'Set above the Arabian Sea in southern Kerala, Varkala combines calm coastal vistas, optional yoga sessions, and quiet boutique resorts arranged via licensed hospitality partners. Ideal for companions or fully cleared guests seeking sea air and slow days.',
    descriptionAr:
      'تجمع فاركالا في جنوب كيرلا بين الإطلالات البحرية الهادئة وجلسات اليوغا الاختيارية والمنتجعات المريحة بالتنسيق مع شركائنا المرخصين، وتناسب المرافقين أو الضيوف بعد إتمام فترة التعافي.',
    bestForEn: 'Companions & fully cleared guests seeking quiet coastal air',
    bestForAr: 'المرافقون والضيوف المسموح لهم بالسفر الباحثون عن أجواء البحر',
    walkingLevelEn: 'Moderate (cliff paths include stairs)',
    walkingLevelAr: 'متوسط (ممرات الجرف تتضمن درجات)',
    wheelchairEn: 'Limited access to beach level; cliff-top sea-view rooms preferred',
    wheelchairAr: 'وصول محدود للشاطئ؛ يُفضَّل اختيار غرف علوية مطلة على البحر',
    driveTimeEn: '1–1.5 hrs from Trivandrum (TRV) · ~4 hrs from Kochi (COK)',
    driveTimeAr: '١–١.٥ ساعة من مطار تريفاندروم (TRV) · ~٤ ساعات من كوتشين (COK)',
    halalEn: 'Halal-friendly dining coordinated with partner stays',
    halalAr: 'خيارات طعام حلال بالتنسيق مع الفندق الشريك',
    safetyNoteEn:
      'The cliffside includes stairs leading down to the beach. For safety, sea swimming and steep stairs are not recommended after recent surgery or for guests with balance/mobility limits.',
    safetyNoteAr:
      'يحتوي الجرف على درجات للنزول نحو الشاطئ، ولا يُنصح بالسباحة في البحر أو صعود الدرج بعد العمليات الحديثة أو لمن يعانون صعوبة في الحركة والتوازن.',
    includedEn: [
      '3 nights in a sea-view cliff resort arranged with a licensed partner',
      'Private AC transfer from Trivandrum (TRV) or Kochi (COK)',
      'Breakfast and optional gentle yoga session coordination',
    ],
    includedAr: [
      '٣ ليالٍ في منتجع مطل على البحر عبر شريك مرخص',
      'نقل خاص مكيّف من مطار تريفاندروم أو كوتشين',
      'الإفطار وتنسيق جلسات يوغا خفيفة اختيارية',
    ],
    excludedEn: [
      'Clinical Ayurveda treatments (booked directly with licensed centres)',
      'Flights, visas, lunches, dinners, and personal expenses',
    ],
    excludedAr: [
      'العلاجات السريرية للأيورفيدا (تُحجز مباشرة لدى المراكز المرخصة)',
      'تذاكر الطيران والتأشيرات والغداء والعشاء والمصاريف الشخصية',
    ],
    itinerary: [
      {
        dayEn: 'Day 1',
        dayAr: 'اليوم الأول',
        titleEn: 'Coastal Arrival & Ocean-View Check-in',
        titleAr: 'الوصول الساحلي وتسجيل الدخول',
        descEn: 'Private transfer to Varkala, relaxed check-in, and peaceful sunset views from the cliff terrace.',
        descAr: 'انتقال خاص إلى فاركالا وتسجيل الدخول ثم الاستمتاع بغروب هادئ من شرفة المنتجع.',
      },
      {
        dayEn: 'Days 2–3',
        dayAr: 'اليومان ٢–٣',
        titleEn: 'Slow Coastal Days & Optional Yoga',
        titleAr: 'أيام ساحلية هادئة ويوغا اختيارية',
        descEn: 'Unhurried mornings with optional gentle yoga or seated meditation, quiet reading hours, and calm seaside dining.',
        descAr: 'صباح هادئ مع يوغا خفيفة اختيارية أو تأمل مريح ووقت للاستجمام وعشاء مطل على البحر.',
      },
      {
        dayEn: 'Day 4',
        dayAr: 'اليوم الرابع',
        titleEn: 'Breakfast & Departure Transfer',
        titleAr: 'الإفطار والمغادرة',
        descEn: 'Final ocean-view breakfast and private AC transfer back to Trivandrum or Kochi.',
        descAr: 'إفطار أخير أمام البحر ثم توصيل خاص إلى مطار تريفاندروم أو كوتشين.',
      },
    ],
    faqs: [
      {
        qEn: 'Can older guests enjoy Varkala without climbing cliff stairs?',
        qAr: 'هل تناسب فاركالا كبار السن دون استخدام درجات الجرف؟',
        aEn: 'Yes—many cliff-top resorts offer flat garden lawns, pool decks, and direct sea-view seating right outside the room so guests never have to climb down to the beach.',
        aAr: 'نعم، توفر عدة منتجعات أعلى الجرف حدائق مستوية ومقاعد مطلة مباشرة على البحر دون الحاجة للنزول إلى الشاطئ.',
      },
    ],
  },
  {
    slug: 'circuit',
    featured: true,
    image: '/images/tours_circuit.png',
    tags: ['companions', 'recovery'],
    titleEn: 'Full Kerala Healing Circuit',
    titleAr: 'جولة كيرلا الشاملة للاسترخاء والتعافي',
    locationEn: 'Kochi → Munnar → Thekkady → Alleppey',
    locationAr: 'كوتشين ← مونار ← تيكادي ← ألباي',
    durationEn: '8 Days / 7 Nights',
    durationAr: '٨ أيام / ٧ ليالٍ',
    summaryEn: 'Our flagship private 8-day journey pairing coastal culture, misty tea hills, spice forests, and calm backwaters.',
    summaryAr: 'رحلتنا الخاصة الممتدة لثمانية أيام عبر ساحل كوتشين وتلال مونار وغابات تيكادي ومياه ألباي الهادئة.',
    descriptionEn:
      'Designed for families wishing to turn a longer Kerala trip into an unhurried private journey after treatment clearance (or before care begins). Coordinated with licensed Kerala tour operators, every transfer, hotel, Halal dining preference, and rest day is planned around your family’s pace.',
    descriptionAr:
      'مصممة للعائلات الراغبة في الجمع بين رحلة كيرلا وجولة خاصة هادئة قبل العلاج أو بعد موافقة الطبيب بعد التعافي، بالتنسيق مع منظمي رحلات مرخصين في كيرلا مع مراعاة الخيارات الحلال ووتيرة عائلتك.',
    bestForEn: 'Extended family trips, companions & cleared post-treatment stays',
    bestForAr: 'رحلات العائلات الممتدة والمرافقين وبعد موافقة الطبيب',
    walkingLevelEn: 'Easy to moderate (fully customisable pace)',
    walkingLevelAr: 'سهل إلى متوسط (قابل للتخصيص بالكامل)',
    wheelchairEn: 'Custom route options available on request',
    wheelchairAr: 'مسارات مخصصة متاحة عند الطلب المسبق',
    driveTimeEn: 'Private AC chauffeur throughout (2–4 hrs max per leg)',
    driveTimeAr: 'سيارة خاصة مع سائق طوال الرحلة (٢–٤ ساعات كحد أقصى لكل مرحلة)',
    halalEn: 'Halal-friendly dining pre-arranged at every stop',
    halalAr: 'خيارات طعام حلال بالتنسيق المسبق في كل محطة',
    safetyNoteEn:
      'Because this circuit includes Munnar (~1,600m) and multi-city road travel, patients should only book it after full medical clearance. We can replace hill stops with coastal or lakeside resorts if preferred.',
    safetyNoteAr:
      'نظراً لتضمن الجولة مرتفعات مونار وتنقلات بين عدة مدن، يجب على المرضى عدم حجزها إلا بعد موافقة الطبيب التامة. ويمكن استبدال المرتفعات بمنتجعات ساحلية هادئة عند الرغبة.',
    includedEn: [
      '7 nights in curated hotels/resorts + 1-night private AC houseboat option',
      'Private AC vehicle and dedicated driver for all 8 days',
      'Daily breakfast & upfront Arabic/English coordinator support',
      'Tailored pacing and rest breaks for seniors and families',
    ],
    includedAr: [
      '٧ ليالٍ في فنادق ومنتجعات منتقاة مع خيار ليلة في قارب تقليدي مكيّف',
      'سيارة خاصة مكيفة مع سائق مخصص لمدة ٨ أيام',
      'الإفطار اليومي ودعم منسق عربي/إنجليزي',
      'تخصيص الوتيرة وفترات الراحة بما يناسب كبار السن والعائلات',
    ],
    excludedEn: [
      'International flights, visas, and travel/medical insurance',
      'Park/museum tickets, optional Ayurveda therapies, and unquoted meals',
    ],
    excludedAr: [
      'تذاكر الطيران الدولية والتأشيرات والتأمين',
      'تذاكر دخول المنتزهات وجلسات الأيورفيدا الاختيارية والوجبات غير المذكورة',
    ],
    itinerary: [
      {
        dayEn: 'Days 1–2',
        dayAr: 'اليومان ١–٢',
        titleEn: 'Kochi Coast & Heritage',
        titleAr: 'ساحل وتراث كوتشين',
        descEn: 'Easy arrival, rest day, and gentle wheelchair-friendly outing around Fort Kochi waterfront and spice markets.',
        descAr: 'وصول مريح ويوم استراحة وجولة خفيفة مناسبة للكراسي المتحركة في واجهة فورت كوتشين.',
      },
      {
        dayEn: 'Days 3–4',
        dayAr: 'اليومان ٣–٤',
        titleEn: 'Munnar Tea Valleys',
        titleAr: 'وديان الشاي في مونار',
        descEn: 'Scenic drive into the cool hills with boutique tea-estate stay and relaxed sightseeing stops.',
        descAr: 'رحلة جبلية إلى الهواء المنعش وإقامة وسط مزارع الشاي مع توقفات مريحة.',
      },
      {
        dayEn: 'Days 5–6',
        dayAr: 'اليومان ٥–٦',
        titleEn: 'Thekkady Spice Forests',
        titleAr: 'غابات البهارات في تيكادي',
        descEn: 'Forest-edge cottage stay, calm Periyar lake boat ride, and aromatic spice farm tour.',
        descAr: 'إقامة على أطراف الغابة وجولة قارب في بحيرة بيريار وزيارة مزارع البهارات.',
      },
      {
        dayEn: 'Days 7–8',
        dayAr: 'اليومان ٧–٨',
        titleEn: 'Alleppey Backwaters & Departure',
        titleAr: 'مياه ألباي الهادئة والمغادرة',
        descEn: 'Overnight private AC houseboat (or lakeside resort) followed by private transfer back to Kochi airport (COK).',
        descAr: 'مبيت في قارب خاص مكيّف (أو منتجع على البحيرة) ثم توصيل خاص إلى مطار كوتشين (COK).',
      },
    ],
    faqs: [
      {
        qEn: 'Can we shorten or customise this 8-day circuit?',
        qAr: 'هل يمكن تقصير الجولة أو تعديل محطاتها؟',
        aEn: 'Yes—every circuit is tailored to your hospital schedule, flight dates, mobility needs, and preferred hotel tier. Send your dates for a custom written proposal.',
        aAr: 'نعم، تُخصَّص كل جولة وفق جدول المستشفى وتواريخ الطيران واحتياجات الحركة وفئة الفنادق. أرسل تواريخك لنرسل لك عرضاً مكتوباً مخصصاً.',
      },
    ],
  },
];

export function getTourBySlug(slug: string): KeralaTour | undefined {
  return KERALA_TOURS.find((t) => t.slug === slug);
}

export function getAllTourSlugs(): string[] {
  return KERALA_TOURS.map((t) => t.slug);
}
