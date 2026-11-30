// ShosshoSathi AI (Krishi AI) - Structured Sample & Demonstration Datasets
// Note: Embedded as a JS module so index.html runs cleanly offline via file:// without CORS errors.

window.KRISHI_DATA = {
  defaultProfile: {
    farmId: 'KR-BD-2026-0418',
    name: 'মোঃ রফিকুল ইসলাম',
    nameEn: 'Md. Rafiqul Islam',
    district: 'Bogura',
    upazila: 'Sherpur',
    village: 'Mirzapur',
    farmSize: 2.5,
    riceVariety: 'BRRI Dhan 28',
    plantingDate: '2026-10-15',
    language: 'bn',
    avatarDataUrl: ''
  },

  districts: [
    { id: 'Bogura', bn: 'বগুড়া', en: 'Bogura', upazilas: ['Sherpur', 'Shibganj', 'Bogura Sadar', 'Sariakandi'] },
    { id: 'Dinajpur', bn: 'দিনাজপুর', en: 'Dinajpur', upazilas: ['Birampur', 'Dinajpur Sadar', 'Parbatipur', 'Chirirbandar'] },
    { id: 'Rajshahi', bn: 'রাজশাহী', en: 'Rajshahi', upazilas: ['Tanore', 'Paba', 'Godagari', 'Bagmara'] },
    { id: 'Rangpur', bn: 'রংপুর', en: 'Rangpur', upazilas: ['Mithapukur', 'Pirganj', 'Rangpur Sadar', 'Badarganj'] },
    { id: 'Mymensingh', bn: 'ময়মনসিংহ', en: 'Mymensingh', upazilas: ['Trishal', 'Phulpur', 'Mymensingh Sadar', 'Gafargaon'] },
    { id: 'Sylhet', bn: 'সিলেট', en: 'Sylhet', upazilas: ['Golapganj', 'Beanibazar', 'Sylhet Sadar', 'Jaintiapur'] },
    { id: 'Comilla', bn: 'কুমিল্লা', en: 'Comilla', upazilas: ['Daudkandi', 'Chandina', 'Laksam', 'Comilla Sadar'] },
    { id: 'Jessore', bn: 'যশোর', en: 'Jessore', upazilas: ['Jhikargachha', 'Monirampur', 'Jessore Sadar', 'Keshabpur'] }
  ],

  varieties: [
    { id: 'BRRI Dhan 28', bn: 'ব্রি ধান ২৮', en: 'BRRI Dhan 28', durationDays: 140 },
    { id: 'BRRI Dhan 29', bn: 'ব্রি ধান ২৯', en: 'BRRI Dhan 29', durationDays: 160 },
    { id: 'BRRI Dhan 49', bn: 'ব্রি ধান ৪৯', en: 'BRRI Dhan 49', durationDays: 135 },
    { id: 'BRRI Dhan 89', bn: 'ব্রি ধান ৮৯', en: 'BRRI Dhan 89', durationDays: 156 },
    { id: 'Miniket', bn: 'মিনিকেট', en: 'Miniket', durationDays: 145 },
    { id: 'Najirshail', bn: 'নাজিরশাইল', en: 'Najirshail', durationDays: 150 }
  ],

  weatherDemo: {
    tempC: 26,
    humidity: 74,
    rainChance: 35,
    windKmh: 11,
    conditionBn: 'আংশিক মেঘলা, মৃদু বাতাস',
    conditionEn: 'Partly Cloudy, Light Breeze',
    forecast: [
      { dayBn: 'আজ', dayEn: 'Today', icon: '⛅', temp: '26°C', rain: '35%' },
      { dayBn: 'আগামীকাল', dayEn: 'Tomorrow', icon: '🌤️', temp: '28°C', rain: '15%' },
      { dayBn: 'পরশু', dayEn: 'Day After', icon: '🌦️', temp: '25°C', rain: '55%' }
    ]
  },

  doctorPresets: {
    blast: {
      id: 'blast',
      severity: 'warning',
      confidence: 87,
      nameBn: 'ধানের পাতা ব্লাস্ট রোগ (সম্ভাব্য)',
      nameEn: 'Rice Leaf Blast (Possible)',
      symptomsBn: [
        'পাতায় মাঝখানে ধূসর-সাদা ও কিনারায় বাদামি রঙের চোখের মতো (ডায়মন্ড আকৃতির) দাগ।',
        'দাগগুলো একত্রিত হয়ে পাতার বড় অংশ শুকিয়ে যেতে পারে।',
        'শিশির ও উচ্চ আর্দ্রতায় দ্রুত ছড়ানোর প্রবণতা।'
      ],
      symptomsEn: [
        'Spindle- or diamond-shaped spots with gray centers and dark brown borders on leaves.',
        'Multiple lesions can merge, causing leaf drying under high humidity.',
        'More common during cool mornings with heavy dew.'
      ],
      stepsBn: [
        'জমিতে অতিরিক্ত ইউরিয়া সার দেওয়া সাময়িকভাবে বন্ধ রাখুন।',
        'জমিতে ২–৩ ইঞ্চি পরিষ্কার পানি ধরে রাখার চেষ্টা করুন।',
        'জমির আইল ও আগাছা পরিষ্কার রাখুন যাতে বাতাস চলাচল করতে পারে।',
        'রোগের তীব্রতা বাড়লে কৃষি কর্মকর্তার পরামর্শে অনুমোদিত ছত্রাকনাশক ব্যবহার করুন।'
      ],
      stepsEn: [
        'Pause excess nitrogen (urea) top-dressing temporarily.',
        'Maintain 2–3 inches of standing water to reduce plant stress.',
        'Keep field bunds weed-free to improve airflow.',
        'If spreading rapidly, consult an officer before applying a recommended fungicide.'
      ],
      expertBn: 'এটি সিমুলেটেড ফলাফল। নিশ্চিত হতে আক্রান্ত পাতার নমুনা নিয়ে আপনার ইউনিয়নের উপসহকারী কৃষি কর্মকর্তা (SAAO)-এর সাথে যোগাযোগ করুন অথবা কৃষি কল সেন্টার ১৬১২৩-এ কল করুন।',
      expertEn: 'This is a simulated result. Please bring a leaf sample to your local Sub-Assistant Agriculture Officer (SAAO) or call Krishi Call Center (16123) to confirm.'
    },
    nitrogen_def: {
      id: 'nitrogen_def',
      severity: 'caution',
      confidence: 89,
      nameBn: 'নাইট্রোজেনের ঘাটতি / পাতা হলুদ হওয়া (সম্ভাব্য)',
      nameEn: 'Nitrogen Deficiency / Leaf Yellowing (Possible)',
      symptomsBn: [
        'গাছের নিচের দিকের পুরনো পাতাগুলো সমানভাবে হালকা সবুজ বা হলুদ হয়ে যাওয়া।',
        'কুশি বের হওয়ার হার কিছুটা কমে যাওয়া।',
        'পাতায় কোনো স্পষ্ট বাদামি বা ডায়মন্ড দাগ না থাকা।'
      ],
      symptomsEn: [
        'Uniform pale green to yellowish discoloration starting on older lower leaves.',
        'Reduced tillering vigor compared to healthy green patches.',
        'No distinct diamond-shaped lesions or necrotic spots.'
      ],
      stepsBn: [
        'লিফ কালার চার্ট (LCC) ব্যবহার করে পাতার রঙ যাচাই করুন।',
        'চারা রোপণের বয়স অনুযায়ী কিস্তিতে পরিমাণমতো ইউরিয়া উপরি প্রয়োগ করুন।',
        'সার প্রয়োগের আগে জমিতে অতিরিক্ত পানি থাকলে কমিয়ে ছিপি-ভেজা অবস্থায় আনুন।'
      ],
      stepsEn: [
        'Check leaf greenness using a Leaf Color Chart (LCC).',
        'Apply split-dose urea top-dressing matched to the crop growth stage.',
        'Drain excess standing water to moist soil before top-dressing fertilizer.'
      ],
      expertBn: 'পাতার হলুদ ভাব কখনো ভাইরাস বা জলাবদ্ধতার কারণেও হতে পারে। সার প্রয়োগের আগে স্থানীয় কৃষি পরামর্শকের সাথে মিলিয়ে নিন।',
      expertEn: 'Leaf yellowing can also stem from waterlogging or viral issues. Confirm with your local extension advisor before adjusting fertilizer doses.'
    },
    healthy: {
      id: 'healthy',
      severity: 'good',
      confidence: 94,
      nameBn: 'সুস্থ ধান পাতা (স্বাভাবিক অবস্থা)',
      nameEn: 'Healthy Rice Leaf (Normal Condition)',
      symptomsBn: [
        'পাতার রঙ গাঢ় ও উজ্জ্বল সবুজ।',
        'কোনো ছত্রাকজনিত দাগ, পোকায় কাটা ক্ষত বা শুকিয়ে যাওয়ার লক্ষণ নেই।',
        'পাতার গঠন ও শিরাবিন্যাস স্বাভাবিক।'
      ],
      symptomsEn: [
        'Vibrant, uniform green leaf coloration.',
        'No visible fungal lesions, pest chewing marks, or tip drying.',
        'Normal leaf blade structure and turgor.'
      ],
      stepsBn: [
        'নিয়মিত সাপ্তাহিক মাঠ পরিদর্শন চালিয়ে যান।',
        'সুষম সার ও পর্যায়ক্রমিক ভেজানো ও শুকানো (AWD) সেচ পদ্ধতি অনুসরণ করুন।',
        'পোকার আক্রমণ রোধে জমিতে ডালপালা পুঁতে পাখি বসার ব্যবস্থা (পার্চিং) রাখুন।'
      ],
      stepsEn: [
        'Continue weekly field scouting across different corners of the plot.',
        'Follow balanced fertilization and Alternate Wetting and Drying (AWD) irrigation.',
        'Maintain bird perching sticks in the field for natural pest control.'
      ],
      expertBn: 'বর্তমানে পাতা সুস্থ দেখাচ্ছে। তবুও আবহাওয়া পরিবর্তনের সময় নিয়মিত নজরদারি বজায় রাখুন।',
      expertEn: 'Leaf appears healthy right now. Continue routine scouting, especially after sudden weather or humidity shifts.'
    }
  },

  defaultCalendarTasks: [
    {
      id: 't1',
      titleBn: 'দ্বিতীয় কিস্তি ইউরিয়া সার প্রয়োগ (কুশি পর্যায়)',
      titleEn: '2nd Urea Top-Dressing (Tillering Stage)',
      category: 'fertilizer',
      date: '2026-11-28',
      completed: true,
      noteBn: 'বিঘাপ্রতি ৮–১০ কেজি ইউরিয়া ছিপি-ভেজা মাটিতে প্রয়োগ',
      noteEn: 'Apply 8–10 kg urea per bigha on moist soil'
    },
    {
      id: 't2',
      titleBn: 'জমির সেচ ও পানির স্তর পরীক্ষা (AWD পদ্ধতি)',
      titleEn: 'Check Irrigation & Water Level (AWD Method)',
      category: 'irrigation',
      date: '2026-12-01',
      completed: false,
      noteBn: 'পানির স্তর ১৫ সেমি নিচে নামলে পুনরায় ২–৩ ইঞ্চি সেচ দিন',
      noteEn: 'Irrigate 2–3 inches when water table drops 15 cm below surface'
    },
    {
      id: 't3',
      titleBn: 'হাত দিয়ে অথবা নিড়ানি যন্ত্রে আগাছা পরিষ্কার',
      titleEn: 'Manual or Weeder Weed Management',
      category: 'weed',
      date: '2026-12-03',
      completed: false,
      noteBn: 'কাইচ থোড় আসার আগে জমির আগাছা মুক্ত রাখুন',
      noteEn: 'Clear weeds before panicle initiation stage'
    },
    {
      id: 't4',
      titleBn: 'পাতার রঙ ও ব্লাস্ট/পোকার লক্ষণ পরিদর্শন',
      titleEn: 'Scout Leaves for Blast & Stem Borer Signs',
      category: 'inspection',
      date: '2026-12-05',
      completed: false,
      noteBn: 'সকালবেলা জমির চার কোণা ও মাঝখান থেকে পাতা পরীক্ষা করুন',
      noteEn: 'Inspect leaves from 4 corners and center in the morning'
    },
    {
      id: 't5',
      titleBn: 'পটাশ (এমওপি) ও শেষ কিস্তি সার প্রস্তুতি',
      titleEn: 'Prepare Final Potash (MoP) & Top-Dress',
      category: 'fertilizer',
      date: '2026-12-12',
      completed: false,
      noteBn: 'থোড় বের হওয়ার আগে কৃষি কর্মকর্তার পরামর্শে সার দিন',
      noteEn: 'Apply before booting stage per local extension guidance'
    },
    {
      id: 't6',
      titleBn: 'ফসল কাটার আগে মাড়াই ও শুকানোর প্রস্তুতি',
      titleEn: 'Pre-Harvest Threshing & Drying Prep',
      category: 'harvest',
      date: '2026-12-22',
      completed: false,
      noteBn: 'ধান ৮০% পাকলে কাটার জন্য কাস্তে, ত্রিপল ও বস্তা প্রস্তুত রাখুন',
      noteEn: 'Prepare tarps, bags, and sickles for 80% golden grain stage'
    }
  ],

  marketRecords: [
    {
      id: 'm1',
      variety: 'BRRI Dhan 28',
      varietyBn: 'ব্রি ধান ২৮',
      district: 'Bogura',
      districtBn: 'বগুড়া',
      market: 'Sherpur Bazar',
      marketBn: 'শেরপুর বাজার',
      priceMaund: 1320,
      trend: 'up',
      changePct: '+2.3%',
      history7d: [1280, 1290, 1295, 1300, 1310, 1315, 1320],
      history30d: [1240, 1255, 1270, 1285, 1295, 1310, 1320],
      history90d: [1190, 1210, 1230, 1250, 1275, 1300, 1320]
    },
    {
      id: 'm2',
      variety: 'BRRI Dhan 29',
      varietyBn: 'ব্রি ধান ২৯',
      district: 'Dinajpur',
      districtBn: 'দিনাজপুর',
      market: 'Pulhat Bazar',
      marketBn: 'পুলহাট বাজার',
      priceMaund: 1290,
      trend: 'stable',
      changePct: '0.0%',
      history7d: [1285, 1290, 1288, 1290, 1292, 1290, 1290],
      history30d: [1270, 1275, 1280, 1285, 1290, 1288, 1290],
      history90d: [1220, 1240, 1260, 1275, 1285, 1288, 1290]
    },
    {
      id: 'm3',
      variety: 'Miniket',
      varietyBn: 'মিনিকেট',
      district: 'Rajshahi',
      districtBn: 'রাজশাহী',
      market: 'Naohata Bazar',
      marketBn: 'নওহাটা বাজার',
      priceMaund: 1480,
      trend: 'up',
      changePct: '+3.5%',
      history7d: [1420, 1430, 1445, 1450, 1465, 1470, 1480],
      history30d: [1390, 1410, 1425, 1440, 1455, 1470, 1480],
      history90d: [1340, 1365, 1390, 1415, 1440, 1460, 1480]
    },
    {
      id: 'm4',
      variety: 'BRRI Dhan 49',
      varietyBn: 'ব্রি ধান ৪৯',
      district: 'Mymensingh',
      districtBn: 'ময়মনসিংহ',
      market: 'Shambhuganj',
      marketBn: 'শম্ভুগঞ্জ বাজার',
      priceMaund: 1240,
      trend: 'down',
      changePct: '-1.2%',
      history7d: [1260, 1255, 1252, 1250, 1245, 1242, 1240],
      history30d: [1275, 1270, 1265, 1258, 1250, 1245, 1240],
      history90d: [1210, 1235, 1260, 1270, 1260, 1250, 1240]
    },
    {
      id: 'm5',
      variety: 'Najirshail',
      varietyBn: 'নাজিরশাইল',
      district: 'Comilla',
      districtBn: 'কুমিল্লা',
      market: 'Daudkandi Bazar',
      marketBn: 'দাউদকান্দি বাজার',
      priceMaund: 1520,
      trend: 'up',
      changePct: '+1.8%',
      history7d: [1490, 1495, 1500, 1505, 1510, 1515, 1520],
      history30d: [1460, 1475, 1485, 1495, 1505, 1512, 1520],
      history90d: [1410, 1430, 1450, 1470, 1490, 1505, 1520]
    },
    {
      id: 'm6',
      variety: 'BRRI Dhan 89',
      varietyBn: 'ব্রি ধান ৮৯',
      district: 'Bogura',
      districtBn: 'বগুড়া',
      market: 'Mahasthangarh',
      marketBn: 'মহাস্থানগড় বাজার',
      priceMaund: 1305,
      trend: 'stable',
      changePct: '+0.4%',
      history7d: [1298, 1300, 1302, 1300, 1304, 1305, 1305],
      history30d: [1280, 1285, 1292, 1295, 1300, 1302, 1305],
      history90d: [1245, 1260, 1275, 1288, 1295, 1300, 1305]
    }
  ],

  assistantKnowledge: [
    {
      id: 'yellow_spots',
      keywords: ['হলুদ', 'দাগ', 'পাতা', 'yellow', 'spot', 'blast', 'রোগ', 'disease'],
      questionBn: 'ধানের পাতায় হলুদ দাগ কেন হয়?',
      questionEn: 'Why do yellow spots appear on rice leaves?',
      answerBn: `ধানের পাতায় হলুদ বা বাদামি দাগ প্রধানত ৩টি কারণে হতে পারে:\n\n১. **নাইট্রোজেন (ইউরিয়া) ঘাটতি:** নিচের পুরনো পাতা সমানভাবে হলুদ হয়ে যায়।\n২. **ব্লাস্ট বা বাদামি দাগ রোগ:** পাতায় চোখের মতো বা গোল বাদামি দাগ দেখা যায়।\n৩. **জলাবদ্ধতা বা শিকড়ের সমস্যা:** জমিতে দীর্ঘদিন পানি জমে থাকলে পাতা হলুদ হতে পারে।\n\n**করণীয়:** সকালবেলা পাতা কাছ থেকে দেখুন এবং প্রয়োজনে আমাদের **AI ধান ডাক্তার** স্ক্রিনে নমুনা পরীক্ষা করে উপসহকারী কৃষি কর্মকর্তার সাথে পরামর্শ করুন।`,
      answerEn: `Yellowing or spots on rice leaves usually stem from 3 main causes:\n\n1. **Nitrogen (Urea) Deficiency:** Older lower leaves turn uniformly pale yellow.\n2. **Fungal Spots (Blast / Brown Spot):** Distinct diamond or oval brown lesions appear.\n3. **Waterlogging / Root Stress:** Standing stagnant water for too long.\n\n**Next Step:** Inspect the leaf pattern closely in the morning, test a photo in **AI Rice Doctor**, and confirm with your local agriculture officer.`
    },
    {
      id: 'fertilizer_timing',
      keywords: ['সার', 'ইউরিয়া', 'কখন', 'fertilizer', 'urea', 'apply', 'tsp', 'mop'],
      questionBn: 'কখন সার প্রয়োগ করতে হবে?',
      questionEn: 'When should fertilizer be applied?',
      answerBn: `বোরো ও আমন ধানে সাধারণত **৩ কিস্তিতে ইউরিয়া সার** প্রয়োগ করা সবচেয়ে কার্যকর:\n\n• **১ম কিস্তি:** চারা রোপণের ১৫–২০ দিন পর।\n• **২য় কিস্তি:** রোপণের ৩০–৩৫ দিন পর (কুশি বের হওয়ার সময়)।\n• **৩য় কিস্তি:** রোপণের ৪৫–৫০ দিন পর (কাইচ থোড় আসার আগে)।\n\n**টিপস:** সার দেওয়ার সময় জমিতে যেন অতিরিক্ত পানি না থাকে—মাটি ছিপি-ভেজা থাকলে সার মাটিতে ভালোভাবে মিশে যায়।`,
      answerEn: `For Boro and Aman rice, applying **Urea in 3 split doses** works best:\n\n• **1st Split:** 15–20 days after transplanting.\n• **2nd Split:** 30–35 days after transplanting (active tillering).\n• **3rd Split:** 45–50 days after transplanting (before panicle initiation).\n\n**Tip:** Keep soil moist rather than deeply flooded during top-dressing so nutrients don't wash away.`
    },
    {
      id: 'harvest_time',
      keywords: ['কাটা', 'কাটার', 'ফসল', 'পাকা', 'harvest', 'ripe', 'when to cut'],
      questionBn: 'ধান কাটার উপযুক্ত সময় কখন?',
      questionEn: 'When is the right time to harvest rice?',
      answerBn: `ধান কাটার সঠিক সময় হলো যখন:\n\n১. **শীষের ৮০% ধান সোনালি বা পাকা রঙ ধারণ করে** (নিচের দিকের প্রায় ২০% ধান তখনও হালকা সবুজ-হলুদ থাকতে পারে)।\n২. **আর্দ্রতা:** দানায় প্রায় ২০–২২% আর্দ্রতা থাকলে ঝরে পড়া কম হয়।\n৩. **আবহাওয়া:** বৃষ্টির সম্ভাবনা কম এমন রৌদ্রোজ্জ্বল দিন বেছে নিন।\n\nকাটার পর দ্রুত মাড়াই করে রোদে শুকিয়ে ১২% আর্দ্রতায় সংরক্ষণ করুন।`,
      answerEn: `The ideal time to harvest rice is when:\n\n1. **80% of grains on the panicle turn golden-yellow** (the bottom 20% may still be slightly greenish-yellow).\n2. **Grain Moisture:** Around 20–22% reduces shattering loss.\n3. **Weather:** Choose a dry, sunny window with low rain probability.\n\nThresh promptly and sun-dry to ~12% moisture for safe storage.`
    },
    {
      id: 'monitor_health',
      keywords: ['পর্যবেক্ষণ', 'স্বাস্থ্য', 'monitor', 'health', 'check', 'scout', 'পোকা'],
      questionBn: 'কীভাবে ধানের ফসলের স্বাস্থ্য পর্যবেক্ষণ করব?',
      questionEn: 'How can I monitor rice crop health?',
      answerBn: `সপ্তাহে অন্তত **২ দিন (সকালবেলা)** জমির স্বাস্থ্য পরীক্ষা করুন:\n\n• **পাতায় দাগ বা রঙ পরিবর্তন:** লিফ কালার চার্ট (LCC) ও পাতার নিচের অংশ দেখুন।\n• **পোকার উপস্থিতি:** মাজরা পোকা বা বাদামি গাছফড়িং (কারেন্ট পোকা) আছে কিনা গাছের গোড়া ফাঁক করে দেখুন।\n• **পানির স্তর:** AWD পাইপের মাধ্যমে সেচের প্রয়োজনীয়তা যাচাই করুন।\n• **ডিজিটাল সহায়তা:** নিয়মিত **স্মার্ট ধান ক্যালেন্ডার** ও **AI ধান ডাক্তার** ব্যবহার করুন।`,
      answerEn: `Scout your paddy field at least **twice a week in the morning**:\n\n• **Leaf Color & Spots:** Check both upper and lower leaves for yellowing or lesions.\n• **Stem Base Check:** Part the tillers near the water line to spot Brown Planthopper or Stem Borer.\n• **Water Level:** Use an AWD (Alternate Wetting & Drying) tube to avoid over-irrigation.\n• **Digital Tracking:** Log tasks in **Smart Rice Calendar** and screen suspicious leaves in **AI Rice Doctor**.`
    },
    {
      id: 'irrigation_awd',
      keywords: ['সেচ', 'পানি', 'awd', 'irrigation', 'water'],
      questionBn: 'ধানের জমিতে সেচ ব্যবস্থাপনা কীভাবে করবেন?',
      questionEn: 'How should I manage rice field irrigation?',
      answerBn: `**AWD (পর্যায়ক্রমিক ভেজানো ও শুকানো)** পদ্ধতিতে সেচ দিলে ২৫–৩০% পানি ও খরচ সাশ্রয় হয়:\n\n• জমিতে ছিদ্রযুক্ত পিভিসি পাইপ বসিয়ে পানির স্তর দেখুন।\n• মাটির নিচে ১৫ সেন্টিমিটার পর্যন্ত পানি নেমে গেলে ২–৩ ইঞ্চি সেচ দিন।\n• তবে **ফুল আসা ও দানা বাঁধার সময়** জমিতে অবশ্যই ২–৩ ইঞ্চি পানি ধরে রাখুন।`,
      answerEn: `Using **AWD (Alternate Wetting and Drying)** saves 25–30% water and pumping cost:\n\n• Monitor water depth using a perforated field tube.\n• Re-irrigate 2–3 inches when water drops 15 cm below the soil surface.\n• Keep 2–3 inches of standing water continuously during **flowering and grain filling**.`
    }
  ],

  cropStages: [
    { id: 'seedling', bn: 'চারা রোপণ পর্যায়', en: 'Seedling / Transplanting', pestBoost: 5, floodBoost: 15 },
    { id: 'tillering', bn: 'কুশি বের হওয়ার পর্যায়', en: 'Active Tillering', pestBoost: 12, floodBoost: 10 },
    { id: 'panicle', bn: 'কাইচ থোড় পর্যায়', en: 'Panicle Initiation', pestBoost: 18, floodBoost: 8 },
    { id: 'flowering', bn: 'ফুল আসা পর্যায়', en: 'Flowering Stage', pestBoost: 22, floodBoost: 12 },
    { id: 'ripening', bn: 'দানা পাকা ও কাটার পর্যায়', en: 'Ripening & Harvest', pestBoost: 10, floodBoost: 20 }
  ],

  districtRiskProfiles: {
    Bogura: { flood: 28, heavyRain: 42, drought: 25, pest: 48 },
    Dinajpur: { flood: 20, heavyRain: 35, drought: 45, pest: 40 },
    Rajshahi: { flood: 18, heavyRain: 28, drought: 72, pest: 38 },
    Rangpur: { flood: 44, heavyRain: 55, drought: 22, pest: 52 },
    Mymensingh: { flood: 58, heavyRain: 68, drought: 18, pest: 60 },
    Sylhet: { flood: 78, heavyRain: 82, drought: 10, pest: 55 },
    Comilla: { flood: 46, heavyRain: 54, drought: 24, pest: 50 },
    Jessore: { flood: 24, heavyRain: 36, drought: 52, pest: 44 }
  },

  defaultPassportRecords: {
    cropHistory: [
      { seasonBn: 'বোরো ২০২৫–২৬', seasonEn: 'Boro 2025–26', variety: 'BRRI Dhan 28', area: '2.5 acres' },
      { seasonBn: 'আমন ২০২৫', seasonEn: 'Aman 2025', variety: 'BRRI Dhan 49', area: '2.5 acres' }
    ],
    harvestHistory: [
      { seasonBn: 'বোরো ২০২৫–২৬', seasonEn: 'Boro 2025–26', yieldKg: '4,650 kg', noteBn: 'স্বাভাবিক ফলন', noteEn: 'Normal yield' },
      { seasonBn: 'আমন ২০২৫', seasonEn: 'Aman 2025', yieldKg: '3,820 kg', noteBn: 'ভালো মানের ধান', noteEn: 'Good grain quality' }
    ]
  },

  districtMapCoords: {
    Dinajpur: { x: 105, y: 78 },
    Rangpur: { x: 152, y: 72 },
    Bogura: { x: 145, y: 132 },
    Rajshahi: { x: 96, y: 155 },
    Mymensingh: { x: 205, y: 128 },
    Sylhet: { x: 278, y: 118 },
    Comilla: { x: 242, y: 215 },
    Jessore: { x: 112, y: 235 }
  },

  bdAgriNews: [
    {
      id: 'n1',
      category: 'research',
      catBn: 'গবেষণা',
      catEn: 'Research',
      date: '2026-11-29',
      source: 'BRRI / DAE Demo',
      image: 'assets/images/rice-field-hero.svg',
      titleBn: 'বোরো মৌসুমে ব্রি ধান ৮৯ ও ৯২ চাষে উচ্চ ফলনের পরামর্শ',
      titleEn: 'BRRI Highlights High-Yield Practices for BRRI Dhan 89 & 92 in Boro',
      summaryBn: 'সঠিক সময়ে চারা রোপণ এবং সুষম সার প্রয়োগে বিঘাপ্রতি ফলন উল্লেখযোগ্য হারে বাড়ানো সম্ভব।',
      summaryEn: 'Timely transplanting and balanced fertilizer splits can boost per-bigha yields significantly.',
      bodyBn: 'বাংলাদেশ ধান গবেষণা ইনস্টিটিউট (ব্রি)-এর পরামর্শ অনুযায়ী বোরো মৌসুমে ব্রি ধান ২৮-এর পাশাপাশি ব্রি ধান ৮৯ ও ৯২ চাষ করলে প্রতিকূল আবহাওয়াতেও ভালো ফলন পাওয়া যায়। চারা রোপণের ৩০–৩৫ দিনের মধ্যে দ্বিতীয় কিস্তি ইউরিয়া এবং AWD সেচ পদ্ধতি ব্যবহারের পরামর্শ দেওয়া হয়েছে।',
      bodyEn: 'According to BRRI seasonal advisories, adopting BRRI Dhan 89 and 92 alongside balanced NPK splits and Alternate Wetting & Drying (AWD) irrigation helps farmers achieve higher yields while reducing irrigation pump costs.'
    },
    {
      id: 'n2',
      category: 'advisory',
      catBn: 'রোগ ও পরামর্শ',
      catEn: 'Advisory',
      date: '2026-11-28',
      source: 'Krishi Call 16123 Demo',
      image: 'assets/images/sample-leaf-spot.svg',
      titleBn: 'শীতের কুয়াশায় ধানের পাতা ব্লাস্ট প্রতিরোধে আগাম সতর্কতা',
      titleEn: 'Early Advisory: Preventing Rice Leaf Blast During Cool Misty Mornings',
      summaryBn: 'সকালের শিশির ও আর্দ্রতা বাড়লে জমিতে অতিরিক্ত ইউরিয়া ব্যবহার না করার পরামর্শ।',
      summaryEn: 'Avoid excess urea top-dressing when morning dew and humidity rise.',
      bodyBn: 'তাপমাত্রা কমে যাওয়া ও রাতের কুয়াশার কারণে ব্লাস্ট রোগের ঝুঁকি বাড়তে পারে। নিয়মিত সকালবেলা পাতার দাগ পর্যবেক্ষণ করুন এবং সন্দেহ হলে উপসহকারী কৃষি কর্মকর্তার পরামর্শ নিন।',
      bodyEn: 'Cool nights and heavy morning dew increase leaf blast risk. Scout leaves twice a week in the morning and consult your local agriculture officer if diamond-shaped lesions appear.'
    },
    {
      id: 'n3',
      category: 'market',
      catBn: 'বাজার ও প্রযুক্তি',
      catEn: 'Market & Tech',
      date: '2026-11-27',
      source: 'AgriTech BD Demo',
      image: 'assets/images/sample-leaf-healthy.svg',
      titleBn: 'ডিজিটাল ফসল ক্যালেন্ডার ও সেচ ব্যবস্থাপনায় কৃষকের খরচ কমছে',
      titleEn: 'Digital Crop Calendars & AWD Irrigation Cut Farming Costs for Smallholders',
      summaryBn: 'পরিমিত সেচ ও সময়মতো আগাছা দমনে প্রতি একরে উৎপাদন ব্যয় সাশ্রয় হচ্ছে।',
      summaryEn: 'Scheduled weeding and AWD water management reduce per-acre production costs.',
      bodyBn: 'উত্তরাঞ্চলের ক্ষুদ্র ধান চাষিরা মোবাইল-ভিত্তিক স্মার্ট ক্যালেন্ডার ব্যবহার করে সেচ ও সারের সময়সূচি অনুসরণ করছেন, যা অপ্রয়োজনীয় খরচ কমাতে সহায়তা করছে।',
      bodyEn: 'Smallholder rice farmers across northern districts are using digital crop calendars to time irrigation and fertilizer applications, lowering input waste.'
    }
  ]
};
