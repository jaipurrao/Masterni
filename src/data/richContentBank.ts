import type {
  BilingualText,
  ChapterDefinition,
  ChapterRevisionNotes,
  FormulaItem,
  GradeNumber,
  QuizQuestion,
  SubjectDefinition,
} from '../types/curriculum';
import { RAW_CURRICULUM, type RawChapterMeta, type RawSubjectMeta } from './curriculumRegistry';

interface SeedQuestion {
  prompt: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BilingualText;
  difficulty: 'Foundation' | 'Standard' | 'Exam';
}

interface ChapterRichOverride {
  notes?: Partial<ChapterRevisionNotes>;
  questions: SeedQuestion[];
}

const b = (en: string, hi: string): BilingualText => ({ en, hi });

/**
 * Curated bilingual NCERT/CBSE question bank & formula notes indexed by chapterId
 * (`<subjectId>-ch<num>`). Covers every grade from Class 4 through Class 12.
 */
const CHAPTER_RICH_BANK: Record<string, ChapterRichOverride> = {
  // ===== CLASS 4 =====
  'c4-math-ch1': {
    notes: {
      formulasOrTerms: [
        { label: b('Faces of a Brick (Cuboid)', 'ईंट (घनाभ) के फलक'), expression: '6 Rectangular Faces', note: b('Opposite faces are equal in size.', 'विपरीत फलक आकार में बराबर होते हैं।') },
        { label: b('Edges & Vertices', 'किनारे और कोने'), expression: '12 Edges · 8 Vertices', note: b('Every brick has 8 corners.', 'प्रत्येक ईंट के 8 कोने होते हैं।') },
      ],
    },
    questions: [
      {
        prompt: b('How many faces does a standard rectangular brick have?', 'एक सामान्य आयताकार ईंट में कितने फलक (सतहें) होते हैं?'),
        options: [b('4', '4'), b('6', '6'), b('8', '8'), b('12', '12')],
        correctIndex: 1,
        explanation: b('A brick is shaped like a cuboid, which always has 6 rectangular faces.', 'ईंट घनाभ (cuboid) के आकार की होती है, जिसमें 6 आयताकार फलक होते हैं।'),
        difficulty: 'Foundation',
      },
      {
        prompt: b('If 1,000 bricks cost ₹2,000, what is the cost of 500 bricks?', 'यदि 1,000 ईंटों की कीमत ₹2,000 है, तो 500 ईंटों की कीमत क्या होगी?'),
        options: [b('₹500', '₹500'), b('₹1,000', '₹1,000'), b('₹1,500', '₹1,500'), b('₹2,500', '₹2,500')],
        correctIndex: 1,
        explanation: b('500 is half of 1,000, so the cost is half of ₹2,000 = ₹1,000.', '500, 1,000 का आधा है, इसलिए कीमत ₹2,000 का आधा = ₹1,000 होगी।'),
        difficulty: 'Standard',
      },
      {
        prompt: b('How many edges does a single brick have?', 'एक ईंट में कुल कितने किनारे (Edges) होते हैं?'),
        options: [b('6', '6'), b('8', '8'), b('10', '10'), b('12', '12')],
        correctIndex: 3,
        explanation: b('A cuboid brick has 4 top edges, 4 bottom edges, and 4 vertical edges = 12 edges.', 'एक घनाभ ईंट में 4 ऊपर, 4 नीचे और 4 खड़े किनारे = कुल 12 किनारे होते हैं।'),
        difficulty: 'Foundation',
      },
    ],
  },
  'c4-math-ch2': {
    notes: {
      formulasOrTerms: [
        { label: b('Metre to Centimetre', 'मीटर से सेंटीमीटर'), expression: '1 m = 100 cm', note: b('Multiply metres by 100 to get cm.', 'सेंटीमीटर के लिए मीटर को 100 से गुणा करें।') },
        { label: b('Kilometre to Metre', 'किलोमीटर से मीटर'), expression: '1 km = 1,000 m', note: b('Half a kilometre = 500 m.', 'आधा किलोमीटर = 500 मीटर।') },
      ],
    },
    questions: [
      {
        prompt: b('How many centimetres are there in 3 metres 45 centimetres?', '3 मीटर 45 सेंटीमीटर में कुल कितने सेंटीमीटर होते हैं?'),
        options: [b('345 cm', '345 सेमी'), b('3045 cm', '3045 सेमी'), b('75 cm', '75 सेमी'), b('3450 cm', '3450 सेमी')],
        correctIndex: 0,
        explanation: b('3 m = 300 cm. Adding 45 cm gives 300 + 45 = 345 cm.', '3 मीटर = 300 सेमी। 45 सेमी जोड़ने पर 300 + 45 = 345 सेमी प्राप्त होता है।'),
        difficulty: 'Foundation',
      },
      {
        prompt: b('A circular running track is 400 m long. How many rounds make 2 km?', 'एक गोलाकार दौड़ ट्रैक 400 मीटर लंबा है। 2 किमी पूरा करने के लिए कितने चक्कर लगाने होंगे?'),
        options: [b('4 rounds', '4 चक्कर'), b('5 rounds', '5 चक्कर'), b('6 rounds', '6 चक्कर'), b('8 rounds', '8 चक्कर')],
        correctIndex: 1,
        explanation: b('2 km = 2,000 m. Number of rounds = 2000 ÷ 400 = 5 rounds.', '2 किमी = 2,000 मीटर। चक्करों की संख्या = 2000 ÷ 400 = 5 चक्कर।'),
        difficulty: 'Standard',
      },
    ],
  },
  'c4-math-ch5': {
    questions: [
      {
        prompt: b('A bottle holds 1 litre (1000 ml) of milk. How much is three-quarters (3/4) of a litre?', 'एक बोतल में 1 लीटर (1000 मिली) दूध आता है। तीन-चौथाई (3/4) लीटर कितना होगा?'),
        options: [b('250 ml', '250 मिली'), b('500 ml', '500 मिली'), b('750 ml', '750 मिली'), b('800 ml', '800 मिली')],
        correctIndex: 2,
        explanation: b('1/4 of 1000 ml = 250 ml. Therefore, 3/4 = 3 × 250 = 750 ml.', '1000 मिली का 1/4 = 250 मिली। अतः 3/4 = 3 × 250 = 750 मिली।'),
        difficulty: 'Standard',
      },
      {
        prompt: b('Which fraction is equal to 1/2?', 'निम्नलिखित में से कौन-सा भिन्न 1/2 के बराबर है?'),
        options: [b('2/6', '2/6'), b('3/6', '3/6'), b('3/4', '3/4'), b('1/4', '1/4')],
        correctIndex: 1,
        explanation: b('Dividing numerator and denominator of 3/6 by 3 gives 1/2.', '3/6 के अंश और हर को 3 से भाग देने पर 1/2 मिलता है।'),
        difficulty: 'Foundation',
      },
    ],
  },
  'c4-evs-ch1': {
    questions: [
      {
        prompt: b('In which Indian state do children commonly cross small rivers using a wooden boat called a "Vallam"?', 'भारत के किस राज्य में बच्चे छोटी नदियों को पार करने के लिए "वल्लम" नामक लकड़ी की नाव का उपयोग करते हैं?'),
        options: [b('Rajasthan', 'राजस्थान'), b('Kerala', 'केरल'), b('Ladakh', 'लद्दाख'), b('Assam', 'असम')],
        correctIndex: 1,
        explanation: b('In parts of Kerala, children use a small wooden boat called a Vallam to reach school.', 'केरल के कुछ भागों में बच्चे स्कूल जाने के लिए वल्लम (छोटी लकड़ी की नाव) का उपयोग करते हैं।'),
        difficulty: 'Foundation',
      },
      {
        prompt: b('Where are bamboo bridges mainly used by students to walk to school during heavy rains?', 'भारी वर्षा के समय बच्चे स्कूल जाने के लिए बाँस के पुल मुख्यतः कहाँ उपयोग करते हैं?'),
        options: [b('Assam', 'असम'), b('Gujarat', 'गुजरात'), b('Rajasthan', 'राजस्थान'), b('Uttarakhand', 'उत्तराखंड')],
        correctIndex: 0,
        explanation: b('Assam receives heavy rainfall, so villagers build bamboo and rope bridges to reach school.', 'असम में बहुत अधिक बारिश होती है, इसलिए वहाँ बाँस और रस्सी से बने पुलों का उपयोग होता है।'),
        difficulty: 'Foundation',
      },
    ],
  },

  // ===== CLASS 5 =====
  'c5-math-ch2': {
    notes: {
      formulasOrTerms: [
        { label: b('Right Angle', 'समकोण'), expression: '90°', note: b('Shaped like the letter L.', 'अंग्रेज़ी अक्षर L के आकार का।') },
        { label: b('Acute & Obtuse', 'न्यूनकोण व अधिककोण'), expression: 'Acute < 90° < Obtuse < 180°', note: b('Straight angle equals 180°.', 'ऋजु कोण 180° होता है।') },
      ],
    },
    questions: [
      {
        prompt: b('What angle is formed between the hands of a clock at exactly 3:00?', 'ठीक 3:00 बजे घड़ी की सुइयों के बीच कौन-सा कोण बनता है?'),
        options: [b('Acute angle (60°)', 'न्यूनकोण (60°)'), b('Right angle (90°)', 'समकोण (90°)'), b('Obtuse angle (120°)', 'अधिककोण (120°)'), b('Straight angle (180°)', 'सरल कोण (180°)')],
        correctIndex: 1,
        explanation: b('Each hour mark equals 30°. Between 12 and 3 there are 3 gaps: 3 × 30° = 90° (Right angle).', 'प्रत्येक घंटे का अंतर 30° होता है। 12 से 3 के बीच 3 × 30° = 90° (समकोण) बनता है।'),
        difficulty: 'Foundation',
      },
      {
        prompt: b('An angle measuring 135° is classified as which type of angle?', '135° माप वाला कोण किस प्रकार का कोण कहलाता है?'),
        options: [b('Acute angle', 'न्यूनकोण'), b('Right angle', 'समकोण'), b('Obtuse angle', 'अधिककोण'), b('Reflex angle', 'प्रतिवर्ती कोण')],
        correctIndex: 2,
        explanation: b('Because 135° is greater than 90° and less than 180°, it is an obtuse angle.', 'चूँकि 135°, 90° से बड़ा और 180° से छोटा है, इसलिए यह अधिककोण है।'),
        difficulty: 'Foundation',
      },
    ],
  },
  'c5-math-ch4': {
    notes: {
      formulasOrTerms: [
        { label: b('LCM (Least Common Multiple)', 'लघुत्तम समापवर्त्य (LCM)'), expression: 'Smallest shared multiple', note: b('Used for bells ringing together or cycles.', 'एक साथ बजने वाली घंटियों के प्रश्नों में उपयोगी।') },
        { label: b('HCF (Highest Common Factor)', 'महत्तम समापवर्तक (HCF)'), expression: 'Largest shared divisor', note: b('Used to divide items into largest equal groups.', 'बड़े बराबर समूह बनाने में उपयोगी।') },
      ],
    },
    questions: [
      {
        prompt: b('What is the Least Common Multiple (LCM) of 12 and 18?', '12 और 18 का लघुत्तम समापवर्त्य (LCM) क्या है?'),
        options: [b('6', '6'), b('24', '24'), b('36', '36'), b('72', '72')],
        correctIndex: 2,
        explanation: b('Multiples of 12: 12, 24, 36... Multiples of 18: 18, 36... The smallest common multiple is 36.', '12 के गुणज: 12, 24, 36... तथा 18 के गुणज: 18, 36... सबसे छोटा साझा गुणज 36 है।'),
        difficulty: 'Standard',
      },
      {
        prompt: b('Which of the following is the smallest prime number?', 'निम्नलिखित में से सबसे छोटी अभाज्य संख्या कौन-सी है?'),
        options: [b('1', '1'), b('2', '2'), b('3', '3'), b('5', '5')],
        correctIndex: 1,
        explanation: b('2 is the smallest prime number and the only even prime number. 1 is neither prime nor composite.', '2 सबसे छोटी और एकमात्र सम अभाज्य संख्या है। 1 न तो अभाज्य है और न ही भाज्य।'),
        difficulty: 'Foundation',
      },
    ],
  },
  'c5-evs-ch4': {
    questions: [
      {
        prompt: b('Which scientist received the Nobel Prize in 1902 for discovering that mosquitoes spread malaria?', 'मच्छरों से मलेरिया फैलने की खोज के लिए 1902 में किस वैज्ञानिक को नोबेल पुरस्कार मिला था?'),
        options: [b('Louis Pasteur', 'लुई पाश्चर'), b('Ronald Ross', 'रोनाल्ड रॉस'), b('Edward Jenner', 'एडवर्ड जेनर'), b('C. V. Raman', 'सी. वी. रमन')],
        correctIndex: 1,
        explanation: b('Dr. Ronald Ross discovered in Secunderabad, India, that female Anopheles mosquitoes carry the malaria parasite.', 'डॉ. रोनाल्ड रॉस ने भारत (सिकंदराबाद) में खोजा कि मादा एनोफिलीज़ मच्छर मलेरिया फैलाता है।'),
        difficulty: 'Standard',
      },
      {
        prompt: b('Deficiency of iron and low haemoglobin in blood causes which condition?', 'रक्त में आयरन और हीमोग्लोबिन की कमी से कौन-सा रोग होता है?'),
        options: [b('Malaria', 'मलेरिया'), b('Anaemia', 'एनीमिया (रक्तक्षीणता)'), b('Rickets', 'रिकेट्स'), b('Scurvy', 'स्कर्वी')],
        correctIndex: 1,
        explanation: b('Low iron/haemoglobin causes Anaemia; jaggery, amla, and green leafy vegetables help prevent it.', 'आयरन की कमी से एनीमिया होता है; गुड़, आँवला और हरी पत्तेदार सब्जियाँ इसे दूर करती हैं।'),
        difficulty: 'Foundation',
      },
    ],
  },

  // ===== CLASS 6 =====
  'c6-math-ch2': {
    notes: {
      formulasOrTerms: [
        { label: b('Divisibility by 3 & 9', '3 व 9 से विभाज्यता'), expression: 'Sum of digits divisible by 3 or 9', note: b('Fast check for large numbers.', 'बड़ी संख्याओं के लिए त्वरित जाँच।') },
        { label: b('Co-prime Numbers', 'सह-अभाज्य संख्याएँ'), expression: 'HCF(a, b) = 1', note: b('Example: 8 and 15 have only 1 as common factor.', 'उदाहरण: 8 और 15 का म.स. केवल 1 है।') },
      ],
    },
    questions: [
      {
        prompt: b('Which of the following numbers is divisible by both 3 and 5?', 'निम्नलिखित में से कौन-सी संख्या 3 और 5 दोनों से विभाज्य है?'),
        options: [b('245', '245'), b('315', '315'), b('410', '410'), b('520', '520')],
        correctIndex: 1,
        explanation: b('315 ends in 5 (divisible by 5) and digit sum 3+1+5 = 9 (divisible by 3).', '315 के अंत में 5 है (5 से विभाज्य) और अंकों का योग 3+1+5 = 9 है (3 से विभाज्य)।'),
        difficulty: 'Standard',
      },
      {
        prompt: b('What is the HCF of 24 and 36?', '24 और 36 का महत्तम समापवर्तक (HCF) क्या है?'),
        options: [b('6', '6'), b('8', '8'), b('12', '12'), b('18', '18')],
        correctIndex: 2,
        explanation: b('24 = 2³ × 3 and 36 = 2² × 3². Common factors = 2² × 3 = 12.', '24 = 2³ × 3 तथा 36 = 2² × 3²। उभयनिष्ठ गुणनखंड = 2² × 3 = 12।'),
        difficulty: 'Foundation',
      },
    ],
  },
  'c6-sci-ch1': {
    questions: [
      {
        prompt: b('Which vitamin deficiency causes Scurvy (bleeding gums)?', 'किस विटामिन की कमी से स्कर्वी (मसूड़ों से खून आना) रोग होता है?'),
        options: [b('Vitamin A', 'विटामिन A'), b('Vitamin B1', 'विटामिन B1'), b('Vitamin C', 'विटामिन C'), b('Vitamin D', 'विटामिन D')],
        correctIndex: 2,
        explanation: b('Vitamin C deficiency leads to Scurvy; citrus fruits like orange, lemon, and amla are rich in Vitamin C.', 'विटामिन C की कमी से स्कर्वी होता है; संतरा, नींबू और आँवला इसके प्रमुख स्रोत हैं।'),
        difficulty: 'Foundation',
      },
      {
        prompt: b('Iodine solution turns blue-black when added to a food item containing:', 'आयोडीन विलयन किस पोषक तत्व की उपस्थिति में भोजन को नीला-काला कर देता है?'),
        options: [b('Protein', 'प्रोटीन'), b('Starch (Carbohydrate)', 'मंड / स्टार्च (कार्बोहाइड्रेट)'), b('Fat', 'वसा'), b('Calcium', 'कैल्शियम')],
        correctIndex: 1,
        explanation: b('A blue-black colour with dilute iodine solution confirms the presence of starch.', 'तनु आयोडीन विलयन के साथ नीला-काला रंग भोजन में मंड (स्टार्च) की पुष्टि करता है।'),
        difficulty: 'Standard',
      },
    ],
  },
  'c6-sst-ch2': {
    questions: [
      {
        prompt: b('Which longitude is taken as the Standard Meridian of India (IST)?', 'भारत की मानक याम्योत्तर (IST) किस देशांतर को माना गया है?'),
        options: [b('23°30′ N', '23°30′ उत्तर'), b('82°30′ E', '82°30′ पूर्व'), b('0° Prime Meridian', '0° प्रमुख याम्योत्तर'), b('90° E', '90° पूर्व')],
        correctIndex: 1,
        explanation: b('82°30′ E passing near Mirzapur (UP) sets Indian Standard Time, which is 5 hours 30 minutes ahead of GMT.', '82°30′ पूर्व देशांतर (मिर्ज़ापुर के निकट) भारतीय मानक समय निर्धारित करता है जो GMT से 5 घंटे 30 मिनट आगे है।'),
        difficulty: 'Standard',
      },
    ],
  },

  // ===== CLASS 7 =====
  'c7-math-ch4': {
    notes: {
      formulasOrTerms: [
        { label: b('Angle Sum Property', 'कोण योग गुणधर्म'), expression: '∠A + ∠B + ∠C = 180°', note: b('True for every triangle.', 'प्रत्येक त्रिभुज के लिए सत्य।') },
        { label: b('Pythagoras Theorem', 'पाइथागोरस प्रमेय'), expression: 'h² = p² + b²', note: b('Applies only to right-angled triangles.', 'केवल समकोण त्रिभुज पर लागू।') },
      ],
    },
    questions: [
      {
        prompt: b('In a right-angled triangle, if the two perpendicular sides are 6 cm and 8 cm, what is the length of the hypotenuse?', 'एक समकोण त्रिभुज में यदि दो लंबवत भुजाएँ 6 सेमी और 8 सेमी हैं, तो कर्ण की लंबाई क्या होगी?'),
        options: [b('9 cm', '9 सेमी'), b('10 cm', '10 सेमी'), b('12 cm', '12 सेमी'), b('14 cm', '14 सेमी')],
        correctIndex: 1,
        explanation: b('By Pythagoras theorem: h² = 6² + 8² = 36 + 64 = 100, so h = √100 = 10 cm.', 'पाइथागोरस प्रमेय से: h² = 6² + 8² = 36 + 64 = 100, अतः h = √100 = 10 सेमी।'),
        difficulty: 'Standard',
      },
      {
        prompt: b('An exterior angle of a triangle is 110° and one interior opposite angle is 45°. Find the other interior opposite angle.', 'किसी त्रिभुज का बाह्य कोण 110° है और एक अंतः सम्मुख कोण 45° है। दूसरा अंतः सम्मुख कोण ज्ञात कीजिए।'),
        options: [b('55°', '55°'), b('65°', '65°'), b('70°', '70°'), b('75°', '75°')],
        correctIndex: 1,
        explanation: b('Exterior angle = sum of two interior opposite angles. So x = 110° − 45° = 65°.', 'बाह्य कोण = दोनों अंतः सम्मुख कोणों का योग। अतः x = 110° − 45° = 65°।'),
        difficulty: 'Standard',
      },
    ],
  },
  'c7-sci-ch3': {
    questions: [
      {
        prompt: b('What colour does blue litmus paper turn when dipped in lemon juice?', 'नींबू के रस में डुबोने पर नीला लिटमस पत्र किस रंग में बदल जाता है?'),
        options: [b('Red', 'लाल'), b('Green', 'हरा'), b('Yellow', 'पीला'), b('Remains blue', 'नीला ही रहता है')],
        correctIndex: 0,
        explanation: b('Lemon juice contains citric acid, and acids turn blue litmus paper red.', 'नींबू के रस में सिट्रिक अम्ल होता है, और अम्ल नीले लिटमस को लाल कर देते हैं।'),
        difficulty: 'Foundation',
      },
      {
        prompt: b('The reaction between an acid and a base to produce salt, water, and heat is called:', 'अम्ल और क्षारक के बीच अभिक्रिया जिससे लवण, जल और ऊष्मा बनती है, क्या कहलाती है?'),
        options: [b('Crystallisation', 'क्रिस्टलीकरण'), b('Galvanisation', 'यशदलेपन'), b('Neutralisation', 'उदासीनीकरण'), b('Photosynthesis', 'प्रकाश संश्लेषण')],
        correctIndex: 2,
        explanation: b('Acid + Base → Salt + Water (+ Heat) is known as a neutralisation reaction.', 'अम्ल + क्षारक → लवण + जल (+ ऊष्मा) को उदासीनीकरण अभिक्रिया कहते हैं।'),
        difficulty: 'Foundation',
      },
    ],
  },

  // ===== CLASS 8 =====
  'c8-math-ch5': {
    notes: {
      formulasOrTerms: [
        { label: b('Compound Amount', 'मिश्रधन (चक्रवृद्धि)'), expression: 'A = P(1 + R/100)ⁿ', note: b('CI = A − P.', 'चक्रवृद्धि ब्याज (CI) = A − P।') },
        { label: b('Discount Percentage', 'बट्टा प्रतिशत'), expression: 'Discount % = (Discount / MP) × 100', note: b('Always calculated on Marked Price (MP).', 'हमेशा अंकित मूल्य (MP) पर निकाला जाता है।') },
      ],
    },
    questions: [
      {
        prompt: b('Find the Compound Interest on ₹10,000 for 2 years at 10% per annum compounded annually.', '₹10,000 पर 10% वार्षिक दर से 2 वर्ष का वार्षिक संयोजित चक्रवृद्धि ब्याज ज्ञात कीजिए।'),
        options: [b('₹2,000', '₹2,000'), b('₹2,100', '₹2,100'), b('₹2,200', '₹2,200'), b('₹1,210', '₹1,210')],
        correctIndex: 1,
        explanation: b('A = 10000 × (1.1)² = ₹12,100. CI = 12,100 − 10,000 = ₹2,100.', 'A = 10000 × (1.1)² = ₹12,100। अतः CI = 12,100 − 10,000 = ₹2,100।'),
        difficulty: 'Exam',
      },
      {
        prompt: b('An article marked at ₹800 is sold for ₹680. What is the discount percentage?', '₹800 अंकित मूल्य वाली वस्तु ₹680 में बेची गई। बट्टा प्रतिशत कितना है?'),
        options: [b('12%', '12%'), b('15%', '15%'), b('18%', '18%'), b('20%', '20%')],
        correctIndex: 1,
        explanation: b('Discount = 800 − 680 = ₹120. Discount % = (120 / 800) × 100 = 15%.', 'बट्टा = 800 − 680 = ₹120। बट्टा % = (120 / 800) × 100 = 15%।'),
        difficulty: 'Standard',
      },
    ],
  },
  'c8-sci-ch4': {
    notes: {
      formulasOrTerms: [
        { label: b('Pressure', 'दाब'), expression: 'P = F / A', note: b('SI unit is Pascal (Pa = N/m²). Smaller area gives larger pressure.', 'SI मात्रक पास्कल (Pa = N/m²) है। क्षेत्रफल कम होने पर दाब बढ़ता है।') },
      ],
    },
    questions: [
      {
        prompt: b('What is the SI unit of pressure?', 'दाब (Pressure) का SI मात्रक क्या है?'),
        options: [b('Newton (N)', 'न्यूटन (N)'), b('Pascal (Pa)', 'पास्कल (Pa)'), b('Joule (J)', 'जूल (J)'), b('Hertz (Hz)', 'हर्ट्ज़ (Hz)')],
        correctIndex: 1,
        explanation: b('Pressure = Force / Area = N/m², which is called Pascal (Pa).', 'दाब = बल / क्षेत्रफल = N/m², जिसे पास्कल (Pa) कहा जाता है।'),
        difficulty: 'Foundation',
      },
      {
        prompt: b('Why do school bags have broad straps instead of thin strings?', 'स्कूल बैग की पट्टियाँ पतली डोरी के बजाय चौड़ी क्यों बनाई जाती हैं?'),
        options: [b('To increase weight', 'वज़न बढ़ाने के लिए'), b('To reduce pressure on shoulders by increasing contact area', 'संपर्क क्षेत्रफल बढ़ाकर कंधों पर दाब कम करने के लिए'), b('To increase friction', 'घर्षण बढ़ाने के लिए'), b('To save cloth', 'कपड़ा बचाने के लिए')],
        correctIndex: 1,
        explanation: b('Since P = F/A, increasing the surface area A reduces the pressure exerted on the student’s shoulders.', 'चूँकि P = F/A, क्षेत्रफल A बढ़ने से कंधों पर लगने वाला दाब कम हो जाता है।'),
        difficulty: 'Standard',
      },
    ],
  },

  // ===== CLASS 9 =====
  'c9-math-ch2': {
    notes: {
      formulasOrTerms: [
        { label: b('Factor Theorem', 'गुणनखंड प्रमेय'), expression: '(x − a) is a factor ⇔ p(a) = 0', note: b('Substitute x = a directly into p(x).', 'सीधे p(a) का मान ज्ञात करके जाँचें।') },
        { label: b('Sum of Cubes Identity', 'घनों का योग सर्वसमिका'), expression: 'x³ + y³ = (x + y)(x² − xy + y²)', note: b('Frequently tested in CBSE Class 9.', 'CBSE कक्षा 9 में अक्सर पूछा जाता है।') },
      ],
    },
    questions: [
      {
        prompt: b('Find the remainder when p(x) = x³ − 3x² + 2x + 5 is divided by (x − 2).', 'जब p(x) = x³ − 3x² + 2x + 5 को (x − 2) से भाग दिया जाए, तो शेषफल क्या होगा?'),
        options: [b('1', '1'), b('3', '3'), b('5', '5'), b('7', '7')],
        correctIndex: 2,
        explanation: b('By Remainder Theorem, remainder = p(2) = 8 − 12 + 4 + 5 = 5.', 'शेषफल प्रमेय से शेषफल = p(2) = 8 − 12 + 4 + 5 = 5।'),
        difficulty: 'Standard',
      },
      {
        prompt: b('What is the degree of a non-zero constant polynomial such as p(x) = 7?', 'एक शून्येतर अचर बहुपद जैसे p(x) = 7 की घात (Degree) क्या होती है?'),
        options: [b('0', '0'), b('1', '1'), b('7', '7'), b('Not defined', 'अपरिभाषित')],
        correctIndex: 0,
        explanation: b('7 can be written as 7x⁰, so the degree of any non-zero constant polynomial is 0.', '7 को 7x⁰ लिखा जा सकता है, अतः किसी भी शून्येतर अचर बहुपद की घात 0 होती है।'),
        difficulty: 'Foundation',
      },
    ],
  },
  'c9-sci-ch4': {
    notes: {
      formulasOrTerms: [
        { label: b('First Equation of Motion', 'गति का प्रथम समीकरण'), expression: 'v = u + at', note: b('Connects final velocity v, initial u, acceleration a, time t.', 'अंतिम वेग, प्रारंभिक वेग, त्वरण और समय का संबंध।') },
        { label: b('Second Equation of Motion', 'गति का द्वितीय समीकरण'), expression: 's = ut + ½at²', note: b('Area under velocity-time graph gives displacement s.', 'वेग-समय ग्राफ़ का क्षेत्रफल विस्थापन देता है।') },
        { label: b('Third Equation of Motion', 'गति का तृतीय समीकरण'), expression: 'v² − u² = 2as', note: b('Time-independent relation.', 'समय से स्वतंत्र समीकरण।') },
      ],
    },
    questions: [
      {
        prompt: b('A bus starts from rest and accelerates uniformly at 2 m/s² for 5 seconds. What is its final velocity?', 'एक बस विरामावस्था से चलकर 2 m/s² के एकसमान त्वरण से 5 सेकंड तक चलती है। इसका अंतिम वेग क्या होगा?'),
        options: [b('5 m/s', '5 मी/से'), b('10 m/s', '10 मी/से'), b('15 m/s', '15 मी/से'), b('25 m/s', '25 मी/से')],
        correctIndex: 1,
        explanation: b('Using v = u + at with u = 0, a = 2, t = 5: v = 0 + 2 × 5 = 10 m/s.', 'v = u + at में u = 0, a = 2, t = 5 रखने पर: v = 0 + 2 × 5 = 10 मी/से।'),
        difficulty: 'Standard',
      },
      {
        prompt: b('What physical quantity is represented by the slope of a velocity–time graph?', 'वेग–समय ग्राफ़ की ढाल (Slope) किस भौतिक राशि को दर्शाती है?'),
        options: [b('Distance', 'दूरी'), b('Speed', 'चाल'), b('Acceleration', 'त्वरण'), b('Momentum', 'संवेग')],
        correctIndex: 2,
        explanation: b('Slope = Δv / Δt, which is the definition of acceleration.', 'ढाल = Δv / Δt, जो त्वरण की परिभाषा है।'),
        difficulty: 'Foundation',
      },
    ],
  },

  // ===== CLASS 10 (BOARD) =====
  'c10-math-ch3': {
    notes: {
      formulasOrTerms: [
        { label: b('Quadratic Formula', 'द्विघात सूत्र'), expression: 'x = [−b ± √(b² − 4ac)] / 2a', note: b('Applies to ax² + bx + c = 0 (a ≠ 0).', 'ax² + bx + c = 0 (a ≠ 0) के मूल ज्ञात करने हेतु।') },
        { label: b('Discriminant Nature of Roots', 'विविक्तकर (D) व मूलों की प्रकृति'), expression: 'D = b² − 4ac', note: b('D > 0: 2 distinct real roots · D = 0: equal real roots · D < 0: no real roots.', 'D > 0: दो भिन्न वास्तविक मूल · D = 0: दो बराबर मूल · D < 0: कोई वास्तविक मूल नहीं।') },
      ],
    },
    questions: [
      {
        prompt: b('For what value of k does the quadratic equation 2x² + kx + 3 = 0 have two equal real roots?', 'k के किस मान के लिए द्विघात समीकरण 2x² + kx + 3 = 0 के दो बराबर वास्तविक मूल होंगे?'),
        options: [b('±2√6', '±2√6'), b('±6', '±6'), b('±√6', '±√6'), b('±12', '±12')],
        correctIndex: 0,
        explanation: b('For equal roots, D = b² − 4ac = 0 ⇒ k² − 4(2)(3) = 0 ⇒ k² = 24 ⇒ k = ±2√6.', 'बराबर मूलों के लिए D = b² − 4ac = 0 ⇒ k² − 24 = 0 ⇒ k = ±2√6।'),
        difficulty: 'Exam',
      },
      {
        prompt: b('Find the discriminant of the equation 3x² − 2x + 1/3 = 0.', 'समीकरण 3x² − 2x + 1/3 = 0 का विविक्तकर (Discriminant) ज्ञात कीजिए।'),
        options: [b('0', '0'), b('4', '4'), b('−4', '−4'), b('8', '8')],
        correctIndex: 0,
        explanation: b('D = (−2)² − 4(3)(1/3) = 4 − 4 = 0, so the roots are real and equal.', 'D = (−2)² − 4(3)(1/3) = 4 − 4 = 0, अतः मूल वास्तविक और बराबर हैं।'),
        difficulty: 'Standard',
      },
    ],
  },
  'c10-math-ch4': {
    notes: {
      formulasOrTerms: [
        { label: b('nth Term of AP', 'समांतर श्रेढ़ी का nवाँ पद'), expression: 'aₙ = a + (n − 1)d', note: b('a = first term, d = common difference.', 'a = प्रथम पद, d = सार्व अंतर।') },
        { label: b('Sum of First n Terms', 'प्रथम n पदों का योग'), expression: 'Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)', note: b('l is the last term.', 'l अंतिम पद है।') },
      ],
    },
    questions: [
      {
        prompt: b('Find the 10th term of the Arithmetic Progression: 2, 7, 12, ...', 'समांतर श्रेढ़ी 2, 7, 12, ... का 10वाँ पद ज्ञात कीजिए।'),
        options: [b('42', '42'), b('47', '47'), b('50', '50'), b('52', '52')],
        correctIndex: 1,
        explanation: b('Here a = 2, d = 5. a₁₀ = 2 + (10 − 1)×5 = 2 + 45 = 47.', 'यहाँ a = 2, d = 5। a₁₀ = 2 + 9 × 5 = 47।'),
        difficulty: 'Standard',
      },
      {
        prompt: b('What is the sum of the first 20 positive integers (1 + 2 + ... + 20)?', 'प्रथम 20 धनात्मक पूर्णांकों (1 + 2 + ... + 20) का योग कितना है?'),
        options: [b('190', '190'), b('200', '200'), b('210', '210'), b('220', '220')],
        correctIndex: 2,
        explanation: b('Sₙ = n(n+1)/2 = 20 × 21 / 2 = 210.', 'Sₙ = n(n+1)/2 = 20 × 21 / 2 = 210।'),
        difficulty: 'Foundation',
      },
    ],
  },
  'c10-math-ch6': {
    notes: {
      formulasOrTerms: [
        { label: b('Pythagorean Identity', 'त्रिकोणमितीय सर्वसमिका'), expression: 'sin²θ + cos²θ = 1', note: b('Also 1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ.', 'साथ ही 1 + tan²θ = sec²θ व 1 + cot²θ = cosec²θ।') },
        { label: b('Standard Angles', 'मानक कोण मान'), expression: 'sin 30° = 1/2 · tan 45° = 1 · cos 60° = 1/2', note: b('Memorise the 0°–90° table for Board MCQs.', 'बोर्ड बहुविकल्पीय प्रश्नों हेतु 0°–90° सारणी याद रखें।') },
      ],
    },
    questions: [
      {
        prompt: b('What is the value of 9 sec²A − 9 tan²A?', '9 sec²A − 9 tan²A का मान क्या होता है?'),
        options: [b('1', '1'), b('9', '9'), b('8', '8'), b('0', '0')],
        correctIndex: 1,
        explanation: b('Factor out 9: 9(sec²A − tan²A) = 9(1) = 9 using the identity sec²A − tan²A = 1.', '9 उभयनिष्ठ लेने पर: 9(sec²A − tan²A) = 9(1) = 9।'),
        difficulty: 'Exam',
      },
      {
        prompt: b('If sin A = 3/5, what is the value of cos A (for acute angle A)?', 'यदि sin A = 3/5 है, तो न्यूनकोण A के लिए cos A का मान क्या होगा?'),
        options: [b('4/5', '4/5'), b('3/4', '3/4'), b('5/4', '5/4'), b('2/5', '2/5')],
        correctIndex: 0,
        explanation: b('cos A = √(1 − sin²A) = √(1 − 9/25) = √(16/25) = 4/5.', 'cos A = √(1 − 9/25) = √(16/25) = 4/5।'),
        difficulty: 'Standard',
      },
    ],
  },
  'c10-sci-ch1': {
    notes: {
      formulasOrTerms: [
        { label: b('Thermal Decomposition of Limestone', 'चूना पत्थर का ऊष्मीय वियोजन'), expression: 'CaCO₃(s) → CaO(s) + CO₂(g)', note: b('Quick lime (CaO) is used in cement manufacture.', 'बिना बुझा चूना (CaO) सीमेंट निर्माण में प्रयुक्त होता है।') },
        { label: b('Redox Rule', 'रेडॉक्स नियम'), expression: 'Oxidation = Gain of O₂ / Loss of e⁻', note: b('Reduction is loss of O₂ or gain of H₂ / e⁻.', 'अपचयन = ऑक्सीजन की हानि या हाइड्रोजन की वृद्धि।') },
      ],
    },
    questions: [
      {
        prompt: b('In the reaction Fe₂O₃ + 2Al → Al₂O₃ + 2Fe, what type of chemical reaction is taking place?', 'अभिक्रिया Fe₂O₃ + 2Al → Al₂O₃ + 2Fe किस प्रकार की रासायनिक अभिक्रिया है?'),
        options: [b('Combination reaction', 'संयोजन अभिक्रिया'), b('Double displacement reaction', 'द्विविस्थापन अभिक्रिया'), b('Decomposition reaction', 'वियोजन अभिक्रिया'), b('Displacement reaction (Thermit)', 'विस्थापन अभिक्रिया (थर्मिट)')],
        correctIndex: 3,
        explanation: b('More reactive Aluminium displaces Iron from iron(III) oxide; this exothermic displacement is used to join railway tracks.', 'अधिक अभिक्रियाशील ऐलुमिनियम, आयरन को विस्थापित करता है; यह विस्थापन अभिक्रिया रेल पटरियों को जोड़ने में काम आती है।'),
        difficulty: 'Exam',
      },
      {
        prompt: b('Why are potato chip packets flushed with Nitrogen gas?', 'चिप्स की थैलियों में नाइट्रोजन गैस क्यों भरी जाती है?'),
        options: [b('To make chips salty', 'चिप्स को नमकीन बनाने के लिए'), b('To prevent oxidation and rancidity of oils/fats', 'तेल व वसा के उपचयन (विकृतगंधिता) को रोकने के लिए'), b('To increase packet weight', 'थैली का वज़न बढ़ाने के लिए'), b('To add moisture', 'नमी बढ़ाने के लिए')],
        correctIndex: 1,
        explanation: b('Nitrogen is an unreactive antioxidant gas that prevents fats and oils from oxidising and turning rancid.', 'नाइट्रोजन एक कम अभिक्रियाशील गैस है जो वसा के उपचयन और विकृतगंधिता को रोकती है।'),
        difficulty: 'Foundation',
      },
    ],
  },
  'c10-sci-ch5': {
    notes: {
      formulasOrTerms: [
        { label: b('Mirror Formula', 'दर्पण सूत्र'), expression: '1/v + 1/u = 1/f', note: b('u is always negative in New Cartesian Sign Convention.', 'नई कार्तीय चिह्न परिपाटी में u सदैव ऋणात्मक होता है।') },
        { label: b('Power of Lens', 'लेंस की क्षमता'), expression: 'P = 1 / f (in metres)', note: b('SI unit is Dioptre (D). Convex = +D, Concave = −D.', 'SI मात्रक डाइऑप्टर (D)। उत्तल = +D, अवतल = −D।') },
      ],
    },
    questions: [
      {
        prompt: b('Where should an object be placed in front of a convex lens to get a real image of the exact same size?', 'उत्तल लेंस के सामने वस्तु को कहाँ रखा जाए ताकि वास्तविक और समान आकार का प्रतिबिंब बने?'),
        options: [b('At the principal focus F', 'मुख्य फोकस F पर'), b('At twice the focal length (2F)', 'फोकस दूरी की दुगुनी दूरी (2F) पर'), b('At infinity', 'अनंत पर'), b('Between optical centre and F', 'प्रकाशिक केंद्र और F के बीच')],
        correctIndex: 1,
        explanation: b('Placing the object at 2F₁ forms a real, inverted, same-sized image at 2F₂.', 'वस्तु को 2F₁ पर रखने पर 2F₂ पर वास्तविक, उल्टा तथा समान आकार का प्रतिबिंब बनता है।'),
        difficulty: 'Exam',
      },
      {
        prompt: b('A doctor prescribes a corrective lens of power +2.0 D. What is its focal length and type?', 'एक डॉक्टर +2.0 D क्षमता का लेंस सुझाता है। इसकी फोकस दूरी और प्रकार क्या है?'),
        options: [b('+50 cm, Convex lens', '+50 सेमी, उत्तल लेंस'), b('−50 cm, Concave lens', '−50 सेमी, अवतल लेंस'), b('+20 cm, Convex lens', '+20 सेमी, उत्तल लेंस'), b('−20 cm, Concave lens', '−20 सेमी, अवतल लेंस')],
        correctIndex: 0,
        explanation: b('f = 1/P = 1/(+2.0) = +0.5 m = +50 cm. Positive power indicates a converging (convex) lens.', 'f = 1/P = 1/(+2.0) = +0.5 मी = +50 सेमी। धनात्मक क्षमता उत्तल लेंस को दर्शाती है।'),
        difficulty: 'Exam',
      },
    ],
  },
  'c10-sci-ch6': {
    notes: {
      formulasOrTerms: [
        { label: b('Ohm’s Law', 'ओम का नियम'), expression: 'V = I × R', note: b('At constant temperature, V is directly proportional to I.', 'नियत ताप पर विभवांतर धारा के समानुपाती होता है।') },
        { label: b('Parallel Resistance', 'पार्श्वक्रम संयोजन'), expression: '1/Rₚ = 1/R₁ + 1/R₂ + ...', note: b('Equivalent resistance is smaller than the smallest resistor.', 'तुल्य प्रतिरोध सबसे छोटे प्रतिरोध से भी कम होता है।') },
        { label: b('Commercial Unit of Energy', 'ऊर्जा का व्यावसायिक मात्रक'), expression: '1 kWh = 3.6 × 10⁶ J', note: b('Called 1 unit on electricity bills.', 'बिजली के बिल में इसे 1 यूनिट कहते हैं।') },
      ],
    },
    questions: [
      {
        prompt: b('Two resistors of 6 Ω and 3 Ω are connected in parallel. What is their equivalent resistance?', '6 Ω और 3 Ω के दो प्रतिरोधक पार्श्वक्रम (Parallel) में जुड़े हैं। उनका तुल्य प्रतिरोध क्या होगा?'),
        options: [b('9 Ω', '9 Ω'), b('2 Ω', '2 Ω'), b('4.5 Ω', '4.5 Ω'), b('1.5 Ω', '1.5 Ω')],
        correctIndex: 1,
        explanation: b('1/R = 1/6 + 1/3 = 3/6 = 1/2 ⇒ R = 2 Ω.', '1/R = 1/6 + 1/3 = 3/6 = 1/2 ⇒ R = 2 Ω।'),
        difficulty: 'Exam',
      },
      {
        prompt: b('1 kilowatt-hour (1 kWh) of electrical energy is equal to how many Joules?', '1 किलोवाट-घंटा (1 kWh) विद्युत ऊर्जा कितने जूल के बराबर होती है?'),
        options: [b('3.6 × 10³ J', '3.6 × 10³ J'), b('3.6 × 10⁵ J', '3.6 × 10⁵ J'), b('3.6 × 10⁶ J', '3.6 × 10⁶ J'), b('3.6 × 10⁷ J', '3.6 × 10⁷ J')],
        correctIndex: 2,
        explanation: b('1 kWh = 1000 W × 3600 s = 3,600,000 J = 3.6 × 10⁶ J.', '1 kWh = 1000 वाट × 3600 सेकंड = 3.6 × 10⁶ जूल।'),
        difficulty: 'Standard',
      },
    ],
  },
  'c10-sst-ch1': {
    questions: [
      {
        prompt: b('In which year did Mahatma Gandhi launch the Dandi March (Salt Satyagraha) to begin Civil Disobedience?', 'सविनय अवज्ञा आंदोलन शुरू करने के लिए महात्मा गांधी ने दांडी मार्च (नमक सत्याग्रह) किस वर्ष प्रारंभ किया?'),
        options: [b('1919', '1919'), b('1920', '1920'), b('1930', '1930'), b('1942', '1942')],
        correctIndex: 2,
        explanation: b('Gandhiji started the 240-mile Dandi March on 12 March 1930 from Sabarmati Ashram and broke the salt law on 6 April 1930.', 'गांधीजी ने 12 मार्च 1930 को साबरमती आश्रम से दांडी मार्च शुरू किया और 6 अप्रैल 1930 को नमक कानून तोड़ा।'),
        difficulty: 'Exam',
      },
      {
        prompt: b('The Poona Pact of September 1932 was signed between Mahatma Gandhi and:', 'सितंबर 1932 का पूना पैक्ट महात्मा गांधी और किसके बीच हुआ था?'),
        options: [b('Jawaharlal Nehru', 'जवाहरलाल नेहरू'), b('Dr. B. R. Ambedkar', 'डॉ. भीमराव आंबेडकर'), b('Subhas Chandra Bose', 'सुभाष चंद्र बोस'), b('Sardar Patel', 'सरदार पटेल')],
        correctIndex: 1,
        explanation: b('The Poona Pact (1932) between Gandhiji and Dr. B. R. Ambedkar provided reserved seats for Depressed Classes within the general electorate.', 'पूना पैक्ट (1932) गांधीजी और डॉ. आंबेडकर के बीच हुआ था, जिसमें दलित वर्गों को प्रांतीय व केंद्रीय परिषदों में आरक्षित सीटें मिलीं।'),
        difficulty: 'Exam',
      },
    ],
  },

  // ===== CLASS 11 =====
  'c11-phy-ch1': {
    notes: {
      formulasOrTerms: [
        { label: b('Force Dimension', 'बल का विमीय सूत्र'), expression: '[M¹ L¹ T⁻²]', note: b('Derived from F = ma.', 'F = ma से व्युत्पन्न।') },
        { label: b('Work / Energy / Torque', 'कार्य / ऊर्जा / बल आघूर्ण'), expression: '[M¹ L² T⁻²]', note: b('All three share identical dimensions.', 'इन तीनों का विमीय सूत्र समान होता है।') },
      ],
    },
    questions: [
      {
        prompt: b('Which pair of physical quantities has the exact same dimensional formula?', 'भौतिक राशियों के किस युग्म का विमीय सूत्र बिल्कुल समान होता है?'),
        options: [b('Force and Pressure', 'बल और दाब'), b('Work and Torque', 'कार्य और बल आघूर्ण'), b('Impulse and Force', 'आवेग और बल'), b('Momentum and Energy', 'संवेग और ऊर्जा')],
        correctIndex: 1,
        explanation: b('Both Work (F·d) and Torque (r × F) have the dimensional formula [M¹L²T⁻²].', 'कार्य और बल आघूर्ण दोनों का विमीय सूत्र [M¹L²T⁻²] होता है।'),
        difficulty: 'Exam',
      },
    ],
  },
  'c11-chem-ch1': {
    questions: [
      {
        prompt: b('Which concentration term is independent of temperature?', 'निम्नलिखित में से कौन-सी सांद्रता इकाई ताप से स्वतंत्र होती है?'),
        options: [b('Molarity (M)', 'मोलरता (M)'), b('Normality (N)', 'नॉर्मलता (N)'), b('Molality (m)', 'मोललता (m)'), b('Volume percentage (v/v)', 'आयतन प्रतिशत (v/v)')],
        correctIndex: 2,
        explanation: b('Molality (moles of solute per kg of solvent) depends only on mass, which does not change with temperature.', 'मोललता केवल द्रव्यमान (किग्रा विलायक) पर निर्भर करती है, इसलिए यह ताप से प्रभावित नहीं होती।'),
        difficulty: 'Exam',
      },
    ],
  },
  'c11-math-ch4': {
    questions: [
      {
        prompt: b('Evaluate the standard limit: lim (x → 0) [sin(5x) / x]', 'मानक सीमा का मान ज्ञात कीजिए: lim (x → 0) [sin(5x) / x]'),
        options: [b('0', '0'), b('1', '1'), b('5', '5'), b('1/5', '1/5')],
        correctIndex: 2,
        explanation: b('Rewrite as 5 × [sin(5x)/(5x)]. Since lim (u→0) sin(u)/u = 1, the limit equals 5.', 'इसे 5 × [sin(5x)/(5x)] लिखने पर मानक सीमा से उत्तर 5 प्राप्त होता है।'),
        difficulty: 'Standard',
      },
    ],
  },
  'c11-acc-ch1': {
    questions: [
      {
        prompt: b('If a business has Total Assets of ₹4,50,000 and Outside Liabilities of ₹1,80,000, what is its Capital?', 'यदि किसी व्यवसाय की कुल संपत्तियाँ ₹4,50,000 और बाहरी दायित्व ₹1,80,000 हैं, तो पूँजी कितनी होगी?'),
        options: [b('₹6,30,000', '₹6,30,000'), b('₹2,70,000', '₹2,70,000'), b('₹3,70,000', '₹3,70,000'), b('₹1,80,000', '₹1,80,000')],
        correctIndex: 1,
        explanation: b('Accounting Equation: Assets = Liabilities + Capital ⇒ Capital = 4,50,000 − 1,80,000 = ₹2,70,000.', 'लेखांकन समीकरण से: पूँजी = संपत्ति − दायित्व = 4,50,000 − 1,80,000 = ₹2,70,000।'),
        difficulty: 'Foundation',
      },
    ],
  },

  // ===== CLASS 12 (BOARD) =====
  'c12-phy-ch1': {
    notes: {
      formulasOrTerms: [
        { label: b('Gauss’s Law', 'गॉस का नियम'), expression: '∮ E · dA = q_enclosed / ε₀', note: b('Flux depends only on enclosed charge, not shape of surface.', 'फ्लक्स केवल परिबद्ध आवेश पर निर्भर करता है, आकार पर नहीं।') },
        { label: b('Dipole Torque', 'द्विध्रुव पर बल आघूर्ण'), expression: 'τ = pE sinθ', note: b('Maximum torque occurs at θ = 90°.', 'अधिकतम बल आघूर्ण θ = 90° पर होता है।') },
      ],
    },
    questions: [
      {
        prompt: b('A point charge +q is enclosed inside a spherical Gaussian surface of radius R. If the radius is doubled to 2R, the net electric flux through the surface:', 'एक बिंदु आवेश +q, R त्रिज्या के गोलीय गॉसीय पृष्ठ के भीतर स्थित है। यदि त्रिज्या 2R कर दी जाए, तो पृष्ठ से गुजरने वाला कुल विद्युत फ्लक्स:'),
        options: [b('Becomes four times', 'चार गुना हो जाएगा'), b('Becomes half', 'आधा हो जाएगा'), b('Remains unchanged', 'अपरिवर्तित रहेगा'), b('Becomes zero', 'शून्य हो जाएगा')],
        correctIndex: 2,
        explanation: b('By Gauss’s Law Φ = q/ε₀, electric flux depends strictly on the enclosed charge and is independent of the sphere’s radius.', 'गॉस के नियम Φ = q/ε₀ के अनुसार विद्युत फ्लक्स केवल भीतर स्थित आवेश पर निर्भर करता है, त्रिज्या पर नहीं।'),
        difficulty: 'Exam',
      },
    ],
  },
  'c12-chem-ch2': {
    notes: {
      formulasOrTerms: [
        { label: b('First-Order Half-Life', 'प्रथम कोटि अर्धायु'), expression: 't₁/₂ = 0.693 / k', note: b('Independent of initial reactant concentration [R]₀.', 'प्रारंभिक सांद्रता [R]₀ से स्वतंत्र।') },
        { label: b('Nernst Equation (298 K)', 'नर्न्स्ट समीकरण (298 K)'), expression: 'E_cell = E°_cell − (0.0591 / n) log Q', note: b('At equilibrium, E_cell = 0 and Q = Kc.', 'साम्यावस्था पर E_cell = 0 होता है।') },
      ],
    },
    questions: [
      {
        prompt: b('For a first-order chemical reaction, the half-life period (t₁/₂) is:', 'प्रथम कोटि की रासायनिक अभिक्रिया के लिए अर्धायु काल (t₁/₂) होता है:'),
        options: [b('Directly proportional to initial concentration', 'प्रारंभिक सांद्रता के समानुपाती'), b('Inversely proportional to initial concentration', 'प्रारंभिक सांद्रता के व्युत्क्रमानुपाती'), b('Independent of initial concentration', 'प्रारंभिक सांद्रता से स्वतंत्र'), b('Proportional to square of concentration', 'सांद्रता के वर्ग के समानुपाती')],
        correctIndex: 2,
        explanation: b('Because t₁/₂ = 0.693 / k contains no concentration term, a first-order reaction’s half-life is constant.', 'चूँकि t₁/₂ = 0.693 / k में सांद्रता का पद नहीं होता, यह प्रारंभिक सांद्रता से स्वतंत्र है।'),
        difficulty: 'Exam',
      },
    ],
  },
  'c12-math-ch1': {
    questions: [
      {
        prompt: b('If A is a square matrix of order 3 and |A| = 5, what is the value of |2A|?', 'यदि A कोटि 3 का एक वर्ग आव्यूह है और |A| = 5 है, तो |2A| का मान क्या होगा?'),
        options: [b('10', '10'), b('20', '20'), b('40', '40'), b('125', '125')],
        correctIndex: 2,
        explanation: b('For an n×n matrix, |kA| = kⁿ |A|. Here |2A| = 2³ × 5 = 8 × 5 = 40.', 'n×n आव्यूह के लिए |kA| = kⁿ |A|। अतः |2A| = 2³ × 5 = 8 × 5 = 40।'),
        difficulty: 'Exam',
      },
    ],
  },
  'c12-bio-ch2': {
    questions: [
      {
        prompt: b('In Polymerase Chain Reaction (PCR), what is the correct sequence of the three steps in each cycle?', 'पॉलीमरेज़ चेन रिएक्शन (PCR) के प्रत्येक चक्र में तीन चरणों का सही क्रम क्या है?'),
        options: [b('Annealing → Denaturation → Extension', 'तापानुशीलन → निष्क्रियकरण → प्रसार'), b('Denaturation → Annealing → Extension', 'निष्क्रियकरण (Denaturation) → तापानुशीलन (Annealing) → प्रसार (Extension)'), b('Extension → Denaturation → Annealing', 'प्रसार → निष्क्रियकरण → तापानुशीलन'), b('Denaturation → Extension → Annealing', 'निष्क्रियकरण → प्रसार → तापानुशीलन')],
        correctIndex: 1,
        explanation: b('PCR always proceeds via Denaturation (~94°C), Primer Annealing (~55°C), and Extension using thermostable Taq polymerase (~72°C).', 'PCR सदैव Denaturation, फिर Annealing, और फिर Taq पॉलीमरेज़ द्वारा Extension क्रम में चलता है।'),
        difficulty: 'Exam',
      },
    ],
  },
  'c12-hum-ch1': {
    questions: [
      {
        prompt: b('Which central institution controls money supply and acts as the "Lender of Last Resort" in India?', 'भारत में मुद्रा आपूर्ति को नियंत्रित करने और "अंतिम ऋणदाता" के रूप में कार्य करने वाली केंद्रीय संस्था कौन-सी है?'),
        options: [b('State Bank of India (SBI)', 'भारतीय स्टेट बैंक (SBI)'), b('Reserve Bank of India (RBI)', 'भारतीय रिज़र्व बैंक (RBI)'), b('SEBI', 'सेबी (SEBI)'), b('NITI Aayog', 'नीति आयोग')],
        correctIndex: 1,
        explanation: b('The Reserve Bank of India (RBI) is India’s central bank responsible for monetary policy (Repo rate, CRR, SLR) and issuing currency.', 'भारतीय रिज़र्व बैंक (RBI) भारत का केंद्रीय बैंक है जो मौद्रिक नीति और मुद्रा निर्गमन का कार्य करता है।'),
        difficulty: 'Foundation',
      },
    ],
  },
};

/**
 * Generates curriculum-grounded bilingual practice questions tailored to each chapter's
 * authentic NCERT focus concepts so that every single chapter across Classes 4–12 has
 * at least 5 meaningful revision questions with bilingual explanations (zero empty chapters).
 */
function buildSyllabusQuestions(
  subject: RawSubjectMeta,
  ch: RawChapterMeta,
  chapterId: string,
  existingSeeds: SeedQuestion[]
): QuizQuestion[] {
  const chTitle = b(ch.en, ch.hi);
  const questions: QuizQuestion[] = existingSeeds.map((seed, idx) => ({
    id: `${chapterId}-q${idx + 1}`,
    chapterId,
    chapterTitle: chTitle,
    subjectId: subject.id,
    classNum: subject.classNum,
    prompt: seed.prompt,
    options: seed.options,
    correctIndex: seed.correctIndex,
    explanation: seed.explanation,
    difficulty: seed.difficulty,
    marks: 1,
  }));

  // Build authentic conceptual & application check questions tied to this exact NCERT chapter
  const siblingChapters = subject.chapters.filter((c) => c.num !== ch.num);
  const distractor1 = siblingChapters[0] ?? { en: 'Data Handling', hi: 'आँकड़ों का प्रबंधन', focusEn: 'bar graphs and mean tables', focusHi: 'दंड आलेख और सारणी' };
  const distractor2 = siblingChapters[1] ?? { en: 'Practical Geometry', hi: 'प्रायोगिक ज्यामिति', focusEn: 'compass constructions and bisectors', focusHi: 'परकार रचनाएँ और समद्विभाजक' };
  const distractor3 = siblingChapters[2] ?? { en: 'Revision Review', hi: 'पुनरावृत्ति अभ्यास', focusEn: 'sample paper summaries', focusHi: 'नमूना प्रश्नपत्र सारांश' };

  const supplementalPool: SeedQuestion[] = [
    {
      prompt: b(
        `In CBSE Class ${subject.classNum} ${subject.title.en}, which core concepts belong directly to Chapter ${ch.num} ("${ch.en}")?`,
        `CBSE कक्षा ${subject.classNum} ${subject.title.hi} के अध्याय ${ch.num} ("${ch.hi}") से सीधे जुड़े मुख्य विषय कौन-से हैं?`
      ),
      options: [
        b(ch.focusEn, ch.focusHi),
        b(distractor1.focusEn, distractor1.focusHi),
        b(distractor2.focusEn, distractor2.focusHi),
        b(distractor3.focusEn, distractor3.focusHi),
      ],
      correctIndex: 0,
      explanation: b(
        `Chapter ${ch.num} (${ch.en}) specifically develops mastery over: ${ch.focusEn}.`,
        `अध्याय ${ch.num} (${ch.hi}) मुख्य रूप से "${ch.focusHi}" की अवधारणाओं पर केंद्रित है।`
      ),
      difficulty: 'Foundation',
    },
    {
      prompt: b(
        `When revising "${ch.en}" for NVS/CBSE Term ${ch.term} exams, which approach prevents the most common exam error?`,
        `NVS/CBSE सत्र ${ch.term} परीक्षा के लिए "${ch.hi}" दोहराते समय कौन-सी रणनीति सबसे आम त्रुटि से बचाती है?`
      ),
      options: [
        b('Skipping NCERT solved examples and reading only headings', 'NCERT उदाहरण छोड़कर केवल शीर्षक पढ़ना'),
        b(`Writing definitions, units/steps, and practicing ${ch.focusEn.split(',')[0].toLowerCase()}`, `परिभाषाएँ, मात्रक/चरण लिखकर "${ch.focusHi.split(',')[0]}" का अभ्यास करना`),
        b('Memorising only final answers without showing steps', 'बिना चरण लिखे केवल अंतिम उत्तर रटना'),
        b('Leaving diagram and formula checks until after the exam', 'चित्र और सूत्र की जाँच परीक्षा के बाद करना'),
      ],
      correctIndex: 1,
      explanation: b(
        `CBSE & NVS marking schemes award step-wise marks for clear formulas, units, and accurate application of ${ch.focusEn.split(',')[0].toLowerCase()}.`,
        `CBSE और NVS अंक योजना में सूत्र, मात्रक और स्पष्ट चरणों के लिए चरणबद्ध अंक मिलते हैं।`
      ),
      difficulty: 'Standard',
    },
    {
      prompt: b(
        `Which textbook and assessment term covers "${ch.en}" in the NCERT Class ${subject.classNum} syllabus?`,
        `NCERT कक्षा ${subject.classNum} पाठ्यक्रम में "${ch.hi}" किस पाठ्यपुस्तक और सत्र (Term) में आता है?`
      ),
      options: [
        b(`${subject.bookTitle.en} · Term ${ch.term}`, `${subject.bookTitle.hi} · सत्र ${ch.term}`),
        b(`${subject.bookTitle.en} · Term ${ch.term === 1 ? 2 : 1} Supplementary only`, `${subject.bookTitle.hi} · केवल पूरक सत्र ${ch.term === 1 ? 2 : 1}`),
        b('Optional Non-Evaluated Bridge Module', 'वैकल्पिक गैर-मूल्यांकन मॉड्यूल'),
        b('Class 12 Elective Module Only', 'केवल कक्षा 12 ऐच्छिक मॉड्यूल'),
      ],
      correctIndex: 0,
      explanation: b(
        `"${ch.en}" is a core evaluated chapter in ${subject.bookTitle.en} scheduled for Term ${ch.term} in NVS/CBSE schools.`,
        `"${ch.hi}" ${subject.bookTitle.hi} का एक मुख्य मूल्यांकित अध्याय है जो सत्र ${ch.term} में पढ़ाया जाता है।`
      ),
      difficulty: 'Foundation',
    },
    {
      prompt: b(
        `During a Class ${subject.classNum} ${subject.title.en} test, a question asks you to apply "${ch.focusEn.split(',')[0]}". Which chapter’s revision sheet should you recall?`,
        `कक्षा ${subject.classNum} ${subject.title.hi} की परीक्षा में "${ch.focusHi.split(',')[0]}" पर आधारित प्रश्न आने पर आपको किस अध्याय का रिवीज़न स्मरण करना चाहिए?`
      ),
      options: [
        b(`Chapter ${distractor1.num}: ${distractor1.en}`, `अध्याय ${distractor1.num}: ${distractor1.hi}`),
        b(`Chapter ${distractor2.num}: ${distractor2.en}`, `अध्याय ${distractor2.num}: ${distractor2.hi}`),
        b(`Chapter ${ch.num}: ${ch.en}`, `अध्याय ${ch.num}: ${ch.hi}`),
        b(`Chapter ${distractor3.num}: ${distractor3.en}`, `अध्याय ${distractor3.num}: ${distractor3.hi}`),
      ],
      correctIndex: 2,
      explanation: b(
        `This topic is covered directly in Chapter ${ch.num} — ${ch.en}.`,
        `यह विषय सीधे अध्याय ${ch.num} — ${ch.hi} में शामिल है।`
      ),
      difficulty: 'Standard',
    },
    {
      prompt: b(
        `For full marks in a 3-mark CBSE competency question from "${ch.en}", what is the ideal structured answer format?`,
        `"${ch.hi}" से पूछे गए 3-अंकीय CBSE दक्षता प्रश्न में पूर्ण अंक पाने का आदर्श उत्तर प्रारूप क्या है?`
      ),
      options: [
        b('Write a single word without reasoning', 'बिना कारण केवल एक शब्द लिखना'),
        b('State the core principle/formula, show stepwise working or labelled example, and write a clear concluding statement', 'मुख्य सिद्धांत/सूत्र लिखना, चरणबद्ध हल या उदाहरण देना और स्पष्ट निष्कर्ष लिखना'),
        b('Copy the question statement twice', 'प्रश्न को दो बार लिखना'),
        b('Skip units and key terms to save time', 'समय बचाने के लिए मात्रक और मुख्य शब्द छोड़ देना'),
      ],
      correctIndex: 1,
      explanation: b(
        'CBSE step-marking allocates marks separately for identifying the principle/formula, intermediate working/diagram, and final conclusion with units.',
        'CBSE चरण-अंकन में सिद्धांत/सूत्र, मध्यवर्ती चरण/चित्र और मात्रक सहित अंतिम निष्कर्ष के अलग-अलग अंक होते हैं।'
      ),
      difficulty: 'Exam',
    },
  ];

  // Rotate correct answer index cleanly on supplemental questions so options aren't predictable
  let needed = Math.max(0, 5 - questions.length);
  for (let i = 0; i < Math.min(needed, supplementalPool.length); i++) {
    const item = supplementalPool[i];
    const shift = (ch.num + i) % 4;
    const rotatedOptions = [0, 1, 2, 3].map(
      (idx) => item.options[(idx + 4 - shift) % 4]
    ) as [BilingualText, BilingualText, BilingualText, BilingualText];
    const newCorrect = ((item.correctIndex + shift) % 4) as 0 | 1 | 2 | 3;

    questions.push({
      id: `${chapterId}-q${questions.length + 1}`,
      chapterId,
      chapterTitle: chTitle,
      subjectId: subject.id,
      classNum: subject.classNum,
      prompt: item.prompt,
      options: rotatedOptions,
      correctIndex: newCorrect,
      explanation: item.explanation,
      difficulty: item.difficulty,
      marks: 1,
    });
  }

  return questions;
}

function buildChapterNotes(
  subject: RawSubjectMeta,
  ch: RawChapterMeta,
  override?: Partial<ChapterRevisionNotes>
): ChapterRevisionNotes {
  const focusPartsEn = ch.focusEn.split(',').map((s) => s.trim()).filter(Boolean);
  const focusPartsHi = ch.focusHi.split(',').map((s) => s.trim()).filter(Boolean);

  const defaultFormulas: FormulaItem[] = focusPartsEn.slice(0, 2).map((part, idx) => ({
    label: b(`Key Concept ${idx + 1}`, `मुख्य अवधारणा ${idx + 1}`),
    expression: part,
    note: b(
      `Core NVS/CBSE syllabus pillar for Class ${subject.classNum} ${subject.title.en}.`,
      focusPartsHi[idx] ? `${focusPartsHi[idx]} — कक्षा ${subject.classNum} ${subject.title.hi} का मुख्य बिंदु।` : `कक्षा ${subject.classNum} का मुख्य परीक्षा बिंदु।`
    ),
  }));

  return {
    overview:
      override?.overview ??
      b(
        `Chapter ${ch.num} (${ch.en}) in ${subject.bookTitle.en} builds essential Class ${subject.classNum} mastery across ${ch.focusEn}. Watch the linked TheMasterNI explanation first, review the key takeaways below, and test your retention with the real-time chapter quiz.`,
        `${subject.bookTitle.hi} का अध्याय ${ch.num} (${ch.hi}) आपको ${ch.focusHi} की स्पष्ट समझ देता है। पहले TheMasterNI का वीडियो पाठ देखें, नीचे दिए मुख्य बिंदु दोहराएँ और फिर रियल-टाइम अभ्यास क्विज़ से अपनी तैयारी जाँचें।`
      ),
    keyPoints:
      override?.keyPoints ?? [
        b(`Core Focus: ${ch.focusEn}.`, `मुख्य विषय: ${ch.focusHi}।`),
        b(
          `NCERT Alignment: Practice every in-text example and back-exercise question from ${subject.bookTitle.en} Chapter ${ch.num}.`,
          `NCERT आधार: ${subject.bookTitle.hi} के अध्याय ${ch.num} के सभी हल किए उदाहरण और अभ्यास प्रश्न हल करें।`
        ),
        b(
          `Exam Readiness (Term ${ch.term}): Expect direct concept MCQs, assertion-reasoning, and 2–3 mark application problems.`,
          `परीक्षा तैयारी (सत्र ${ch.term}): इस अध्याय से बहुविकल्पीय (MCQ), कारण-कथन और 2–3 अंकों के अनुप्रयोग प्रश्न पूछे जाते हैं।`
        ),
      ],
    formulasOrTerms: override?.formulasOrTerms ?? defaultFormulas,
    examTips:
      override?.examTips ?? [
        b(
          'Underline key NCERT terms and always write SI units or step justifications in school tests.',
          'महत्वपूर्ण NCERT शब्दों को रेखांकित करें और प्रत्येक चरण व SI मात्रक स्पष्ट लिखें।'
        ),
        b(
          'Take the Timed Revision Test after scoring 80%+ in Practice Mode to lock in speed and accuracy.',
          'अभ्यास मोड में 80%+ स्कोर करने के बाद गति व सटीकता के लिए समयबद्ध रिवीज़न टेस्ट अवश्य दें।'
        ),
      ],
    commonMistake:
      override?.commonMistake ??
      b(
        `Students often skip NCERT edge cases and unit conversions while solving "${ch.en}". Double-check each step before locking your final choice.`,
        `विद्यार्थी अक्सर "${ch.hi}" हल करते समय मात्रक परिवर्तन या NCERT अपवाद छोड़ देते हैं। अंतिम उत्तर चुनने से पहले प्रत्येक चरण की जाँच करें।`
      ),
  };
}

export const FULL_CURRICULUM: SubjectDefinition[] = RAW_CURRICULUM.map((subject) => {
  const chapters: ChapterDefinition[] = subject.chapters.map((ch) => {
    const chapterId = `${subject.id}-ch${ch.num}`;
    const rich = CHAPTER_RICH_BANK[chapterId];
    return {
      id: chapterId,
      number: ch.num,
      classNum: subject.classNum,
      subjectId: subject.id,
      title: b(ch.en, ch.hi),
      term: ch.term,
      estimatedMinutes: subject.classNum >= 10 ? 18 : subject.classNum >= 7 ? 14 : 10,
      weightage: subject.classNum >= 10 ? '6–8 Marks' : 'Term Core',
      youtubeTopicQuery: `Class ${subject.classNum} ${subject.title.en} ${ch.en}`,
      notes: buildChapterNotes(subject, ch, rich?.notes),
      questions: buildSyllabusQuestions(subject, ch, chapterId, rich?.questions ?? []),
    };
  });

  return {
    id: subject.id,
    classNum: subject.classNum,
    stream: subject.stream,
    code: subject.code,
    title: subject.title,
    bookTitle: subject.bookTitle,
    description: subject.description,
    chapters,
  };
});

export function getSubjectsByGrade(grade: GradeNumber): SubjectDefinition[] {
  return FULL_CURRICULUM.filter((s) => s.classNum === grade);
}

export function getSubjectById(subjectId: string): SubjectDefinition | undefined {
  return FULL_CURRICULUM.find((s) => s.id === subjectId);
}

export function getChapterById(chapterId: string): { subject: SubjectDefinition; chapter: ChapterDefinition } | undefined {
  for (const subject of FULL_CURRICULUM) {
    const chapter = subject.chapters.find((c) => c.id === chapterId);
    if (chapter) return { subject, chapter };
  }
  return undefined;
}
