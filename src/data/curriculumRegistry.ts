import type { BilingualText, GradeNumber, StreamId } from '../types/curriculum';

export interface RawChapterMeta {
  num: number;
  en: string;
  hi: string;
  term: 1 | 2;
  focusEn: string;
  focusHi: string;
}

export interface RawSubjectMeta {
  id: string;
  classNum: GradeNumber;
  stream: StreamId;
  code: string;
  title: BilingualText;
  bookTitle: BilingualText;
  description: BilingualText;
  chapters: RawChapterMeta[];
}

export const GRADE_LIST: GradeNumber[] = [4, 5, 6, 7, 8, 9, 10, 11, 12];

export const GRADE_BANDS: Record<GradeNumber, BilingualText> = {
  4: { en: 'Primary Foundation', hi: 'प्राथमिक आधार' },
  5: { en: 'Primary + JNVST Base', hi: 'प्राथमिक + JNVST आधार' },
  6: { en: 'Middle School Entry', hi: 'माध्यमिक प्रवेश' },
  7: { en: 'Middle Core', hi: 'माध्यमिक मुख्य' },
  8: { en: 'Middle + JNVST IX Base', hi: 'माध्यमिक + JNVST IX आधार' },
  9: { en: 'Secondary Foundation', hi: 'उच्च माध्यमिक आधार' },
  10: { en: 'CBSE Board Class X', hi: 'CBSE बोर्ड कक्षा 10' },
  11: { en: 'Senior Secondary', hi: 'वरिष्ठ माध्यमिक' },
  12: { en: 'CBSE Board Class XII', hi: 'CBSE बोर्ड कक्षा 12' },
};

export const RAW_CURRICULUM: RawSubjectMeta[] = [
  // ==================== CLASS 4 ====================
  {
    id: 'c4-math',
    classNum: 4,
    stream: 'general',
    code: 'MATH-04',
    title: { en: 'Mathematics', hi: 'गणित' },
    bookTitle: { en: 'NCERT Math-Magic IV', hi: 'NCERT गणित का जादू कक्षा 4' },
    description: {
      en: 'Number sense, shapes, fractions, measurement, time, and everyday arithmetic.',
      hi: 'संख्या ज्ञान, आकृतियाँ, भिन्न, मापन, समय और दैनिक अंकगणित।',
    },
    chapters: [
      { num: 1, en: 'Building with Bricks', hi: 'ईंटों से बनी इमारत', term: 1, focusEn: '2D & 3D brick patterns, faces, edges, and symmetry', focusHi: 'ईंट के फलक, किनारे, पैटर्न और सममिति' },
      { num: 2, en: 'Long and Short', hi: 'लंबा और छोटा', term: 1, focusEn: 'Metres, centimetres, kilometres, and length conversion', focusHi: 'मीटर, सेंटीमीटर, किलोमीटर और लंबाई रूपांतरण' },
      { num: 3, en: 'A Trip to Bhopal', hi: 'भोपाल की सैर', term: 1, focusEn: 'Multi-digit addition, subtraction, multiplication, and division word problems', focusHi: 'जोड़, घटाव, गुणा और भाग के व्यावहारिक प्रश्न' },
      { num: 4, en: 'Tick-Tick-Tick', hi: 'टिक-टिक-टिक', term: 1, focusEn: '12-hour and 24-hour clocks, calendar dates, and elapsed time', focusHi: '12-घंटे व 24-घंटे की घड़ी, कैलेंडर और समय अंतराल' },
      { num: 5, en: 'Halves and Quarters', hi: 'आधा और चौथाई', term: 2, focusEn: 'Understanding 1/2, 1/4, 3/4 and equivalent parts of a whole', focusHi: '1/2, 1/4, 3/4 और पूरे भाग के बराबर हिस्से' },
      { num: 6, en: 'Fields and Fences', hi: 'खेत और बाड़', term: 2, focusEn: 'Boundary length and perimeter of triangles, rectangles, and polygons', focusHi: 'त्रिभुज, आयत और आकृतियों का परिमाप (बाउंड्री)' },
    ],
  },
  {
    id: 'c4-evs',
    classNum: 4,
    stream: 'general',
    code: 'EVS-04',
    title: { en: 'Environmental Studies (EVS)', hi: 'पर्यावरण अध्ययन (EVS)' },
    bookTitle: { en: 'NCERT Looking Around IV', hi: 'NCERT आस-पास कक्षा 4' },
    description: {
      en: 'Nature, animals, water cycles, Indian transport, plants, and community life.',
      hi: 'प्रकृति, जीव-जंतु, जल संरक्षण, भारतीय परिवहन, पौधे और सामुदायिक जीवन।',
    },
    chapters: [
      { num: 1, en: 'Going to School', hi: 'चलो चलें स्कूल', term: 1, focusEn: 'Bamboo bridges, trolley, vallam, camel carts across Indian regions', focusHi: 'भारत के विभिन्न क्षेत्रों में स्कूल जाने के साधन' },
      { num: 2, en: 'Ear to Ear', hi: 'कान-कान में', term: 1, focusEn: 'Animals with visible ears vs feathers, egg-laying vs mammals', focusHi: 'दिखने वाले कान व बाल वाले जीव और अंडे देने वाले जीव' },
      { num: 3, en: 'A River’s Tale', hi: 'नदी का सफ़र', term: 1, focusEn: 'Source to sea journey of rivers, water pollution, and clean water', focusHi: 'नदी का उद्गम से समुद्र तक सफ़र और जल प्रदूषण' },
      { num: 4, en: 'Abdul in the Garden', hi: 'अब्दुल बगीचे में', term: 2, focusEn: 'Tap roots, fibrous roots, banyan aerial roots, and seed germination', focusHi: 'मूसला जड़, रेशेदार जड़, बरगद की जड़ें और अंकुरण' },
      { num: 5, en: 'Spicy Riddles', hi: 'चटपटी पहेलियाँ', term: 2, focusEn: 'Indian spices like turmeric, clove, cardamom, and their medicinal uses', focusHi: 'हल्दी, लौंग, इलायची जैसे भारतीय मसाले और उनके उपयोग' },
    ],
  },
  {
    id: 'c4-eng',
    classNum: 4,
    stream: 'general',
    code: 'ENG-04',
    title: { en: 'English', hi: 'अंग्रेज़ी' },
    bookTitle: { en: 'NCERT Marigold IV', hi: 'NCERT मैरीगोल्ड कक्षा 4' },
    description: {
      en: 'Reading comprehension, grammar fundamentals, tenses, and vocabulary.',
      hi: 'पठन बोध, व्याकरण की बुनियाद, काल और शब्दावली।',
    },
    chapters: [
      { num: 1, en: 'Wake Up! & Neha’s Alarm Clock', hi: 'वेक अप व नेहा की अलार्म घड़ी', term: 1, focusEn: 'Morning routine vocabulary, past tense verbs, and adjectives', focusHi: 'दैनिक दिनचर्या शब्दावली, भूतकाल क्रियाएं और विशेषण' },
      { num: 2, en: 'Noses & The Little Fir Tree', hi: 'नोज़ेज़ व छोटा देवदार वृक्ष', term: 1, focusEn: 'Opposites (antonyms), singular-plural, and moral comprehension', focusHi: 'विलोम शब्द, एकवचन-बहुवचन और कहानी का संदेश' },
      { num: 3, en: 'Alice in Wonderland', hi: 'एलिस इन वंडरलैंड', term: 2, focusEn: 'Question framing (Wh-words), conjunctions, and descriptive reading', focusHi: 'प्रश्न निर्माण (Wh-शब्द), समुच्चयबोधक और पठन समझ' },
      { num: 4, en: 'Helen Keller', hi: 'हेलेन केलर', term: 2, focusEn: 'Biographical comprehension, adverbs, and inspirational vocabulary', focusHi: 'जीवनी पठन, क्रिया-विशेषण और प्रेरक शब्दकोश' },
    ],
  },
  {
    id: 'c4-hin',
    classNum: 4,
    stream: 'general',
    code: 'HIN-04',
    title: { en: 'Hindi', hi: 'हिन्दी' },
    bookTitle: { en: 'NCERT Rimjhim IV', hi: 'NCERT रिमझिम कक्षा 4' },
    description: {
      en: 'Hindi stories, poems, sangya, sarvanam, visheshan, and शुद्ध वर्तनी.',
      hi: 'हिन्दी कहानियाँ, कविताएँ, संज्ञा, सर्वनाम, विशेषण और शुद्ध वर्तनी।',
    },
    chapters: [
      { num: 1, en: 'Man Ke Bhole-Bhale Badal', hi: 'मन के भोले-भाले बादल', term: 1, focusEn: 'Poetry comprehension, synonyms of clouds/rain, and rhyme', focusHi: 'कविता बोध, बादल-वर्षा के पर्यायवाची और तुकांत शब्द' },
      { num: 2, en: 'Jaisa Sawal Waisa Jawab', hi: 'जैसा सवाल वैसा जवाब', term: 1, focusEn: 'Akbar-Birbal wit, idioms (muhavare), and dialogue punctuation', focusHi: 'अकबर-बीरबल की सूझबूझ, मुहावरे और विराम चिह्न' },
      { num: 3, en: 'Dan Ka Hisab', hi: 'दान का हिसाब', term: 2, focusEn: 'Doubling pattern story, nouns, and logical reading comprehension', focusHi: 'दुगुना होने की गणितीय कथा, संज्ञा और तार्किक बोध' },
      { num: 4, en: 'Sunita Ki Pahiya Kursi', hi: 'सुनीता की पहिया कुर्सी', term: 2, focusEn: 'Empathy, independence, adjectives, and sentence construction', focusHi: 'संवेदनशीलता, स्वावलंबन, विशेषण और वाक्य रचना' },
    ],
  },

  // ==================== CLASS 5 ====================
  {
    id: 'c5-math',
    classNum: 5,
    stream: 'general',
    code: 'MATH-05',
    title: { en: 'Mathematics', hi: 'गणित' },
    bookTitle: { en: 'NCERT Math-Magic V', hi: 'NCERT गणित का जादू कक्षा 5' },
    description: {
      en: 'Core JNVST Class 6 foundation: large numbers, angles, factors, multiples, fractions, decimals, and area.',
      hi: 'JNVST कक्षा 6 का आधार: बड़ी संख्याएँ, कोण, गुणनखंड, गुणज, भिन्न, दशमलव और क्षेत्रफल।',
    },
    chapters: [
      { num: 1, en: 'The Fish Tale (Large Numbers)', hi: 'मछली उछली (बड़ी संख्याएँ)', term: 1, focusEn: 'Lakhs, crores, place value, speed = distance/time, and unitary method', focusHi: 'लाख, करोड़, स्थानीय मान, चाल = दूरी/समय और ऐकिक नियम' },
      { num: 2, en: 'Shapes and Angles', hi: 'आकृतियाँ और कोण', term: 1, focusEn: 'Acute, right (90°), obtuse, straight angles and degree clock', focusHi: 'न्यूनकोण, समकोण (90°), अधिककोण और डिग्री घड़ी' },
      { num: 3, en: 'Parts and Wholes (Fractions)', hi: 'हिस्से और पूरे (भिन्न)', term: 1, focusEn: 'Equivalent fractions, addition/subtraction of fractions, and parts of collections', focusHi: 'तुल्य भिन्न, भिन्नों का जोड़-घटाव और समूह के हिस्से' },
      { num: 4, en: 'Be My Multiple, I’ll Be Your Factor', hi: 'मैं तेरा गुणनखंड, गुणज तू मेरा', term: 1, focusEn: 'Factors, multiples, prime numbers, LCM, and HCF basics', focusHi: 'गुणनखंड, गुणज, अभाज्य संख्याएँ, ल.स. (LCM) और म.स. (HCF)' },
      { num: 5, en: 'Tenths and Hundredths (Decimals)', hi: 'दसवाँ और सौवाँ भाग (दशमलव)', term: 2, focusEn: 'Decimal place value, money and metric conversions, decimal operations', focusHi: 'दशमलव स्थानीय मान, रुपये-पैसे व मीटर रूपांतरण' },
      { num: 6, en: 'Area and Its Boundary', hi: 'क्षेत्रफल और घेरा', term: 2, focusEn: 'Area and perimeter of rectangles and squares with unit conversions', focusHi: 'आयत और वर्ग का क्षेत्रफल व परिमाप' },
    ],
  },
  {
    id: 'c5-evs',
    classNum: 5,
    stream: 'general',
    code: 'EVS-05',
    title: { en: 'Environmental Studies (EVS)', hi: 'पर्यावरण अध्ययन (EVS)' },
    bookTitle: { en: 'NCERT Looking Around V', hi: 'NCERT आस-पास कक्षा 5' },
    description: {
      en: 'Senses, digestion, water experiments, malaria science, space, and Indian heritage.',
      hi: 'इंद्रियाँ, पाचन, जल प्रयोग, मलेरिया विज्ञान, अंतरिक्ष और भारतीय विरासत।',
    },
    chapters: [
      { num: 1, en: 'Super Senses', hi: 'कैसे पहचाना चींटी ने दोस्त को', term: 1, focusEn: 'Animal senses, tiger whiskers, bird vision, and endangered species', focusHi: 'जानवरों की इंद्रियाँ, बाघ की मूँछें, पक्षी दृष्टि और संरक्षण' },
      { num: 2, en: 'From Tasting to Digesting', hi: 'चखने से पचने तक', term: 1, focusEn: 'Taste buds, glucose drip, Dr. Beaumont’s digestion findings, and balanced diet', focusHi: 'स्वाद कलिकाएँ, ग्लूकोज़ ड्रिप, पाचन रस और संतुलित आहार' },
      { num: 3, en: 'Experiments with Water', hi: 'पानी के प्रयोग', term: 1, focusEn: 'Floating and sinking, solubility, Dead Sea salinity, and evaporation', focusHi: 'तैरना व डूबना, घुलनशीलता, मृत सागर और वाष्पीकरण' },
      { num: 4, en: 'A Treat for Mosquitoes', hi: 'मच्छरों की दावत', term: 2, focusEn: 'Malaria (Plasmodium, female Anopheles), anaemia, and Ronald Ross discovery', focusHi: 'मलेरिया (मादा एनोफिलीज़), एनीमिया और रोनाल्ड रॉस की खोज' },
      { num: 5, en: 'Sunita in Space', hi: 'सुनीता अंतरिक्ष में', term: 2, focusEn: 'Zero gravity in space, Earth’s globe, phases of the moon, and satellites', focusHi: 'अंतरिक्ष में गुरुत्वाकर्षण, पृथ्वी का ग्लोब और चंद्रमा की कलाएँ' },
    ],
  },
  {
    id: 'c5-eng',
    classNum: 5,
    stream: 'general',
    code: 'ENG-05',
    title: { en: 'English', hi: 'अंग्रेज़ी' },
    bookTitle: { en: 'NCERT Marigold V', hi: 'NCERT मैरीगोल्ड कक्षा 5' },
    description: {
      en: 'Comprehension passages, tenses, prepositions, articles, and JNVST language readiness.',
      hi: 'अपठित गद्यांश, काल, पूर्वसर्ग, आर्टिकल्स और JNVST भाषा तैयारी।',
    },
    chapters: [
      { num: 1, en: 'Wonderful Waste & Teamwork', hi: 'वंडरफुल वेस्ट व टीमवर्क', term: 1, focusEn: 'Kerala dish Avial story, verbs, compound words, and collaboration', focusHi: 'अवियल की कहानी, क्रियाएँ, संयुक्त शब्द और सहयोग' },
      { num: 2, en: 'Robinson Crusoe Discovers a Footprint', hi: 'रॉबिन्सन क्रूसो और पदचिह्न', term: 1, focusEn: 'Conjunctions (because, so, although), past tense, and narrative sequencing', focusHi: 'समुच्चयबोधक, भूतकाल और कथा क्रम' },
      { num: 3, en: 'Rip Van Winkle', hi: 'रिप वैन विंकल', term: 2, focusEn: 'Adjectives, silent letters, prefixes/suffixes, and reading inference', focusHi: 'विशेषण, साइलेंट अक्षर, उपसर्ग-प्रत्यय और पठन निष्कर्ष' },
      { num: 4, en: 'Gulliver’s Travels', hi: 'गलिवर की यात्राएँ', term: 2, focusEn: 'Degrees of comparison (tall, taller, tallest) and similes', focusHi: 'विशेषण की तुलनात्मक अवस्थाएँ और उपमाएँ' },
    ],
  },
  {
    id: 'c5-hin',
    classNum: 5,
    stream: 'general',
    code: 'HIN-05',
    title: { en: 'Hindi', hi: 'हिन्दी' },
    bookTitle: { en: 'NCERT Rimjhim V', hi: 'NCERT रिमझिम कक्षा 5' },
    description: {
      en: 'NCERT prose, poetry, kriya, kaal, karak, paryayvachi, and vilom shabd.',
      hi: 'NCERT गद्य, पद्य, क्रिया, काल, कारक, पर्यायवाची और विलोम शब्द।',
    },
    chapters: [
      { num: 1, en: 'Rakh Ki Rassi', hi: 'राख की रस्सी', term: 1, focusEn: 'Tibetan folktale, wisdom, nouns (संज्ञा के भेद), and idioms', focusHi: 'तिब्बती लोककथा, संज्ञा के भेद और मुहावरे' },
      { num: 2, en: 'Faslon Ke Tyohar', hi: 'फ़सलों के त्योहार', term: 1, focusEn: 'Makar Sankranti, Pongal, Bihu, Lohri across India and cultural vocabulary', focusHi: 'मकर संक्रांति, पोंगल, बिहू, लोहड़ी और भारत के पर्व' },
      { num: 3, en: 'Idgah / Swami Ki Dadi', hi: 'स्वामी की दादी', term: 2, focusEn: 'Character analysis, pronouns (सर्वनाम), and sentence tense', focusHi: 'चरित्र चित्रण, सर्वनाम और काल पहचान' },
      { num: 4, en: 'Pani Re Pani', hi: 'पानी रे पानी', term: 2, focusEn: 'Water cycle, groundwater conservation, and पर्यायवाची / विलोम', focusHi: 'जल चक्र, भूजल संरक्षण और पर्यायवाची-विलोम शब्द' },
    ],
  },

  // ==================== CLASS 6 ====================
  {
    id: 'c6-math',
    classNum: 6,
    stream: 'general',
    code: 'MATH-06',
    title: { en: 'Mathematics', hi: 'गणित' },
    bookTitle: { en: 'NCERT Mathematics VI', hi: 'NCERT गणित कक्षा 6' },
    description: {
      en: 'Whole numbers, integers, fractions, decimals, ratio & proportion, basic geometry, and mensuration.',
      hi: 'पूर्ण संख्याएँ, पूर्णांक, भिन्न, दशमलव, अनुपात-समानुपात, आधारभूत ज्यामिति और क्षेत्रमिति।',
    },
    chapters: [
      { num: 1, en: 'Knowing Our Numbers', hi: 'अपनी संख्याओं की जानकारी', term: 1, focusEn: 'Indian vs International system, Roman numerals, and estimation', focusHi: 'भारतीय व अंतरराष्ट्रीय संख्यांकन पद्धति, रोमन अंक और सन्निकटन' },
      { num: 2, en: 'Playing with Numbers', hi: 'संख्याओं के साथ खेलना', term: 1, focusEn: 'Divisibility tests (2,3,4,5,6,8,9,10,11), prime factorization, HCF & LCM', focusHi: 'विभाज्यता नियम, अभाज्य गुणनखंड, म.स. (HCF) और ल.स. (LCM)' },
      { num: 3, en: 'Integers', hi: 'पूर्णांक', term: 1, focusEn: 'Positive & negative numbers on number line, addition & subtraction rules', focusHi: 'संख्या रेखा पर धनात्मक-ऋणात्मक पूर्णांक व संक्रियाएँ' },
      { num: 4, en: 'Fractions & Decimals', hi: 'भिन्न और दशमलव', term: 2, focusEn: 'Proper, improper, mixed fractions and decimal operations', focusHi: 'उचित, विषम, मिश्रित भिन्न और दशमलव संक्रियाएँ' },
      { num: 5, en: 'Mensuration', hi: 'क्षेत्रमिति', term: 2, focusEn: 'Perimeter and area of regular polygons, squares, and rectangles', focusHi: 'सम बहुभुज, वर्ग और आयत का परिमाप व क्षेत्रफल' },
      { num: 6, en: 'Ratio and Proportion', hi: 'अनुपात और समानुपात', term: 2, focusEn: 'Comparing quantities via ratios, equivalent ratios, and unitary method', focusHi: 'राशियों की तुलना, समानुपात और ऐकिक नियम' },
    ],
  },
  {
    id: 'c6-sci',
    classNum: 6,
    stream: 'general',
    code: 'SCI-06',
    title: { en: 'Science', hi: 'विज्ञान' },
    bookTitle: { en: 'NCERT Science VI', hi: 'NCERT विज्ञान कक्षा 6' },
    description: {
      en: 'Nutrients, separation of substances, plants, body movements, light, electricity, and magnets.',
      hi: 'भोजन के घटक, पदार्थों का पृथक्करण, पौधे, शरीर में गति, प्रकाश, विद्युत और चुंबक।',
    },
    chapters: [
      { num: 1, en: 'Components of Food', hi: 'भोजन के घटक', term: 1, focusEn: 'Carbohydrates, proteins, fats, vitamins, minerals, and deficiency diseases', focusHi: 'कार्बोहाइड्रेट, प्रोटीन, वसा, विटामिन और अभावजन्य रोग' },
      { num: 2, en: 'Separation of Substances', hi: 'पदार्थों का पृथक्करण', term: 1, focusEn: 'Handpicking, winnowing, sieving, sedimentation, filtration, evaporation', focusHi: 'निष्पावन, चालन, अवसादन, निस्यंदन और वाष्पन विधियाँ' },
      { num: 3, en: 'Getting to Know Plants', hi: 'पौधों को जानिए', term: 1, focusEn: 'Herbs, shrubs, trees, leaf venation, transpiration, and flower parts', focusHi: 'शाक, झाड़ी, वृक्ष, शिरा-विन्यास, वाष्पोत्सर्जन और पुष्प के भाग' },
      { num: 4, en: 'Light, Shadows and Reflections', hi: 'प्रकाश — छायाएँ एवं परावर्तन', term: 2, focusEn: 'Luminous objects, opaque/translucent/transparent, pinhole camera, mirrors', focusHi: 'दीप्त पिंड, पारदर्शी-अपारदर्शी, सूचीछिद्र कैमरा और परावर्तन' },
      { num: 5, en: 'Electricity and Circuits', hi: 'विद्युत तथा परिपथ', term: 2, focusEn: 'Electric cell, closed vs open circuits, switch, conductors & insulators', focusHi: 'विद्युत सेल, बंद व खुला परिपथ, स्विच, चालक और विद्युत-रोधक' },
      { num: 6, en: 'Fun with Magnets', hi: 'चुंबकों द्वारा मनोरंजन', term: 2, focusEn: 'Magnetic vs non-magnetic materials, poles, attraction/repulsion, compass', focusHi: 'चुंबकीय पदार्थ, ध्रुव, आकर्षण-प्रतिकर्षण और दिक्सूचक' },
    ],
  },
  {
    id: 'c6-sst',
    classNum: 6,
    stream: 'general',
    code: 'SST-06',
    title: { en: 'Social Science', hi: 'सामाजिक विज्ञान' },
    bookTitle: { en: 'NCERT History, Geography & Civics VI', hi: 'NCERT इतिहास, भूगोल एवं नागरिक शास्त्र कक्षा 6' },
    description: {
      en: 'Indus Valley, Mauryan Empire, Solar System, Globe latitudes, and Panchayati Raj.',
      hi: 'हड़प्पा सभ्यता, मौर्य साम्राज्य, सौरमंडल, अक्षांश-देशांतर और पंचायती राज।',
    },
    chapters: [
      { num: 1, en: 'The Earth in the Solar System', hi: 'सौरमंडल में पृथ्वी', term: 1, focusEn: 'Planets, sun, moon, asteroids, meteoroids, and Milky Way galaxy', focusHi: 'ग्रह, सूर्य, चंद्रमा, क्षुद्रग्रह, उल्कापिंड और आकाशगंगा' },
      { num: 2, en: 'Globe: Latitudes and Longitudes', hi: 'ग्लोब: अक्षांश एवं देशांतर', term: 1, focusEn: 'Equator, Tropics, heat zones, Prime Meridian, and Indian Standard Time (82.5°E)', focusHi: 'विषुवत वृत्त, ताप कटिबंध, प्रमुख याम्योत्तर और भारतीय मानक समय' },
      { num: 3, en: 'In the Earliest Cities (Harappa)', hi: 'आरंभिक नगर (हड़प्पा सभ्यता)', term: 1, focusEn: 'Great Bath of Mohenjodaro, town planning, seals, Lothal dockyard', focusHi: 'मोहनजोदड़ो का महान स्नानागार, नगर नियोजन, मुहरें और लोथल' },
      { num: 4, en: 'Ashoka, The Emperor Who Gave Up War', hi: 'अशोक: एक अनोखा सम्राट जिसने युद्ध का त्याग किया', term: 2, focusEn: 'Mauryan Empire, Kalinga War, Dhamma, and Brahmi inscriptions', focusHi: 'मौर्य साम्राज्य, कलिंग युद्ध, धम्म और ब्राह्मी अभिलेख' },
      { num: 5, en: 'Panchayati Raj', hi: 'पंचायती राज', term: 2, focusEn: 'Gram Sabha, Gram Panchayat, Sarpanch, and three-tier rural governance', focusHi: 'ग्राम सभा, ग्राम पंचायत, सरपंच और त्रि-स्तरीय ग्रामीण शासन' },
    ],
  },
  {
    id: 'c6-eng',
    classNum: 6,
    stream: 'general',
    code: 'ENG-06',
    title: { en: 'English', hi: 'अंग्रेज़ी' },
    bookTitle: { en: 'NCERT Honeysuckle VI', hi: 'NCERT हनीसकल कक्षा 6' },
    description: {
      en: 'Prose, poetry, parts of speech, active/passive basics, and comprehension.',
      hi: 'गद्य, पद्य, शब्द भेद, वाक्य संरचना और पठन बोध।',
    },
    chapters: [
      { num: 1, en: 'Who Did Patrick’s Homework?', hi: 'पैट्रिक का गृहकार्य किसने किया?', term: 1, focusEn: 'Self-help theme, past tense forms, and vocabulary building', focusHi: 'आत्मनिर्भरता का संदेश, भूतकाल क्रियाएँ और शब्द-संपदा' },
      { num: 2, en: 'Taro’s Reward', hi: 'तारो का पुरस्कार', term: 1, focusEn: 'Japanese folktale, adjectives of quality, and reading comprehension', focusHi: 'जापानी लोककथा, गुणवाचक विशेषण और पठन बोध' },
      { num: 3, en: 'An Indian-American Woman in Space: Kalpana Chawla', hi: 'अंतरिक्ष में भारतीय महिला: कल्पना चावला', term: 2, focusEn: 'Biographical facts, prepositions, and dictionary usage', focusHi: 'जीवनी तथ्य, पूर्वसर्ग और शब्दकोश उपयोग' },
      { num: 4, en: 'Fair Play', hi: 'फ़ेयर प्ले (पंच परमेश्वर)', term: 2, focusEn: 'Premchand’s Panch Parmeshwar, justice vs friendship, and phrasal verbs', focusHi: 'प्रेमचंद की कथा, न्याय बनाम मित्रता और वाक्यांश क्रियाएँ' },
    ],
  },

  // ==================== CLASS 7 ====================
  {
    id: 'c7-math',
    classNum: 7,
    stream: 'general',
    code: 'MATH-07',
    title: { en: 'Mathematics', hi: 'गणित' },
    bookTitle: { en: 'NCERT Mathematics VII', hi: 'NCERT गणित कक्षा 7' },
    description: {
      en: 'Integers, simple equations, lines & angles, triangles, comparing quantities, and exponents.',
      hi: 'पूर्णांक, सरल समीकरण, रेखाएँ और कोण, त्रिभुज, राशियों की तुलना और घातांक।',
    },
    chapters: [
      { num: 1, en: 'Integers', hi: 'पूर्णांक', term: 1, focusEn: 'Closure, commutative, associative, distributive properties, multiplication/division rules', focusHi: 'संवृत, क्रमविनिमेय, साहचर्य, वितरण गुणधर्म व गुणा-भाग नियम' },
      { num: 2, en: 'Simple Equations', hi: 'सरल समीकरण', term: 1, focusEn: 'Balancing equations, transposition, and linear word problems', focusHi: 'समीकरण संतुलन, पक्षांतरण और रैखिक शब्द समस्याएँ' },
      { num: 3, en: 'Lines and Angles', hi: 'रेखाएँ एवं कोण', term: 1, focusEn: 'Complementary, supplementary, vertically opposite, and parallel transversal angles', focusHi: 'पूरक, संपूरक, शीर्षाभिमुख और तिर्यक छेदी रेखा के कोण' },
      { num: 4, en: 'The Triangle and Its Properties', hi: 'त्रिभुज और उसके गुण', term: 1, focusEn: 'Angle sum 180°, exterior angle property, triangle inequality, Pythagoras theorem', focusHi: 'कोण योग 180°, बाह्य कोण गुण और पाइथागोरस प्रमेय' },
      { num: 5, en: 'Comparing Quantities', hi: 'राशियों की तुलना', term: 2, focusEn: 'Percentage, profit & loss %, discount, and simple interest (SI = PRT/100)', focusHi: 'प्रतिशत, लाभ-हानि प्रतिशत और साधारण ब्याज (SI = PRT/100)' },
      { num: 6, en: 'Exponents and Powers', hi: 'घातांक और घात', term: 2, focusEn: 'Laws of exponents, negative/zero power (a⁰=1), and scientific standard form', focusHi: 'घातांक के नियम, शून्य घात (a⁰=1) और मानक रूप' },
    ],
  },
  {
    id: 'c7-sci',
    classNum: 7,
    stream: 'general',
    code: 'SCI-07',
    title: { en: 'Science', hi: 'विज्ञान' },
    bookTitle: { en: 'NCERT Science VII', hi: 'NCERT विज्ञान कक्षा 7' },
    description: {
      en: 'Nutrition, heat transfer, acids & bases, physical/chemical changes, respiration, and electric current.',
      hi: 'पोषण, ऊष्मा स्थानांतरण, अम्ल-क्षारक, भौतिक व रासायनिक परिवर्तन, श्वसन और विद्युत धारा।',
    },
    chapters: [
      { num: 1, en: 'Nutrition in Plants', hi: 'पादपों में पोषण', term: 1, focusEn: 'Photosynthesis equation, chlorophyll, stomata, parasitic & saprotrophic plants', focusHi: 'प्रकाश संश्लेषण, क्लोरोफिल, रंध्र, परजीवी व मृतजीवी पादप' },
      { num: 2, en: 'Heat', hi: 'ऊष्मा', term: 1, focusEn: 'Clinical & lab thermometers, conduction, convection, radiation, sea & land breeze', focusHi: 'थर्मामीटर, चालन, संवहन, विकिरण, समुद्री व थल समीर' },
      { num: 3, en: 'Acids, Bases and Salts', hi: 'अम्ल, क्षारक और लवण', term: 1, focusEn: 'Litmus, turmeric, china rose indicators, neutralisation reaction & everyday uses', focusHi: 'लिटमस, हल्दी, गुड़हल सूचक और उदासीनीकरण अभिक्रिया' },
      { num: 4, en: 'Physical and Chemical Changes', hi: 'भौतिक एवं रासायनिक परिवर्तन', term: 1, focusEn: 'Reversible vs irreversible changes, rusting of iron, galvanisation, crystallisation', focusHi: 'उत्क्रमणीय परिवर्तन, लोहे में जंग, यशदलेपन और क्रिस्टलीकरण' },
      { num: 5, en: 'Respiration in Organisms', hi: 'जीवों में श्वसन', term: 2, focusEn: 'Aerobic vs anaerobic respiration, breathing mechanism, and yeast fermentation', focusHi: 'वायवीय व अवायवीय श्वसन, श्वसन तंत्र और किण्वन' },
      { num: 6, en: 'Electric Current and Its Effects', hi: 'विद्युत धारा और इसके प्रभाव', term: 2, focusEn: 'Heating effect, fuse/MCB, magnetic effect, electromagnets, and electric bell', focusHi: 'तापीय प्रभाव, फ्यूज़/MCB, चुंबकीय प्रभाव और विद्युत घंटी' },
    ],
  },
  {
    id: 'c7-sst',
    classNum: 7,
    stream: 'general',
    code: 'SST-07',
    title: { en: 'Social Science', hi: 'सामाजिक विज्ञान' },
    bookTitle: { en: 'NCERT History, Geography & Civics VII', hi: 'NCERT इतिहास, भूगोल एवं नागरिक शास्त्र कक्षा 7' },
    description: {
      en: 'Delhi Sultans, Mughals, Earth’s interior, Atmosphere, and State Government.',
      hi: 'दिल्ली के सुल्तान, मुगल साम्राज्य, पृथ्वी की परतें, वायुमंडल और राज्य सरकार।',
    },
    chapters: [
      { num: 1, en: 'Inside Our Earth', hi: 'हमारी पृथ्वी के अंदर', term: 1, focusEn: 'Crust, mantle, core, igneous, sedimentary, metamorphic rocks & rock cycle', focusHi: 'पर्पटी, मैंटल, क्रोड, आग्नेय, अवसादी व कायांतरित शैल' },
      { num: 2, en: 'Air (Atmosphere)', hi: 'वायु (वायुमंडल)', term: 1, focusEn: 'Composition of air (78% N2, 21% O2), layers of atmosphere, winds & pressure', focusHi: 'वायु का संघटन, वायुमंडल की परतें, पवन और वायुदाब' },
      { num: 3, en: 'The Delhi Sultans', hi: 'दिल्ली के सुल्तान', term: 1, focusEn: 'Five dynasties, Raziyya Sultan, Iqta system, Alauddin Khalji & Tughluq reforms', focusHi: 'पाँच राजवंश, रज़िया सुल्तान, इक्ता प्रणाली और प्रशासनिक सुधार' },
      { num: 4, en: 'The Mughal Empire', hi: 'मुगल साम्राज्य', term: 2, focusEn: 'Babur to Aurangzeb, Mansabdari & Zabt system, Akbar’s Sulh-i-Kul policy', focusHi: 'बाबर से औरंगज़ेब, मनसबदारी, ज़ब्त व्यवस्था और सुलह-ए-कुल' },
      { num: 5, en: 'How the State Government Works', hi: 'राज्य शासन कैसे काम करता है', term: 2, focusEn: 'MLA, Legislative Assembly (Vidhan Sabha), Chief Minister, and Governor', focusHi: 'विधायक (MLA), विधानसभा, मुख्यमंत्री और राज्यपाल की भूमिका' },
    ],
  },

  // ==================== CLASS 8 ====================
  {
    id: 'c8-math',
    classNum: 8,
    stream: 'general',
    code: 'MATH-08',
    title: { en: 'Mathematics', hi: 'गणित' },
    bookTitle: { en: 'NCERT Mathematics VIII', hi: 'NCERT गणित कक्षा 8' },
    description: {
      en: 'Direct JNVST Class 9 Lateral Entry core: rational numbers, linear equations, quadrilaterals, squares/cubes, compound interest, algebraic identities, and mensuration.',
      hi: 'JNVST कक्षा 9 का मुख्य आधार: परिमेय संख्याएँ, रैखिक समीकरण, चतुर्भुज, वर्ग-घन, चक्रवृद्धि ब्याज, सर्वसमिकाएँ और क्षेत्रमिति।',
    },
    chapters: [
      { num: 1, en: 'Rational Numbers', hi: 'परिमेय संख्याएँ', term: 1, focusEn: 'Properties of rational numbers, additive & multiplicative inverse, number line', focusHi: 'परिमेय संख्याओं के गुणधर्म, योज्य व गुणात्मक प्रतिलोम' },
      { num: 2, en: 'Linear Equations in One Variable', hi: 'एक चर वाले रैखिक समीकरण', term: 1, focusEn: 'Solving equations with variables on both sides and age/number word problems', focusHi: 'दोनों पक्षों में चर वाले समीकरण और व्यावहारिक प्रश्न' },
      { num: 3, en: 'Understanding Quadrilaterals', hi: 'चतुर्भुजों को समझना', term: 1, focusEn: 'Polygon angle sum (n-2)×180°, parallelogram, rhombus, rectangle, square properties', focusHi: 'बहुभुज कोण योग, समांतर चतुर्भुज, समचतुर्भुज और वर्ग के गुण' },
      { num: 4, en: 'Squares, Cubes and Their Roots', hi: 'वर्ग, घन और उनके मूल', term: 1, focusEn: 'Pythagorean triplets, prime factorisation & division method for roots', focusHi: 'पाइथागोरस त्रिक, वर्गमूल और घनमूल ज्ञात करने की विधियाँ' },
      { num: 5, en: 'Comparing Quantities (Compound Interest)', hi: 'राशियों की तुलना (चक्रवृद्धि ब्याज)', term: 2, focusEn: 'Discount, GST, and compound interest formula A = P(1 + R/100)^n', focusHi: 'बट्टा, GST और चक्रवृद्धि ब्याज सूत्र A = P(1 + R/100)^n' },
      { num: 6, en: 'Algebraic Expressions & Factorisation', hi: 'बीजीय व्यंजक एवं गुणनखंडन', term: 2, focusEn: 'Standard identities (a+b)², (a-b)², a²-b² and splitting the middle term', focusHi: 'बीजीय सर्वसमिकाएँ (a+b)², (a-b)², a²-b² और गुणनखंडन' },
      { num: 7, en: 'Mensuration (3D Solids)', hi: 'क्षेत्रमिति (ठोस आकृतियाँ)', term: 2, focusEn: 'Area of trapezium & rhombus; surface area and volume of cube, cuboid, cylinder', focusHi: 'समलंब का क्षेत्रफल; घन, घनाभ और बेलन का पृष्ठीय क्षेत्रफल व आयतन' },
    ],
  },
  {
    id: 'c8-sci',
    classNum: 8,
    stream: 'general',
    code: 'SCI-08',
    title: { en: 'Science', hi: 'विज्ञान' },
    bookTitle: { en: 'NCERT Science VIII', hi: 'NCERT विज्ञान कक्षा 8' },
    description: {
      en: 'Crop production, microorganisms, combustion, force & pressure, friction, sound, chemical effects of current, and light.',
      hi: 'फसल उत्पादन, सूक्ष्मजीव, दहन, बल व दाब, घर्षण, ध्वनि, विद्युत धारा के रासायनिक प्रभाव और प्रकाश।',
    },
    chapters: [
      { num: 1, en: 'Crop Production and Management', hi: 'फ़सल उत्पादन एवं प्रबंध', term: 1, focusEn: 'Kharif vs Rabi crops, irrigation (drip/sprinkler), nitrogen fixation, storage', focusHi: 'खरीफ व रबी फ़सलें, ड्रिप सिंचाई, नाइट्रोजन स्थिरीकरण व भंडारण' },
      { num: 2, en: 'Microorganisms: Friend and Foe', hi: 'सूक्ष्मजीव: मित्र एवं शत्रु', term: 1, focusEn: 'Bacteria, fungi, protozoa, viruses, vaccines, pasteurisation, nitrogen cycle', focusHi: 'जीवाणु, कवक, विषाणु, टीकाकरण, पाश्चुरीकरण और नाइट्रोजन चक्र' },
      { num: 3, en: 'Combustion and Flame', hi: 'दहन और ज्वाला', term: 1, focusEn: 'Ignition temperature, fire extinguisher (CO2), zones of candle flame, calorific value', focusHi: 'ज्वलन ताप, अग्निशामक, मोमबत्ती ज्वाला के क्षेत्र व ऊष्मीय मान' },
      { num: 4, en: 'Force and Pressure', hi: 'बल तथा दाब', term: 1, focusEn: 'Contact vs non-contact forces, pressure P = F/A, liquid & atmospheric pressure', focusHi: 'संपर्क व असंपर्क बल, दाब P = F/A और वायुमंडलीय दाब' },
      { num: 5, en: 'Friction & Sound', hi: 'घर्षण और ध्वनि', term: 2, focusEn: 'Static, sliding, rolling friction; amplitude, frequency (Hz), pitch & loudness', focusHi: 'स्थैतिक, सर्पी व लोटनिक घर्षण; आयाम, आवृत्ति (Hz) और तारत्व' },
      { num: 6, en: 'Chemical Effects of Electric Current', hi: 'विद्युत धारा के रासायनिक प्रभाव', term: 2, focusEn: 'Conducting liquids, LED testers, electrolysis, and electroplating', focusHi: 'विद्युत चालन द्रव, विद्युत अपघटन और विद्युत लेपन' },
      { num: 7, en: 'Light', hi: 'प्रकाश', term: 2, focusEn: 'Laws of reflection, multiple images, human eye structure, and Braille system', focusHi: 'परावर्तन के नियम, बहु प्रतिबिंब, मानव नेत्र और ब्रेल पद्धति' },
    ],
  },
  {
    id: 'c8-sst',
    classNum: 8,
    stream: 'general',
    code: 'SST-08',
    title: { en: 'Social Science', hi: 'सामाजिक विज्ञान' },
    bookTitle: { en: 'NCERT History, Geography & Civics VIII', hi: 'NCERT इतिहास, भूगोल एवं नागरिक शास्त्र कक्षा 8' },
    description: {
      en: '1857 Revolt, Indian National Movement, Resources, Agriculture, and the Indian Constitution.',
      hi: '1857 का विद्रोह, राष्ट्रीय आंदोलन, संसाधन, कृषि और भारतीय संविधान।',
    },
    chapters: [
      { num: 1, en: 'When People Rebel: 1857 and After', hi: 'जब जनता बग़ावत करती है: 1857 और उसके बाद', term: 1, focusEn: 'Causes of 1857 Revolt, Mangal Pandey, Rani Lakshmibai, Bahadur Shah Zafar, 1858 Act', focusHi: '1857 क्रांति के कारण, मंगल पांडे, रानी लक्ष्मीबाई व परिणाम' },
      { num: 2, en: 'The Making of the National Movement (1870s–1947)', hi: 'राष्ट्रीय आंदोलन का संघटन (1870–1947)', term: 2, focusEn: 'INC formation, Partition of Bengal, Non-Cooperation, Dandi March, Quit India', focusHi: 'कांग्रेस स्थापना, असहयोग, दांडी मार्च और भारत छोड़ो आंदोलन' },
      { num: 3, en: 'Resources and Agriculture', hi: 'संसाधन एवं कृषि', term: 1, focusEn: 'Renewable vs non-renewable resources, sustainable development, major Indian crops', focusHi: 'नवीकरणीय संसाधन, सतत पोषणीय विकास और प्रमुख कृषि प्रकार' },
      { num: 4, en: 'The Indian Constitution & Judiciary', hi: 'भारतीय संविधान एवं न्यायपालिका', term: 2, focusEn: 'Fundamental Rights, Secularism, Federalism, and Independent Judiciary structure', focusHi: 'मौलिक अधिकार, धर्मनिरपेक्षता, संघवाद और स्वतंत्र न्यायपालिका' },
    ],
  },

  // ==================== CLASS 9 ====================
  {
    id: 'c9-math',
    classNum: 9,
    stream: 'general',
    code: 'MATH-09',
    title: { en: 'Mathematics', hi: 'गणित' },
    bookTitle: { en: 'NCERT Mathematics IX', hi: 'NCERT गणित कक्षा 9' },
    description: {
      en: 'Number systems, polynomials, coordinate geometry, triangles, circles, Heron’s formula, and surface areas.',
      hi: 'संख्या पद्धति, बहुपद, निर्देशांक ज्यामिति, त्रिभुज, वृत्त, हीरोन का सूत्र और पृष्ठीय क्षेत्रफल।',
    },
    chapters: [
      { num: 1, en: 'Number Systems', hi: 'संख्या पद्धति', term: 1, focusEn: 'Irrational numbers, real numbers, rationalising denominators, laws of exponents', focusHi: 'अपरिमेय व वास्तविक संख्याएँ, हर का परिमेयकरण और घातांक नियम' },
      { num: 2, en: 'Polynomials', hi: 'बहुपद', term: 1, focusEn: 'Degree, zeroes, Remainder & Factor theorem, cubic algebraic identities', focusHi: 'बहुपद की घात, शून्यक, गुणनखंड प्रमेय और बीजीय सर्वसमिकाएँ' },
      { num: 3, en: 'Coordinate Geometry & Linear Equations', hi: 'निर्देशांक ज्यामिति और दो चरों वाले रैखिक समीकरण', term: 1, focusEn: 'Cartesian plane quadrants, abscissa/ordinate, ax + by + c = 0 graphs', focusHi: 'कार्तीय तल के चतुर्थांश, भुज-कोटि और रैखिक समीकरण आलेख' },
      { num: 4, en: 'Lines, Angles & Triangles', hi: 'रेखाएँ, कोण एवं त्रिभुज', term: 1, focusEn: 'Parallel line axioms, congruence criteria (SAS, ASA, SSS, RHS), isosceles properties', focusHi: 'समांतर रेखाएँ, सर्वांगसमता नियम (SAS, ASA, SSS, RHS)' },
      { num: 5, en: 'Circles', hi: 'वृत्त', term: 2, focusEn: 'Chords equidistant from centre, angle subtended at centre = 2× angle at circle, cyclic quadrilateral', focusHi: 'जीवा प्रमेय, केंद्र पर बना कोण और चक्रीय चतुर्भुज' },
      { num: 6, en: 'Heron’s Formula & Surface Areas', hi: 'हीरोन का सूत्र और पृष्ठीय क्षेत्रफल एवं आयतन', term: 2, focusEn: 'Area = √[s(s-a)(s-b)(s-c)], cones, spheres, and hemispheres', focusHi: 'हीरोन का सूत्र, शंकु, गोला और अर्धगोले का क्षेत्रफल व आयतन' },
    ],
  },
  {
    id: 'c9-sci',
    classNum: 9,
    stream: 'general',
    code: 'SCI-09',
    title: { en: 'Science', hi: 'विज्ञान' },
    bookTitle: { en: 'NCERT Science IX', hi: 'NCERT विज्ञान कक्षा 9' },
    description: {
      en: 'Matter, atoms & molecules, cell biology, motion, Newton’s laws, gravitation, work & energy, and sound.',
      hi: 'पदार्थ, परमाणु व अणु, कोशिका, गति, न्यूटन के नियम, गुरुत्वाकर्षण, कार्य-ऊर्जा और ध्वनि।',
    },
    chapters: [
      { num: 1, en: 'Matter in Our Surroundings', hi: 'हमारे आस-पास के पदार्थ', term: 1, focusEn: 'States of matter, latent heat, sublimation, evaporation cooling, Kelvin-Celsius', focusHi: 'पदार्थ की अवस्थाएँ, गुप्त ऊष्मा, ऊर्ध्वपातन और वाष्पीकरण' },
      { num: 2, en: 'Atoms and Molecules', hi: 'परमाणु एवं अणु', term: 1, focusEn: 'Law of conservation of mass, constant proportions, Dalton’s theory, molecular mass', focusHi: 'द्रव्यमान संरक्षण, स्थिर अनुपात नियम, डाल्टन सिद्धांत व आणविक द्रव्यमान' },
      { num: 3, en: 'The Fundamental Unit of Life (Cell)', hi: 'जीवन की मौलिक इकाई (कोशिका)', term: 1, focusEn: 'Prokaryotic vs eukaryotic cells, osmosis, mitochondria, plastids, lysosomes, ER', focusHi: 'कोशिकांग — माइटोकॉन्ड्रिया, लाइसोसोम, प्लास्टिड, परासरण और केंद्रक' },
      { num: 4, en: 'Motion', hi: 'गति', term: 1, focusEn: 'Distance vs displacement, v = u + at, s = ut + ½at², v² - u² = 2as, uniform circular motion', focusHi: 'दूरी व विस्थापन, गति के तीन समीकरण और एकसमान वृत्तीय गति' },
      { num: 5, en: 'Force and Laws of Motion', hi: 'बल तथा गति के नियम', term: 2, focusEn: 'Inertia, Newton’s three laws, F = ma, momentum (p = mv), and conservation of momentum', focusHi: 'जड़त्व, न्यूटन के तीनों नियम, F = ma और संवेग संरक्षण' },
      { num: 6, en: 'Gravitation & Work-Energy', hi: 'गुरुत्वाकर्षण तथा कार्य और ऊर्जा', term: 2, focusEn: 'Universal law F = Gm₁m₂/r², free fall, Archimedes’ principle, KE = ½mv², PE = mgh', focusHi: 'सार्वत्रिक गुरुत्वाकर्षण, आर्किमिडीज सिद्धांत, गतिज व स्थितिज ऊर्जा' },
    ],
  },
  {
    id: 'c9-sst',
    classNum: 9,
    stream: 'general',
    code: 'SST-09',
    title: { en: 'Social Science', hi: 'सामाजिक विज्ञान' },
    bookTitle: { en: 'NCERT History, Geography, Civics & Economics IX', hi: 'NCERT सामाजिक विज्ञान कक्षा 9' },
    description: {
      en: 'French Revolution, Nazism, India’s physical features, climate, constitutional design, and poverty.',
      hi: 'फ्रांसीसी क्रांति, नात्सीवाद, भारत का भौतिक स्वरूप, जलवायु, संविधान निर्माण और निर्धनता।',
    },
    chapters: [
      { num: 1, en: 'The French Revolution', hi: 'फ्रांसीसी क्रांति', term: 1, focusEn: 'Three Estates, Bastille (14 July 1789), Reign of Terror, Declaration of Rights', focusHi: 'तीन एस्टेट, बास्तील का पतन (1789), आतंक राज और मानवाधिकार घोषणा' },
      { num: 2, en: 'India — Size and Physical Features', hi: 'भारत — आकार, स्थिति एवं भौतिक स्वरूप', term: 1, focusEn: 'Tropic of Cancer, IST 82°30′E, Himalayas, Northern Plains, Deccan Plateau', focusHi: 'कर्क रेखा, मानक याम्योत्तर, हिमालय, उत्तरी मैदान और प्रायद्वीपीय पठार' },
      { num: 3, en: 'What is Democracy? Constitutional Design', hi: 'लोकतंत्र क्या? और संविधान निर्माण', term: 1, focusEn: 'Features of democracy, Indian Constituent Assembly, Preamble key ideals', focusHi: 'लोकतंत्र की विशेषताएँ, संविधान सभा और प्रस्तावना के आदर्श' },
      { num: 4, en: 'Poverty as a Challenge & Food Security', hi: 'निर्धनता: एक चुनौती और खाद्य सुरक्षा', term: 2, focusEn: 'Poverty line, MGNREGA, PDS buffer stock, and Green Revolution role', focusHi: 'निर्धनता रेखा, मनरेगा, सार्वजनिक वितरण प्रणाली (PDS) व बफर स्टॉक' },
    ],
  },

  // ==================== CLASS 10 (CBSE BOARD) ====================
  {
    id: 'c10-math',
    classNum: 10,
    stream: 'general',
    code: 'MATH-10',
    title: { en: 'Mathematics (Board)', hi: 'गणित (बोर्ड)' },
    bookTitle: { en: 'NCERT Mathematics X', hi: 'NCERT गणित कक्षा 10' },
    description: {
      en: 'High-weightage CBSE Board topics: Real Numbers, Quadratic Equations, AP, Triangles, Trigonometry, Circles, Statistics & Probability.',
      hi: 'CBSE बोर्ड के प्रमुख अध्याय: वास्तविक संख्याएँ, द्विघात समीकरण, समांतर श्रेढ़ी, त्रिकोणमिति, वृत्त, सांख्यिकी और प्रायिकता।',
    },
    chapters: [
      { num: 1, en: 'Real Numbers', hi: 'वास्तविक संख्याएँ', term: 1, focusEn: 'Fundamental Theorem of Arithmetic, HCF × LCM = a × b, irrationality proofs', focusHi: 'अंकगणित की आधारभूत प्रमेय, HCF × LCM = a × b और अपरिमेयता सिद्ध करना' },
      { num: 2, en: 'Polynomials & Pair of Linear Equations', hi: 'बहुपद एवं दो चर वाले रैखिक समीकरण युग्म', term: 1, focusEn: 'Sum/product of zeroes (α+β=-b/a), consistent/inconsistent/parallel ratio tests', focusHi: 'शून्यकों का योग व गुणनफल और समीकरण युग्म के हल की शर्तें' },
      { num: 3, en: 'Quadratic Equations', hi: 'द्विघात समीकरण', term: 1, focusEn: 'Quadratic formula, Discriminant D = b² - 4ac, nature of roots', focusHi: 'द्विघात सूत्र, विविक्तकर D = b² - 4ac और मूलों की प्रकृति' },
      { num: 4, en: 'Arithmetic Progressions (AP)', hi: 'समांतर श्रेढ़ियाँ (AP)', term: 1, focusEn: 'nth term aₙ = a + (n-1)d and sum Sₙ = n/2[2a + (n-1)d]', focusHi: 'nवाँ पद aₙ = a + (n-1)d और n पदों का योग Sₙ' },
      { num: 5, en: 'Triangles (Similarity & BPT)', hi: 'त्रिभुज (समरूपता एवं BPT)', term: 2, focusEn: 'Thales / Basic Proportionality Theorem (BPT) and AA, SAS, SSS similarity', focusHi: 'आधारभूत समानुपातिकता प्रमेय (थेल्स प्रमेय) और समरूपता कसौटियाँ' },
      { num: 6, en: 'Introduction to Trigonometry', hi: 'त्रिकोणमिति का परिचय', term: 2, focusEn: 'sin, cos, tan ratios, standard angles (0°–90°), sin²θ + cos²θ = 1 identities', focusHi: 'त्रिकोणमितीय अनुपात, मानक कोण और sin²θ + cos²θ = 1 सर्वसमिकाएँ' },
      { num: 7, en: 'Statistics & Probability', hi: 'सांख्यिकी और प्रायिकता', term: 2, focusEn: 'Grouped Mean, Median, Mode, empirical relation 3 Median = Mode + 2 Mean, P(E)', focusHi: 'वर्गीकृत माध्य, माध्यक, बहुलक और प्रायिकता P(E)' },
    ],
  },
  {
    id: 'c10-sci',
    classNum: 10,
    stream: 'general',
    code: 'SCI-10',
    title: { en: 'Science (Board)', hi: 'विज्ञान (बोर्ड)' },
    bookTitle: { en: 'NCERT Science X', hi: 'NCERT विज्ञान कक्षा 10' },
    description: {
      en: 'Chemical reactions, acids/bases/salts, carbon compounds, life processes, heredity, optics, electricity & magnetism.',
      hi: 'रासायनिक अभिक्रियाएँ, अम्ल-क्षारक-लवण, कार्बन यौगिक, जैव प्रक्रम, आनुवंशिकता, प्रकाश और विद्युत।',
    },
    chapters: [
      { num: 1, en: 'Chemical Reactions and Equations', hi: 'रासायनिक अभिक्रियाएँ एवं समीकरण', term: 1, focusEn: 'Combination, decomposition, displacement, double displacement, redox, rancidity', focusHi: 'संयोजन, वियोजन, विस्थापन, द्विविस्थापन, रेडॉक्स और विकृतगंधिता' },
      { num: 2, en: 'Acids, Bases and Salts', hi: 'अम्ल, क्षारक एवं लवण', term: 1, focusEn: 'pH scale, chlor-alkali process, Bleaching powder, Baking soda, Washing soda, POP', focusHi: 'pH स्केल, क्लोर-क्षार प्रक्रिया, विरंजक चूर्ण, बेकिंग सोडा व POP' },
      { num: 3, en: 'Metals, Non-metals & Carbon Compounds', hi: 'धातु-अधातु एवं कार्बन और उसके यौगिक', term: 1, focusEn: 'Reactivity series, ionic bonds, homologous series, ethanol, ethanoic acid, soaps', focusHi: 'सक्रियता श्रेणी, आयनिक बंध, समजातीय श्रेणी, एथेनॉल व साबुन' },
      { num: 4, en: 'Life Processes', hi: 'जैव प्रक्रम', term: 1, focusEn: 'Photosynthesis, human digestion, aerobic/anaerobic breakdown, double circulation, nephron', focusHi: 'प्रकाश संश्लेषण, पाचन, दोहरा परिसंचरण और वृक्काणु (नेफ्रॉन)' },
      { num: 5, en: 'Light — Reflection and Refraction', hi: 'प्रकाश — परावर्तन तथा अपवर्तन', term: 2, focusEn: 'Mirror formula 1/v + 1/u = 1/f, lens formula, Snell’s law, magnification & power (D)', focusHi: 'दर्पण सूत्र, लेंस सूत्र, स्नेल का नियम, आवर्धन और लेंस की क्षमता (D)' },
      { num: 6, en: 'Electricity', hi: 'विद्युत', term: 2, focusEn: 'Ohm’s law V = IR, resistivity, series/parallel combinations, Joule heating H = I²Rt, kWh', focusHi: 'ओम का नियम V = IR, श्रेणी व पार्श्व संयोजन, जूल तापन व विद्युत शक्ति' },
      { num: 7, en: 'Magnetic Effects of Electric Current', hi: 'विद्युत धारा के चुंबकीय प्रभाव', term: 2, focusEn: 'Right-hand thumb rule, solenoid, Fleming’s left-hand rule, domestic AC circuit & earthing', focusHi: 'दक्षिण-हस्त अंगुष्ठ नियम, परिनालिका, फ्लेमिंग का वामहस्त नियम और भूसंपर्क तार' },
    ],
  },
  {
    id: 'c10-sst',
    classNum: 10,
    stream: 'general',
    code: 'SST-10',
    title: { en: 'Social Science (Board)', hi: 'सामाजिक विज्ञान (बोर्ड)' },
    bookTitle: { en: 'NCERT History, Geography, Political Science & Economics X', hi: 'NCERT सामाजिक विज्ञान कक्षा 10' },
    description: {
      en: 'Nationalism in Europe & India, Resources, Power Sharing, Federalism, and Sectors of Indian Economy.',
      hi: 'यूरोप व भारत में राष्ट्रवाद, संसाधन, सत्ता की साझेदारी, संघवाद और भारतीय अर्थव्यवस्था के क्षेत्रक।',
    },
    chapters: [
      { num: 1, en: 'Nationalism in India', hi: 'भारत में राष्ट्रवाद', term: 1, focusEn: 'Satyagraha, Rowlatt Act, Jallianwala Bagh, Non-Cooperation, Civil Disobedience, Poona Pact', focusHi: 'सत्याग्रह, रॉलट एक्ट, जलियाँवाला बाग, असहयोग, सविनय अवज्ञा व पूना पैक्ट' },
      { num: 2, en: 'Resources and Development', hi: 'संसाधन एवं विकास', term: 1, focusEn: 'Alluvial, black (regur), red, laterite soils, Rio Earth Summit 1992, soil conservation', focusHi: 'जलोढ़, काली (रेगुर), लाल, लैटेराइट मृदा और मृदा संरक्षण' },
      { num: 3, en: 'Power Sharing & Federalism', hi: 'सत्ता की साझेदारी एवं संघवाद', term: 1, focusEn: 'Belgium vs Sri Lanka models, Union/State/Concurrent lists, 1992 decentralisation', focusHi: 'बेल्जियम व श्रीलंका मॉडल, संघ-राज्य-समवर्ती सूची और विकेंद्रीकरण' },
      { num: 4, en: 'Sectors of the Indian Economy & Money/Credit', hi: 'भारतीय अर्थव्यवस्था के क्षेत्रक एवं मुद्रा-साख', term: 2, focusEn: 'Primary/Secondary/Tertiary GDP, organised vs unorganised, RBI, SHGs & formal credit', focusHi: 'प्राथमिक-द्वितीयक-तृतीयक क्षेत्रक, RBI, स्वयं सहायता समूह और औपचारिक ऋण' },
    ],
  },
  {
    id: 'c10-eng',
    classNum: 10,
    stream: 'general',
    code: 'ENG-10',
    title: { en: 'English (Board)', hi: 'अंग्रेज़ी (बोर्ड)' },
    bookTitle: { en: 'NCERT First Flight & Footprints X', hi: 'NCERT फर्स्ट फ़्लाइट कक्षा 10' },
    description: {
      en: 'Board literature themes, literary devices, modals, reported speech, and determiners.',
      hi: 'बोर्ड साहित्य, काव्य अलंकार, मॉडल्स, डायरेक्ट-इनडायरेक्ट स्पीच और डिटरमिनर्स।',
    },
    chapters: [
      { num: 1, en: 'A Letter to God & Dust of Snow', hi: 'अ लेटर टू गॉड व डस्ट ऑफ़ स्नो', term: 1, focusEn: 'Lencho’s irony and faith, Robert Frost’s symbolism and rhyme scheme', focusHi: 'लैंचो की आस्था व व्यंग्य, रॉबर्ट फ्रॉस्ट की प्रतीकात्मकता' },
      { num: 2, en: 'Nelson Mandela: Long Walk to Freedom', hi: 'नेल्सन मंडेला: स्वतंत्रता की लंबी यात्रा', term: 1, focusEn: 'Apartheid end, twin obligations, courage definition, and reported speech', focusHi: 'रंगभेद का अंत, दोहरे दायित्व, साहस की परिभाषा और वाक्य परिवर्तन' },
      { num: 3, en: 'Glimpses of India & The Sermon at Benares', hi: 'भारत की झलकियाँ और बनारस का उपदेश', term: 2, focusEn: 'Goa baker, Coorg, Assam tea, Buddha’s Kisa Gotami lesson on mortality', focusHi: 'गोवा, कुर्ग, असम चाय और महात्मा बुद्ध का किसा गौतमी उपदेश' },
    ],
  },

  // ==================== CLASS 11 ====================
  {
    id: 'c11-phy',
    classNum: 11,
    stream: 'science',
    code: 'PHY-11',
    title: { en: 'Physics', hi: 'भौतिक विज्ञान' },
    bookTitle: { en: 'NCERT Physics XI (Part I & II)', hi: 'NCERT भौतिकी कक्षा 11' },
    description: {
      en: 'Units & dimensions, kinematics, laws of motion, rotational dynamics, thermodynamics, and waves.',
      hi: 'मात्रक और मापन, गतिकी, गति के नियम, घूर्णी गति, ऊष्मागतिकी और तरंगें।',
    },
    chapters: [
      { num: 1, en: 'Units and Measurements', hi: 'मात्रक और मापन', term: 1, focusEn: 'SI base units, dimensional formulas, significant figures, dimensional homogeneity', focusHi: 'SI मूल मात्रक, विमीय सूत्र, सार्थक अंक और विमीय विश्लेषण' },
      { num: 2, en: 'Motion in a Straight Line & Plane', hi: 'सरल रेखा एवं समतल में गति', term: 1, focusEn: 'Relative velocity, vectors, projectile range R = u²sin(2θ)/g, centripetal acceleration', focusHi: 'आपेक्षिक वेग, सदिश, प्रक्षेप्य गति का परास और अभिकेंद्र त्वरण' },
      { num: 3, en: 'Laws of Motion & Work-Energy-Power', hi: 'गति के नियम तथा कार्य, ऊर्जा और शक्ति', term: 1, focusEn: 'Banking of roads, impulse, work-energy theorem, elastic/inelastic collisions', focusHi: 'सड़क का बंकन, आवेग, कार्य-ऊर्जा प्रमेय और प्रत्यास्थ संघट्ट' },
      { num: 4, en: 'Thermodynamics', hi: 'ऊष्मागतिकी', term: 2, focusEn: 'First law ΔQ = ΔU + ΔW, isothermal/adiabatic processes, Carnot efficiency η = 1 - T₂/T₁', focusHi: 'प्रथम नियम ΔQ = ΔU + ΔW, समतापी-रुद्धोष्म प्रक्रम और कार्नो इंजन' },
      { num: 5, en: 'Oscillations and Waves', hi: 'दोलन और तरंगें', term: 2, focusEn: 'SHM T = 2π√(m/k), simple pendulum, standing waves in open/closed organ pipes', focusHi: 'सरल आवर्त गति (SHM), सरल लोलक और अप्रगामी तरंगें' },
    ],
  },
  {
    id: 'c11-chem',
    classNum: 11,
    stream: 'science',
    code: 'CHEM-11',
    title: { en: 'Chemistry', hi: 'रसायन विज्ञान' },
    bookTitle: { en: 'NCERT Chemistry XI', hi: 'NCERT रसायन विज्ञान कक्षा 11' },
    description: {
      en: 'Mole concept, atomic structure, chemical bonding, equilibrium, and organic chemistry basics.',
      hi: 'मोल संकल्पना, परमाणु संरचना, रासायनिक आबंधन, साम्यावस्था और कार्बनिक रसायन आधार।',
    },
    chapters: [
      { num: 1, en: 'Some Basic Concepts of Chemistry', hi: 'रसायन विज्ञान की कुछ मूल अवधारणाएँ', term: 1, focusEn: 'Avogadro number, molarity, molality, limiting reagent, empirical formula', focusHi: 'आवोगाद्रो संख्या, मोलरता, मोललता, सीमांत अभिकर्मक और मूलानुपाती सूत्र' },
      { num: 2, en: 'Structure of Atom', hi: 'परमाणु की संरचना', term: 1, focusEn: 'Bohr model, de Broglie wavelength λ = h/mv, Heisenberg principle, quantum numbers', focusHi: 'बोर मॉडल, डी-ब्रॉग्ली तरंगदैर्ध्य, हाइजेनबर्ग सिद्धांत व क्वांटम संख्याएँ' },
      { num: 3, en: 'Chemical Bonding and Molecular Structure', hi: 'रासायनिक आबंधन तथा आणविक संरचना', term: 1, focusEn: 'VSEPR geometry, sp/sp²/sp³ hybridisation, dipole moment, MOT bond order', focusHi: 'VSEPR ज्यामिति, संकरण, द्विध्रुव आघूर्ण और अणु कक्षक सिद्धांत' },
      { num: 4, en: 'Equilibrium', hi: 'साम्यावस्था', term: 2, focusEn: 'Kp = Kc(RT)^Δn, Le Chatelier’s principle, pH, buffers, solubility product Ksp', focusHi: 'Kp व Kc संबंध, ला-शातेलिए सिद्धांत, बफर विलयन और विलेयता गुणनफल' },
    ],
  },
  {
    id: 'c11-math',
    classNum: 11,
    stream: 'science',
    code: 'MATH-11',
    title: { en: 'Mathematics', hi: 'गणित' },
    bookTitle: { en: 'NCERT Mathematics XI', hi: 'NCERT गणित कक्षा 11' },
    description: {
      en: 'Sets, trigonometry, complex numbers, permutations & combinations, straight lines, and limits.',
      hi: 'समुच्चय, त्रिकोणमिति, सम्मिश्र संख्याएँ, क्रमचय-संचय, सरल रेखाएँ और सीमा व अवकलज।',
    },
    chapters: [
      { num: 1, en: 'Sets, Relations & Functions', hi: 'समुच्चय, संबंध एवं फलन', term: 1, focusEn: 'De Morgan’s laws, power set 2ⁿ, domain & range of standard functions', focusHi: 'डी-मॉर्गन नियम, घात समुच्चय 2ⁿ, प्रांत और परिसर' },
      { num: 2, en: 'Trigonometric Functions', hi: 'त्रिकोणमितीय फलन', term: 1, focusEn: 'Radian-degree conversion, compound angle identities, sin 2x & cos 2x formulas', focusHi: 'रेडियन-डिग्री रूपांतरण और संयुक्त कोण सर्वसमिकाएँ' },
      { num: 3, en: 'Permutations and Combinations', hi: 'क्रमचय और संचय', term: 1, focusEn: 'Fundamental counting principle, ⁿPᵣ, ⁿCᵣ = ⁿCₙ₋ᵣ, circular & word arrangements', focusHi: 'गणना का आधारभूत सिद्धांत, ⁿPᵣ और ⁿCᵣ अनुप्रयोग' },
      { num: 4, en: 'Limits and Derivatives', hi: 'सीमा और अवकलज', term: 2, focusEn: 'Standard limits (sin x/x → 1), first principle derivative, product & quotient rules', focusHi: 'मानक सीमाएँ, प्रथम सिद्धांत अवकलज और गुणन-भाग नियम' },
    ],
  },
  {
    id: 'c11-bio',
    classNum: 11,
    stream: 'science',
    code: 'BIO-11',
    title: { en: 'Biology', hi: 'जीव विज्ञान' },
    bookTitle: { en: 'NCERT Biology XI', hi: 'NCERT जीव विज्ञान कक्षा 11' },
    description: {
      en: 'Biological classification, cell cycle & mitosis/meiosis, photosynthesis, and human physiology.',
      hi: 'जीव जगत का वर्गीकरण, कोशिका चक्र, प्रकाश संश्लेषण और मानव कार्यिकी।',
    },
    chapters: [
      { num: 1, en: 'Biological Classification', hi: 'जीव जगत का वर्गीकरण', term: 1, focusEn: 'Whittaker’s Five Kingdoms (Monera, Protista, Fungi, Plantae, Animalia) & viruses', focusHi: 'व्हिटेकर की पाँच जगत प्रणाली और विषाणु' },
      { num: 2, en: 'Cell Cycle and Cell Division', hi: 'कोशिका चक्र और कोशिका विभाजन', term: 1, focusEn: 'G1-S-G2 phases, Mitosis vs Meiosis I crossing over (Pachytene)', focusHi: 'अंतरावस्था, समसूत्री और अर्धसूत्री विभाजन (जीन विनिमय)' },
      { num: 3, en: 'Photosynthesis in Higher Plants', hi: 'उच्च पादपों में प्रकाश संश्लेषण', term: 2, focusEn: 'Light reaction (PS I/II), Calvin C3 cycle, Hatch-Slack C4 pathway, Kranz anatomy', focusHi: 'प्रकाश अभिक्रिया, केल्विन C3 चक्र और C4 क्रैंज़ शारीरिकी' },
    ],
  },
  {
    id: 'c11-acc',
    classNum: 11,
    stream: 'commerce',
    code: 'ACC-11',
    title: { en: 'Accountancy', hi: 'लेखाशास्त्र' },
    bookTitle: { en: 'NCERT Financial Accounting XI', hi: 'NCERT वित्तीय लेखांकन कक्षा 11' },
    description: {
      en: 'Accounting equation, journal & ledger, trial balance, BRS, and depreciation.',
      hi: 'लेखांकन समीकरण, रोजनामचा व खाता बही, तलपट, बैंक समाधान विवरण और ह्रास।',
    },
    chapters: [
      { num: 1, en: 'Accounting Principles & Equation', hi: 'लेखांकन सिद्धांत एवं समीकरण', term: 1, focusEn: 'Assets = Liabilities + Capital, Going Concern, Accrual & Matching concepts', focusHi: 'संपत्ति = दायित्व + पूँजी, उपार्जन और मिलान अवधारणा' },
      { num: 2, en: 'Journal, Ledger & Trial Balance', hi: 'रोजनामचा, खाता बही और तलपट', term: 1, focusEn: 'Golden rules of Debit/Credit, posting, balancing, and rectifying errors', focusHi: 'डेबिट-क्रेडिट के स्वर्णिम नियम, खतौनी और तलपट मिलान' },
      { num: 3, en: 'Bank Reconciliation & Depreciation', hi: 'बैंक समाधान विवरण एवं मूल्यह्रास', term: 2, focusEn: 'Cash book vs Pass book differences, Straight Line (SLM) vs Written Down Value (WDV)', focusHi: 'रोकड़ बही व पासबुक अंतर, सीधी रेखा व घटती शेष ह्रास विधि' },
    ],
  },
  {
    id: 'c11-econ',
    classNum: 11,
    stream: 'humanities',
    code: 'ECON-11',
    title: { en: 'Economics & Political Theory', hi: 'अर्थशास्त्र एवं राजनीति सिद्धांत' },
    bookTitle: { en: 'NCERT Microeconomics & Constitution at Work XI', hi: 'NCERT व्यष्टि अर्थशास्त्र एवं भारतीय संविधान कक्षा 11' },
    description: {
      en: 'Consumer equilibrium, demand elasticity, production function, and Indian Constitution rights.',
      hi: 'उपभोक्ता संतुलन, माँग की लोच, उत्पादन फलन और भारतीय संविधान के सिद्धांत।',
    },
    chapters: [
      { num: 1, en: 'Consumer’s Equilibrium & Elasticity of Demand', hi: 'उपभोक्ता संतुलन एवं माँग की लोच', term: 1, focusEn: 'Law of Diminishing Marginal Utility, Indifference Curve, Price Elasticity Ed', focusHi: 'सीमांत उपयोगिता ह्रास नियम, उदासीनता वक्र और माँग की कीमत लोच' },
      { num: 2, en: 'Production, Cost & Revenue', hi: 'उत्पादन, लागत एवं आगम', term: 2, focusEn: 'Law of Variable Proportions, MC-AC relation, and Producer Equilibrium (MC=MR)', focusHi: 'परिवर्ती अनुपात नियम, सीमांत व औसत लागत संबंध' },
      { num: 3, en: 'Rights in the Indian Constitution', hi: 'भारतीय संविधान में अधिकार', term: 2, focusEn: 'Six Fundamental Rights (Articles 14–32), Habeas Corpus & Writ jurisdiction', focusHi: 'छह मौलिक अधिकार (अनुच्छेद 14–32) और संवैधानिक उपचार (रिट)' },
    ],
  },

  // ==================== CLASS 12 (CBSE BOARD) ====================
  {
    id: 'c12-phy',
    classNum: 12,
    stream: 'science',
    code: 'PHY-12',
    title: { en: 'Physics (Board)', hi: 'भौतिक विज्ञान (बोर्ड)' },
    bookTitle: { en: 'NCERT Physics XII (Part I & II)', hi: 'NCERT भौतिकी कक्षा 12' },
    description: {
      en: 'Electrostatics, current electricity, EMI & AC, ray/wave optics, dual nature, and semiconductors.',
      hi: 'स्थिरवैद्युतिकी, विद्युत धारा, विद्युत चुंबकीय प्रेरण, प्रकाशिकी और अर्धचालक।',
    },
    chapters: [
      { num: 1, en: 'Electric Charges, Fields & Gauss’s Law', hi: 'विद्युत आवेश, क्षेत्र एवं गॉस का नियम', term: 1, focusEn: 'Coulomb’s law, electric dipole torque τ = pE sinθ, Gauss flux Φ = q/ε₀', focusHi: 'कूलॉम का नियम, विद्युत द्विध्रुव आघूर्ण और गॉस प्रमेय Φ = q/ε₀' },
      { num: 2, en: 'Current Electricity', hi: 'विद्युत धारा', term: 1, focusEn: 'Drift velocity, Kirchhoff’s laws (KCL/KVL), Wheatstone bridge, internal resistance', focusHi: 'अपवाह वेग, किरचॉफ के नियम और व्हीटस्टोन सेतु' },
      { num: 3, en: 'Electromagnetic Induction & AC', hi: 'विद्युत चुंबकीय प्रेरण एवं प्रत्यावर्ती धारा', term: 1, focusEn: 'Faraday’s & Lenz’s law, LCR resonance ω = 1/√(LC), transformer turns ratio', focusHi: 'फ़ैराडे व लेंज़ का नियम, LCR अनुनाद और ट्रांसफ़ॉर्मर' },
      { num: 4, en: 'Ray & Wave Optics', hi: 'किरण एवं तरंग प्रकाशिकी', term: 2, focusEn: 'Total internal reflection, Lens Maker formula, YDSE fringe width β = λD/d', focusHi: 'पूर्ण आंतरिक परावर्तन, लेंस निर्माता सूत्र और यंग द्वि-झिरी प्रयोग' },
      { num: 5, en: 'Dual Nature, Atoms & Semiconductors', hi: 'द्वैत प्रकृति, परमाणु एवं अर्धचालक इलेक्ट्रॉनिकी', term: 2, focusEn: 'Einstein photoelectric equation Kmax = hν - φ₀, p-n junction diode & full-wave rectifier', focusHi: 'आइंस्टीन प्रकाश-विद्युत समीकरण, p-n संधि डायोड और दिष्टकारी' },
    ],
  },
  {
    id: 'c12-chem',
    classNum: 12,
    stream: 'science',
    code: 'CHEM-12',
    title: { en: 'Chemistry (Board)', hi: 'रसायन विज्ञान (बोर्ड)' },
    bookTitle: { en: 'NCERT Chemistry XII', hi: 'NCERT रसायन विज्ञान कक्षा 12' },
    description: {
      en: 'Solutions, electrochemistry, chemical kinetics, coordination compounds, and organic named reactions.',
      hi: 'विलयन, वैद्युतरसायन, रासायनिक बलगतिकी, उपसहसंयोजन यौगिक और कार्बनिक अभिक्रियाएँ।',
    },
    chapters: [
      { num: 1, en: 'Solutions', hi: 'विलयन', term: 1, focusEn: 'Raoult’s law, ideal vs non-ideal azeotropes, colligative properties, van’t Hoff factor i', focusHi: 'राउल्ट का नियम, अणुसंख्य गुणधर्म और वांट हॉफ गुणांक i' },
      { num: 2, en: 'Electrochemistry & Chemical Kinetics', hi: 'वैद्युतरसायन एवं रासायनिक बलगतिकी', term: 1, focusEn: 'Nernst equation, Kohlrausch law, first-order half-life t½ = 0.693/k, Arrhenius equation', focusHi: 'नर्न्स्ट समीकरण, कोलराउश नियम, प्रथम कोटि अर्धायु और आर्रेनियस समीकरण' },
      { num: 3, en: 'Coordination Compounds', hi: 'उपसहसंयोजन यौगिक', term: 1, focusEn: 'IUPAC naming, Werner’s theory, CFT splitting (Δ₀), spectrochemical series', focusHi: 'IUPAC नामकरण, वर्नर सिद्धांत और क्रिस्टल क्षेत्र विपाटन (CFT)' },
      { num: 4, en: 'Aldehydes, Ketones, Carboxylic Acids & Amines', hi: 'ऐल्डिहाइड, कीटोन, कार्बोक्सिलिक अम्ल एवं ऐमीन', term: 2, focusEn: 'Aldol condensation, Cannizzaro, Tollens’/Fehling’s test, Hoffmann bromamide & Gabriel synthesis', focusHi: 'ऐल्डोल, कैनिज़ारो, टॉलेन परीक्षण और हॉफमान ब्रोमामाइड अभिक्रिया' },
    ],
  },
  {
    id: 'c12-math',
    classNum: 12,
    stream: 'science',
    code: 'MATH-12',
    title: { en: 'Mathematics (Board)', hi: 'गणित (बोर्ड)' },
    bookTitle: { en: 'NCERT Mathematics XII', hi: 'NCERT गणित कक्षा 12' },
    description: {
      en: 'Matrices & determinants, continuity & differentiability, integrals, differential equations, vectors, and Bayes’ theorem.',
      hi: 'आव्यूह व सारणिक, सांतत्य व अवकलनीयता, समाकलन, अवकल समीकरण, सदिश और बेज़ प्रमेय।',
    },
    chapters: [
      { num: 1, en: 'Matrices and Determinants', hi: 'आव्यूह और सारणिक', term: 1, focusEn: 'Symmetric/skew-symmetric matrices, A⁻¹ = adj(A)/|A|, solving linear systems AX = B', focusHi: 'सममित आव्यूह, व्युत्क्रम आव्यूह A⁻¹ और रैखिक निकाय का हल' },
      { num: 2, en: 'Continuity, Differentiability & Applications', hi: 'सांतत्य, अवकलनीयता और अवकलज के अनुप्रयोग', term: 1, focusEn: 'Chain rule, implicit differentiation, increasing/decreasing functions, maxima & minima', focusHi: 'श्रृंखला नियम, वर्धमान-ह्रासमान फलन और उच्चतम-निम्नतम मान' },
      { num: 3, en: 'Integrals & Differential Equations', hi: 'समाकलन एवं अवकल समीकरण', term: 2, focusEn: 'Integration by substitution/parts, King’s property, order/degree, linear DE integrating factor', focusHi: 'प्रतिस्थापन व खंडशः समाकलन, कोटि-घात और रैखिक अवकल समीकरण' },
      { num: 4, en: 'Vectors, 3D Geometry & Probability', hi: 'सदिश, त्रिविमीय ज्यामिति एवं प्रायिकता', term: 2, focusEn: 'Dot & cross product, shortest distance between skew lines, conditional probability & Bayes’ theorem', focusHi: 'अदिश व सदिश गुणन, विषमतलीय रेखाओं की न्यूनतम दूरी और बेज़ प्रमेय' },
    ],
  },
  {
    id: 'c12-bio',
    classNum: 12,
    stream: 'science',
    code: 'BIO-12',
    title: { en: 'Biology (Board)', hi: 'जीव विज्ञान (बोर्ड)' },
    bookTitle: { en: 'NCERT Biology XII', hi: 'NCERT जीव विज्ञान कक्षा 12' },
    description: {
      en: 'Reproduction, Mendel & molecular genetics, biotechnology (PCR/rDNA), and ecology.',
      hi: 'जनन, वंशागति के आणविक आधार, जैव प्रौद्योगिकी (PCR/rDNA) और पारिस्थितिकी।',
    },
    chapters: [
      { num: 1, en: 'Principles of Inheritance & Molecular Basis', hi: 'वंशागति के सिद्धांत एवं आणविक आधार', term: 1, focusEn: 'Mendel’s laws, incomplete dominance, DNA replication, lac operon, genetic code', focusHi: 'मेंडल के नियम, DNA प्रतिकृति, लैक ऑपेरॉन और आनुवंशिक कूट' },
      { num: 2, en: 'Biotechnology: Principles and Applications', hi: 'जैव प्रौद्योगिकी: सिद्धांत एवं उपयोग', term: 2, focusEn: 'Restriction enzymes (EcoRI), gel electrophoresis, PCR steps, Bt cotton, RNAi', focusHi: 'प्रतिबंधन एंजाइम, जेल इलेक्ट्रोफोरेसिस, PCR और Bt कपास' },
      { num: 3, en: 'Human Health, Immunity & Ecology', hi: 'मानव स्वास्थ्य, प्रतिरक्षा एवं पारिस्थितिकी', term: 2, focusEn: 'Active/passive immunity, ELISA/HIV, ecological pyramids, 10% Lindeman energy law', focusHi: 'सक्रिय-निष्क्रिय प्रतिरक्षा, पारिस्थितिक पिरामिड और 10% ऊर्जा नियम' },
    ],
  },
  {
    id: 'c12-comm',
    classNum: 12,
    stream: 'commerce',
    code: 'COMM-12',
    title: { en: 'Accountancy & Business Studies', hi: 'लेखाशास्त्र एवं व्यवसाय अध्ययन' },
    bookTitle: { en: 'NCERT Accountancy & Business Studies XII', hi: 'NCERT लेखाशास्त्र एवं व्यवसाय अध्ययन कक्षा 12' },
    description: {
      en: 'Partnership goodwill, share capital, ratio analysis, Fayol/Taylor principles, and financial markets.',
      hi: 'साझेदारी ख्याति, अंश पूँजी, अनुपात विश्लेषण, प्रबंधन सिद्धांत और वित्तीय बाज़ार।',
    },
    chapters: [
      { num: 1, en: 'Partnership Accounts & Goodwill', hi: 'साझेदारी लेखांकन एवं ख्याति', term: 1, focusEn: 'Sacrificing/gaining ratio, Super Profit & Average Profit goodwill, Revaluation Account', focusHi: 'त्याग व लाभ अनुपात, अधिलाभ ख्याति और पुनर्मूल्यांकन खाता' },
      { num: 2, en: 'Accounting for Share Capital & Cash Flow', hi: 'अंश पूँजी लेखांकन एवं रोकड़ प्रवाह विवरण', term: 2, focusEn: 'Pro-rata allotment, forfeiture/reissue, AS-3 Operating/Investing/Financing activities', focusHi: 'आनुपातिक आवंटन, अंश हरण और AS-3 रोकड़ प्रवाह क्रियाएँ' },
      { num: 3, en: 'Principles of Management & SEBI', hi: 'प्रबंध के सिद्धांत एवं वित्तीय बाज़ार (SEBI)', term: 2, focusEn: 'Fayol’s 14 principles, Taylor’s scientific management, Money vs Capital market, SEBI role', focusHi: 'फ़ेयोल के 14 सिद्धांत, टेलर का वैज्ञानिक प्रबंध और SEBI के कार्य' },
    ],
  },
  {
    id: 'c12-hum',
    classNum: 12,
    stream: 'humanities',
    code: 'HUM-12',
    title: { en: 'Macroeconomics & History', hi: 'समष्टि अर्थशास्त्र एवं इतिहास' },
    bookTitle: { en: 'NCERT Macroeconomics & Indian History XII', hi: 'NCERT समष्टि अर्थशास्त्र एवं भारतीय इतिहास कक्षा 12' },
    description: {
      en: 'National income (GDP), money multiplier, government budget, Harappa to Constitution framing.',
      hi: 'राष्ट्रीय आय (GDP), मुद्रा गुणक, सरकारी बजट और भारतीय इतिहास के विषय।',
    },
    chapters: [
      { num: 1, en: 'National Income & Money Banking', hi: 'राष्ट्रीय आय एवं मुद्रा और बैंकिंग', term: 1, focusEn: 'GDPmp vs NNPfc, Value Added/Income/Expenditure methods, RBI repo rate & CRR', focusHi: 'GDP व राष्ट्रीय आय गणना विधियाँ, RBI रेपो दर और साख नियंत्रण' },
      { num: 2, en: 'Government Budget & Balance of Payments', hi: 'सरकारी बजट एवं भुगतान संतुलन', term: 2, focusEn: 'Revenue vs Capital receipts, Fiscal Deficit, Current vs Capital account BoP', focusHi: 'राजस्व व पूँजीगत प्राप्तियाँ, राजकोषीय घाटा और भुगतान संतुलन' },
      { num: 3, en: 'Mahatma Gandhi & Framing the Constitution', hi: 'महात्मा गांधी और संविधान का निर्माण', term: 2, focusEn: 'Champaran, Salt Satyagraha, Objectives Resolution, Dr. B.R. Ambedkar Drafting Committee', focusHi: 'चंपारण, नमक सत्याग्रह, उद्देश्य प्रस्ताव और प्रारूप समिति' },
    ],
  },
];
