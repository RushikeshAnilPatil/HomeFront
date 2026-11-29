import { BusinessIdea, FundingScheme } from "@/types/veersetu";

export const BUSINESS_IDEAS: BusinessIdea[] = [
  {
    id: "biz-training-academy",
    title: {
      en: "Skill & Pre-Recruitment Training Academy",
      hi: "कौशल और पूर्व-भर्ती प्रशिक्षण अकादमी",
      mr: "कौशल्य व पूर्व-भरती प्रशिक्षण अकादमी",
    },
    summary: {
      en: "Structured physical fitness, discipline, and vocational readiness coaching with NSDC/ITI tie-ups.",
      hi: "NSDC/ITI साझेदारी के साथ अनुशासन, शारीरिक फिटनेस और व्यावसायिक तैयारी प्रशिक्षण केंद्र।",
      mr: "NSDC/ITI भागीदारीसह शिस्त, शारीरिक तंदुरुस्ती आणि व्यावसायिक तयारी प्रशिक्षण केंद्र.",
    },
    bestForRanks: ["jco", "nco", "officer"],
    typicalCapitalRange: "₹3L – ₹8L",
    suggestedStructure: "Proprietorship / Section-8 / LLP",
    validationQuestions: [
      {
        en: "Are there 30+ youth/job-seekers within a 15 km catchment area?",
        hi: "क्या 15 किमी के दायरे में 30+ युवा प्रशिक्षु उपलब्ध हैं?",
        mr: "१५ किमी परिघात ३०+ युवक प्रशिक्षणार्थी उपलब्ध आहेत का?",
      },
      {
        en: "Have you verified local municipal ground/hall lease permissions?",
        hi: "क्या स्थानीय मैदान या हॉल किराए की अनुमति जांची गई है?",
        mr: "स्थानिक मैदान किंवा हॉल भाडेतत्त्वाची परवानगी तपासली आहे का?",
      },
      {
        en: "Can you partner with a certified Skill India Training Partner (TP)?",
        hi: "क्या आप किसी प्रमाणित Skill India ट्रेनिंग पार्टनर से जुड़ सकते हैं?",
        mr: "तुम्ही प्रमाणित Skill India ट्रेनिंग पार्टनरसोबत जोडू शकता का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Udyam registration, site lease, curriculum blueprint", hi: "दिन 1–30: उद्यम पंजीकरण, स्थान और पाठ्यक्रम योजना", mr: "दिवस १–३०: उद्यम नोंदणी, जागा व अभ्यासक्रम आराखडा" },
      { en: "Days 31–60: Partner with local colleges/NSS & run 2 free demo camps", hi: "दिन 31–60: स्थानीय कॉलेजों के साथ 2 निःशुल्क डेमो कैंप", mr: "दिवस ३१–६०: स्थानिक महाविद्यालयांसोबत २ मोफत डेमो शिबिरे" },
      { en: "Days 61–90: Launch Batch-1 (15–25 learners) with weekly parent updates", hi: "दिन 61–90: पहला बैच शुरू करें और साप्ताहिक प्रगति साझा करें", mr: "दिवस ६१–९०: पहिली बॅच सुरू करा व साप्ताहिक प्रगती द्या" },
    ],
    defaultUnitPrice: 4500,
    defaultVariableCost: 900,
    defaultMonthlyFixed: 45000,
    defaultStartupCapex: 350000,
  },
  {
    id: "biz-security-mgmt",
    title: {
      en: "PSARA-Compliant Security Operations & Risk Firm",
      hi: "PSARA अनुपालित सुरक्षा संचालन एवं जोखिम प्रबंधन फर्म",
      mr: "PSARA अनुपालित सुरक्षा ऑपरेशन्स व जोखीम संस्था",
    },
    summary: {
      en: "Manage industrial security audits, CCTV command rooms, and trained supervisory teams—not low-pay guard supply.",
      hi: "औद्योगिक सुरक्षा ऑडिट, CCTV कमांड रूम और प्रशिक्षित सुपरवाइज़री टीम का प्रबंधन।",
      mr: "औद्योगिक सुरक्षा ऑडिट, CCTV कमांड रूम आणि प्रशिक्षित सुपरवायझरी टीमचे व्यवस्थापन.",
    },
    bestForRanks: ["nco", "jco", "officer"],
    typicalCapitalRange: "₹4L – ₹12L",
    suggestedStructure: "LLP / Private Limited (for PSARA & DGR empanelment)",
    validationQuestions: [
      {
        en: "Have you checked your State PSARA licensing fee and police verification timeline?",
        hi: "क्या आपने अपने राज्य के PSARA लाइसेंस और सत्यापन प्रक्रिया की जांच की है?",
        mr: "तुम्ही राज्याच्या PSARA परवाना आणि पडताळणी प्रक्रियेची माहिती घेतली आहे का?",
      },
      {
        en: "Can you commit to Dignity Pledge wage & supervisory standards for staff?",
        hi: "क्या आप अपने स्टाफ को डिग्निटी-प्लेज़ वेतन व सम्मानजनक पद देंगे?",
        mr: "तुम्ही कर्मचाऱ्यांना डिग्निटी-प्लेझ वेतन आणि सन्मानाचे पद द्याल का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Incorporate LLP/Pvt Ltd, apply for State PSARA & Udyam", hi: "दिन 1–30: LLP/Pvt Ltd पंजीकरण, PSARA और उद्यम आवेदन", mr: "दिवस १–३०: LLP/Pvt Ltd नोंदणी, PSARA आणि उद्यम अर्ज" },
      { en: "Days 31–60: Prepare SOP handbook, GST/EPFO/ESIC registrations", hi: "दिन 31–60: SOP हैंडबुक और GST/EPFO/ESIC पंजीकरण", mr: "दिवस ३१–६०: SOP पुस्तिका आणि GST/EPFO/ESIC नोंदणी" },
      { en: "Days 61–90: Pitch 10 industrial parks/hospitals for audit + supervision", hi: "दिन 61–90: 10 औद्योगिक इकाइयों/अस्पतालों में ऑडिट प्रस्ताव भेजें", mr: "दिवस ६१–९०: १० औद्योगिक वसाहती/रुग्णालयांना ऑडिट प्रस्ताव द्या" },
    ],
    defaultUnitPrice: 28000,
    defaultVariableCost: 19500,
    defaultMonthlyFixed: 55000,
    defaultStartupCapex: 500000,
  },
  {
    id: "biz-logistics-fleet",
    title: {
      en: "Last-Mile Logistics & Fleet Operations Agency",
      hi: "लास्ट-माइल लॉजिस्टिक्स एवं फ्लीट संचालन एजेंसी",
      mr: "लास्ट-माईल लॉजिस्टिक्स आणि फ्लीट ऑपरेशन्स एजन्सी",
    },
    summary: {
      en: "Run scheduled B2B cargo, cold-chain van dispatch, or e-commerce hub management.",
      hi: "अनुसूचित B2B कार्गो, कोल्ड-चेन वैन डिस्पैच या ई-कॉमर्स हब प्रबंधन।",
      mr: "नियोजित B2B मालवाहतूक, कोल्ड-चेन व्हॅन डिस्पॅच किंवा ई-कॉमर्स हब व्यवस्थापन.",
    },
    bestForRanks: ["nco", "jco"],
    typicalCapitalRange: "₹5L – ₹15L",
    suggestedStructure: "Proprietorship / Partnership / LLP",
    validationQuestions: [
      {
        en: "Do you have confirmed B2B route demand from local factories, dairies, or distributors?",
        hi: "क्या स्थानीय कारखानों या डेयरी/वितरकों से B2B रूट मांग सुनिश्चित है?",
        mr: "स्थानिक कारखाने किंवा वितरकांकडून B2B मार्गाची मागणी निश्चित आहे का?",
      },
      {
        en: "Have you factored fuel/charging, GPS tracking, and driver retention costs?",
        hi: "क्या ईंधन/चार्जिंग, GPS और ड्राइवर लागत का आकलन किया गया है?",
        mr: "इंधन/चार्जिंग, GPS आणि चालक खर्चाचा अंदाज घेतला आहे का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Udyam & GST registration, route feasibility & MUDRA application", hi: "दिन 1–30: उद्यम व GST, रूट अध्ययन और MUDRA आवेदन", mr: "दिवस १–३०: उद्यम व GST, मार्ग अभ्यास आणि MUDRA अर्ज" },
      { en: "Days 31–60: Lease/acquire 2 light commercial EVs/LCVs with telematics", hi: "दिन 31–60: टेलीमैटिक्स सहित 2 LCV/EV वाहन व्यवस्था", mr: "दिवस ३१–६०: टेलीमॅटिक्ससह २ LCV/EV वाहनांची व्यवस्था" },
      { en: "Days 61–90: Sign SLA with 2 anchor B2B shippers", hi: "दिन 61–90: 2 प्रमुख B2B ग्राहकों के साथ SLA अनुबंध", mr: "दिवस ६१–९०: २ प्रमुख B2B ग्राहकांशी SLA करार" },
    ],
    defaultUnitPrice: 45000,
    defaultVariableCost: 26000,
    defaultMonthlyFixed: 48000,
    defaultStartupCapex: 650000,
  },
  {
    id: "biz-drone-services",
    title: {
      en: "Agri-Spray & Infrastructure Drone Survey Venture",
      hi: "कृषि-छिड़काव और इंफ्रास्ट्रक्चर ड्रोन सर्वे उद्यम",
      mr: "कृषी फवारणी व पायाभूत सुविधा ड्रोन सर्वे व्यवसाय",
    },
    summary: {
      en: "Provide DGCA-compliant precision agri spraying, solar-plant thermal inspection, and GIS mapping.",
      hi: "DGCA नियमों के तहत कृषि छिड़काव, सोलर प्लांट थर्मल जांच और GIS मैपिंग सेवाएँ।",
      mr: "DGCA नियमांनुसार कृषी फवारणी, सोलर प्लांट तपासणी आणि GIS मॅपिंग सेवा.",
    },
    bestForRanks: ["nco", "officer"],
    typicalCapitalRange: "₹4.5L – ₹9L",
    suggestedStructure: "Proprietorship / LLP",
    validationQuestions: [
      {
        en: "Do you or a partner hold a valid DGCA Remote Pilot Certificate (RPC)?",
        hi: "क्या आपके या साझेदार के पास वैध DGCA रिमोट पायलट प्रमाणपत्र है?",
        mr: "तुमच्याकडे किंवा भागीदाराकडे वैध DGCA रिमोट पायलट प्रमाणपत्र आहे का?",
      },
      {
        en: "Have you checked Kisan Drone subsidy / FPO rental demand in your district?",
        hi: "क्या आपने जिले में किसान ड्रोन सब्सिडी और FPO मांग की जांच की है?",
        mr: "जिल्ह्यातील किसान ड्रोन अनुदान आणि FPO मागणी तपासली आहे का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Complete DGCA RPC & Udyam registration", hi: "दिन 1–30: DGCA RPC प्रशिक्षण और उद्यम पंजीकरण", mr: "दिवस १–३०: DGCA RPC प्रशिक्षण व उद्यम नोंदणी" },
      { en: "Days 31–60: Procure type-certified drone & third-party liability insurance", hi: "दिन 31–60: प्रमाणित ड्रोन और थर्ड-पार्टी बीमा", mr: "दिवस ३१–६०: प्रमाणित ड्रोन आणि विमा संरक्षण" },
      { en: "Days 61–90: Partner with 3 local FPOs / solar EPC contractors", hi: "दिन 61–90: 3 स्थानीय FPO या सोलर EPC ठेकेदारों से अनुबंध", mr: "दिवस ६१–९०: ३ स्थानिक FPO किंवा सोलर कंत्राटदारांशी करार" },
    ],
    defaultUnitPrice: 12000,
    defaultVariableCost: 3500,
    defaultMonthlyFixed: 28000,
    defaultStartupCapex: 550000,
  },
  {
    id: "biz-agri-fpo",
    title: {
      en: "Agri-Processing & Value-Addition Unit via FPO",
      hi: "FPO के माध्यम से कृषि-प्रसंस्करण एवं मूल्य-संवर्धन इकाई",
      mr: "FPO द्वारे कृषी-प्रक्रिया व मूल्यवर्धन प्रकल्प",
    },
    summary: {
      en: "Millet grading, spice packaging, cold storage, or dairy chilling run cleanly with local farmers.",
      hi: "स्थानीय किसानों के साथ मिलेट ग्रेडिंग, मसाला पैकेजिंग या कोल्ड स्टोरेज संचालन।",
      mr: "स्थानिक शेतकऱ्यांसह मिलेट ग्रेडिंग, मसाले पॅकेजिंग किंवा शीतगृह संचालन.",
    },
    bestForRanks: ["jco", "nco"],
    typicalCapitalRange: "₹4L – ₹12L",
    suggestedStructure: "FPO / Cooperative / Proprietorship",
    validationQuestions: [
      {
        en: "Is there steady local raw crop supply for at least 8 months a year?",
        hi: "क्या वर्ष के कम से कम 8 महीने कच्ची उपज की स्थानीय आपूर्ति उपलब्ध है?",
        mr: "वर्षातील किमान ८ महिने कच्च्या मालाचा स्थानिक पुरवठा उपलब्ध आहे का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Tie up with district FPO / NABARD resource centre", hi: "दिन 1–30: जिला FPO / नाबार्ड संसाधन केंद्र से संपर्क", mr: "दिवस १–३०: जिल्हा FPO / नाबार्ड केंद्राशी संपर्क" },
      { en: "Days 31–60: FSSAI registration, machinery quotes & PMEGP file", hi: "दिन 31–60: FSSAI पंजीकरण, मशीन कोटेशन और PMEGP आवेदन", mr: "दिवस ३१–६०: FSSAI नोंदणी, यंत्रसामग्री व PMEGP अर्ज" },
      { en: "Days 61–90: Trial batch with 5 local retail/institutional buyers", hi: "दिन 61–90: 5 स्थानीय खरीदारों के साथ ट्रायल बैच", mr: "दिवस ६१–९०: ५ स्थानिक खरेदीदारांसह चाचणी उत्पादन" },
    ],
    defaultUnitPrice: 1800,
    defaultVariableCost: 1100,
    defaultMonthlyFixed: 35000,
    defaultStartupCapex: 480000,
  },
  {
    id: "biz-ev-service",
    title: {
      en: "2W/3W EV Diagnostic, Service & Battery Swapping Hub",
      hi: "2W/3W EV डायग्नोस्टिक, सर्विस एवं बैटरी स्वैपिंग हब",
      mr: "२W/३W EV दुरुस्ती, सेवा व बॅटरी स्वॅपिंग केंद्र",
    },
    summary: {
      en: "High-demand technical workshop serving delivery riders, e-rickshaws, and commuter EVs.",
      hi: "डिलीवरी राइडर्स, ई-रिक्शा और EV यात्रियों के लिए तकनीकी सर्विस वर्कशॉप।",
      mr: "डिलिव्हरी रायडर्स, ई-रिक्षा आणि EV ग्राहकांसाठी तांत्रिक सेवा कार्यशाळा.",
    },
    bestForRanks: ["nco", "jco"],
    typicalCapitalRange: "₹3L – ₹7L",
    suggestedStructure: "Proprietorship / Partnership",
    validationQuestions: [
      {
        en: "Are 200+ electric 2W/3W vehicles operating within 5 km of your shop location?",
        hi: "क्या दुकान के 5 किमी दायरे में 200+ इलेक्ट्रिक 2W/3W वाहन चलते हैं?",
        mr: "दुकानाच्या ५ किमी परिसरात २००+ इलेक्ट्रिक २W/३W वाहने आहेत का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Complete ASDC EV Service Technician bridge course", hi: "दिन 1–30: ASDC EV सर्विस तकनीशियन कोर्स पूरा करें", mr: "दिवस १–३०: ASDC EV सर्व्हिस तंत्रज्ञ कोर्स पूर्ण करा" },
      { en: "Days 31–60: Rent 400 sq ft bay, set up diagnostic tools & spare supply", hi: "दिन 31–60: 400 वर्ग फुट वर्कशॉप व डायग्नोस्टिक टूल्स", mr: "दिवस ३१–६०: ४०० चौ. फूट जागा व तपासणी साधने" },
      { en: "Days 61–90: Sign AMC maintenance pack with local e-auto union / fleet", hi: "दिन 61–90: स्थानीय ई-ऑटो संघ या डिलीवरी फ्लीट से AMC", mr: "दिवस ६१–९०: स्थानिक ई-ऑटो संघटना किंवा फ्लीटसोबत AMC" },
    ],
    defaultUnitPrice: 1200,
    defaultVariableCost: 420,
    defaultMonthlyFixed: 32000,
    defaultStartupCapex: 320000,
  },
  {
    id: "biz-skill-consultancy",
    title: {
      en: "Corporate Discipline, Safety & Skill-Trainer Consultancy",
      hi: "कॉर्पोरेट अनुशासन, सुरक्षा एवं स्किल-ट्रेनर कंसल्टेंसी",
      mr: "कॉर्पोरेट शिस्त, सुरक्षा व कौशल्य-प्रशिक्षक सल्लामसलत",
    },
    summary: {
      en: "Low-capex B2B workshops on fire safety, emergency evacuation, team leadership, and NSQF assessments.",
      hi: "अग्नि सुरक्षा, आपातकालीन निकासी और टीम नेतृत्व पर कम-लागत B2B कार्यशालाएँ।",
      mr: "अग्नि सुरक्षा, आपत्कालीन सराव आणि संघ नेतृत्वावर कमी-भांडवलाच्या B2B कार्यशाळा.",
    },
    bestForRanks: ["jco", "officer", "nco"],
    typicalCapitalRange: "₹0.5L – ₹2L",
    suggestedStructure: "Proprietorship / Individual Consultant / LLP",
    validationQuestions: [
      {
        en: "Do you have 2–3 signature workshop modules with clear 4-hour agendas?",
        hi: "क्या आपके पास 2–3 स्पष्ट 4-घंटे के प्रशिक्षण मॉड्यूल तैयार हैं?",
        mr: "तुमच्याकडे २–३ स्पष्ट ४-तासांचे प्रशिक्षण मॉड्यूल तयार आहेत का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Get NSDC ToT / Assessor badge & Udyam certificate", hi: "दिन 1–30: NSDC ToT/असेसर प्रमाणपत्र व उद्यम पंजीकरण", mr: "दिवस १–३०: NSDC ToT/मूल्यांकनकर्ता प्रमाणपत्र व उद्यम नोंदणी" },
      { en: "Days 31–60: Create 2-page pitch deck for factories, schools & hospitals", hi: "दिन 31–60: फैक्ट्रियों, स्कूलों और अस्पतालों के लिए 2-पेज ब्रोशर", mr: "दिवस ३१–६०: कारखाने, शाळा व रुग्णालयांसाठी २-पानी माहितीपत्रक" },
      { en: "Days 61–90: Deliver 4 paid/pilot workshops and collect testimonials", hi: "दिन 61–90: 4 कार्यशालाएँ आयोजित करें और फीडबैक जुटाएँ", mr: "दिवस ६१–९०: ४ कार्यशाळा घ्या व अभिप्राय संकलित करा" },
    ],
    defaultUnitPrice: 18000,
    defaultVariableCost: 3000,
    defaultMonthlyFixed: 15000,
    defaultStartupCapex: 85000,
  },
  {
    id: "biz-solar-om",
    title: {
      en: "Rooftop Solar Cleaning & Preventive O&M Micro-Enterprise",
      hi: "रूफटॉप सोलर सफाई एवं प्रिवेंटिव O&M माइक्रो-एंटरप्राइज़",
      mr: "रूफटॉप सोलर देखभाल व दुरुस्ती सूक्ष्म-उद्योग",
    },
    summary: {
      en: "Recurring annual maintenance contracts for housing societies, schools, and rural solar microgrids.",
      hi: "हाउसिंग सोसाइटियों, स्कूलों और ग्रामीण सोलर माइक्रोग्रिड के लिए वार्षिक रखरखाव सेवा।",
      mr: "हाऊसिंग सोसायट्या, शाळा आणि ग्रामीण सोलर प्रकल्पांसाठी वार्षिक देखभाल करार.",
    },
    bestForRanks: ["nco", "jco"],
    typicalCapitalRange: "₹1.5L – ₹4L",
    suggestedStructure: "Proprietorship",
    validationQuestions: [
      {
        en: "Are there 30+ commercial or society rooftop solar plants in your city?",
        hi: "क्या आपके शहर में 30+ कमर्शियल या सोसाइटी रूफटॉप सोलर प्लांट हैं?",
        mr: "तुमच्या शहरात ३०+ व्यावसायिक किंवा सोसायटी सोलर प्रकल्प आहेत का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Suryamitra / Solar O&M refresher + Udyam registration", hi: "दिन 1–30: सूर्यमित्र कोर्स और उद्यम पंजीकरण", mr: "दिवस १–३०: सूर्यमित्र प्रशिक्षण व उद्यम नोंदणी" },
      { en: "Days 31–60: Acquire safety harnesses, soft brushes, thermal meter", hi: "दिन 31–60: सेफ्टी हार्नेस और मेंटेनेंस किट", mr: "दिवस ३१–६०: सुरक्षा उपकरणे आणि देखभाल किट" },
      { en: "Days 61–90: Close 10 recurring monthly O&M contracts", hi: "दिन 61–90: 10 मासिक O&M अनुबंध हासिल करें", mr: "दिवस ६१–९०: १० मासिक देखभाल करार मिळवा" },
    ],
    defaultUnitPrice: 4000,
    defaultVariableCost: 900,
    defaultMonthlyFixed: 20000,
    defaultStartupCapex: 180000,
  },
  {
    id: "biz-fire-safety-audit",
    title: {
      en: "Fire Safety Equipment Maintenance & Evacuation Audit Firm",
      hi: "अग्नि सुरक्षा उपकरण रखरखाव एवं निकासी ऑडिट फर्म",
      mr: "अग्निशमन उपकरणे देखभाल व आपत्कालीन ऑडिट संस्था",
    },
    summary: {
      en: "Extinguisher refilling/inspection tie-ups, fire mock drills, and compliance documentation for SMEs.",
      hi: "अग्निशामक जांच, मॉक ड्रिल और SME सुरक्षा अनुपालन दस्तावेज़ीकरण।",
      mr: "अग्निशामक तपासणी, मॉक ड्रिल आणि SME सुरक्षा अनुपालन दस्तऐवज सेवा.",
    },
    bestForRanks: ["nco", "jco"],
    typicalCapitalRange: "₹2.5L – ₹6L",
    suggestedStructure: "Proprietorship / LLP",
    validationQuestions: [
      {
        en: "Have you verified State Fire Dept NOC vendor rules in your state?",
        hi: "क्या आपने राज्य अग्निशमन विभाग के वेंडर नियम जांचे हैं?",
        mr: "तुम्ही राज्य अग्निशमन विभागाचे नियम तपासले आहेत का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Safety & Fire certificate + local fire-safety trade license", hi: "दिन 1–30: सेफ्टी/फायर प्रमाणपत्र और ट्रेड लाइसेंस", mr: "दिवस १–३०: सेफ्टी/फायर प्रमाणपत्र व ट्रेड परवाना" },
      { en: "Days 31–60: Partner with certified refilling depot & safety signage vendor", hi: "दिन 31–60: प्रमाणित रिफिलिंग डिपो से साझेदारी", mr: "दिवस ३१–६०: प्रमाणित रिफिलिंग डेपोसोबत भागीदारी" },
      { en: "Days 61–90: Onboard 15 coaching centres, clinics, and warehouses", hi: "दिन 61–90: 15 कोचिंग, क्लिनिक और गोदामों को सेवा दें", mr: "दिवस ६१–९०: १५ कोचिंग क्लासेस, क्लिनिक व गोदामांना सेवा द्या" },
    ],
    defaultUnitPrice: 6500,
    defaultVariableCost: 2200,
    defaultMonthlyFixed: 25000,
    defaultStartupCapex: 270000,
  },
  {
    id: "biz-campus-facility",
    title: {
      en: "Campus, Hostel & Township Operations Management",
      hi: "कैंपस, हॉस्टल एवं टाउनशिप संचालन प्रबंधन",
      mr: "कॅम्पस, वसतिगृह आणि टाऊनशिप व्यवस्थापन सेवा",
    },
    summary: {
      en: "End-to-end administration, mess hygiene, vendor SLAs, and student welfare operations for colleges and townships.",
      hi: "कॉलेजों व टाउनशिप के लिए प्रशासन, मेस स्वच्छता और वेंडर SLA प्रबंधन।",
      mr: "महाविद्यालये आणि टाऊनशिपसाठी प्रशासन, मेस स्वच्छता व व्हेंडर SLA व्यवस्थापन.",
    },
    bestForRanks: ["jco", "officer"],
    typicalCapitalRange: "₹2L – ₹6L",
    suggestedStructure: "LLP / Private Limited",
    validationQuestions: [
      {
        en: "Are there residential colleges, IT parks, or large societies expanding nearby?",
        hi: "क्या आसपास आवासीय कॉलेज, आईटी पार्क या बड़ी सोसाइटियां बढ़ रही हैं?",
        mr: "जवळपास निवासी महाविद्यालये, आयटी पार्क किंवा मोठ्या सोसायट्या आहेत का?",
      },
    ],
    first90Days: [
      { en: "Days 1–30: Form LLP, Udyam & GeM seller registration", hi: "दिन 1–30: LLP, उद्यम और GeM विक्रेता पंजीकरण", mr: "दिवस १–३०: LLP, उद्यम आणि GeM नोंदणी" },
      { en: "Days 31–60: Build vendor checklist (hygiene, water, DG, access log)", hi: "दिन 31–60: स्वच्छता, जल व सुरक्षा SLA चेकलिस्ट तैयार करें", mr: "दिवस ३१–६०: स्वच्छता, पाणी व सुरक्षा SLA चेकलिस्ट तयार करा" },
      { en: "Days 61–90: Bid on 3 institutional campus management RFPs", hi: "दिन 61–90: 3 शैक्षणिक परिसरों के प्रस्तावों में भाग लें", mr: "दिवस ६१–९०: ३ शैक्षणिक संस्थांच्या निविदांमध्ये सहभागी व्हा" },
    ],
    defaultUnitPrice: 55000,
    defaultVariableCost: 36000,
    defaultMonthlyFixed: 40000,
    defaultStartupCapex: 300000,
  },
];

export const FUNDING_SCHEMES: FundingScheme[] = [
  {
    id: "scheme-mudra",
    name: {
      en: "Pradhan Mantri MUDRA Yojana (Shishu / Kishore / Tarun)",
      hi: "प्रधानमंत्री मुद्रा योजना (शिशु / किशोर / तरुण)",
      mr: "प्रधानमंत्री मुद्रा योजना (शिशु / किशोर / तरुण)",
    },
    agency: "MUDRA / Scheduled Commercial Banks & NBFCs",
    maxSupport: "Up to ₹10L (Tarun) / ₹20L (Tarun Plus for repeat)",
    eligibilitySummary: {
      en: "Collateral-free micro-enterprise loans for non-farm manufacturing, trading, and service units. Sample note: verify Tarun Plus applicability directly with your bank branch.",
      hi: "गैर-कृषि विनिर्माण, व्यापार और सेवा इकाइयों के लिए बिना गारंटी सूक्ष्म ऋण। बैंक शाखा से नवीनतम सीमा सत्यापित करें।",
      mr: "बिगर-शेती उत्पादन, व्यापार व सेवा उद्योगांसाठी तारणमुक्त सूक्ष्म कर्ज. बँकेत अद्ययावत अटी तपासा.",
    },
    officialUrl: "https://www.mudra.org.in/",
    source: "MUDRA Official Portal",
    lastVerified: "2026-10-15",
  },
  {
    id: "scheme-pmegp",
    name: {
      en: "Prime Minister's Employment Generation Programme (PMEGP)",
      hi: "प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP)",
      mr: "पंतप्रधान रोजगार निर्मिती कार्यक्रम (PMEGP)",
    },
    agency: "KVIC / Ministry of MSME",
    maxSupport: "Margin Money Subsidy 15%–35% (Project up to ₹50L Mfg / ₹20L Service)",
    eligibilitySummary: {
      en: "Credit-linked subsidy for new micro-enterprises. Ex-servicemen often qualify under special/priority categories depending on rural/urban location; verify category subsidy % on KVIC portal.",
      hi: "नए सूक्ष्म उद्यमों के लिए क्रेडिट-लिंक्ड सब्सिडी। श्रेणी और ग्रामीण/शहरी क्षेत्र के अनुसार 15–35% मार्जिन मनी।",
      mr: "नवीन सूक्ष्म उद्योगांसाठी कर्ज-संलग्न अनुदान. ग्रामीण/शहरी विभागानुसार १५–३५% सबसिडी.",
    },
    officialUrl: "https://www.kviconline.gov.in/pmegpeportal/",
    source: "KVIC PMEGP Portal",
    lastVerified: "2026-10-18",
  },
  {
    id: "scheme-dgr-esm",
    name: {
      en: "DGR / KSB Ex-Servicemen Self-Employment & Coal/Security/CNG Empanelment",
      hi: "DGR / KSB पूर्व सैनिक स्वरोजगार एवं उद्यम पैनल योजनाएँ",
      mr: "DGR / KSB माजी सैनिक स्वयंरोजगार व उपक्रम पॅनेल योजना",
    },
    agency: "Directorate General Resettlement (MoD)",
    maxSupport: "Empanelment + Interest Subsidy / Entrepreneurship Support",
    eligibilitySummary: {
      en: "Includes DGR Security Agency sponsorship (for eligible ESM), Mother Dairy/CNG/Tipper schemes, and state Sainik Welfare self-employment interest subsidies. Verify rank/age rules on DGR.",
      hi: "पात्र पूर्व सैनिकों के लिए DGR सुरक्षा एजेंसी, टिपर/सीएनजी और राज्य सैनिक कल्याण ब्याज सब्सिडी। DGR पोर्टल पर पात्रता जांचें।",
      mr: "पात्र माजी सैनिकांसाठी DGR सुरक्षा एजन्सी, टिपर/सीएनजी आणि राज्य सैनिक कल्याण व्याज सवलत योजना.",
    },
    officialUrl: "https://dgrindia.gov.in/",
    source: "DGR Ministry of Defence",
    lastVerified: "2026-10-20",
  },
  {
    id: "scheme-cgtmse",
    name: {
      en: "Credit Guarantee Fund Trust for Micro & Small Enterprises (CGTMSE)",
      hi: "सूक्ष्म और लघु उद्यम क्रेडिट गारंटी ट्रस्ट (CGTMSE)",
      mr: "सूक्ष्म व लघु उद्योग क्रेडिट गॅरंटी योजना (CGTMSE)",
    },
    agency: "SIDBI & Ministry of MSME",
    maxSupport: "Collateral-free credit guarantee cover up to ₹5 Crore",
    eligibilitySummary: {
      en: "Enables banks to sanction term loans and working capital to new MSEs without third-party collateral. Bank appraisal and Udyam certificate required.",
      hi: "बिना तीसरी-पार्टी गारंटी के टर्म लोन और कार्यशील पूंजी के लिए क्रेडिट गारंटी कवर। उद्यम प्रमाणपत्र आवश्यक।",
      mr: "तिसऱ्या पक्षाच्या तारणाशिवाय मुदत कर्ज व खेळत्या भांडवलासाठी क्रेडिट गॅरंटी कवच.",
    },
    officialUrl: "https://www.cgtmse.in/",
    source: "CGTMSE Official Portal",
    lastVerified: "2026-10-14",
  },
  {
    id: "scheme-standup",
    name: {
      en: "Stand-Up India / Bank ESM Business Term Loan",
      hi: "स्टैंड-अप इंडिया / बैंक पूर्व-सैनिक व्यवसाय ऋण",
      mr: "स्टँड-अप इंडिया / बँक माजी सैनिक व्यवसाय कर्ज",
    },
    agency: "DFS / Public Sector Banks",
    maxSupport: "₹10L – ₹1 Crore (Greenfield enterprises for eligible categories)",
    eligibilitySummary: {
      en: "Supports greenfield manufacturing, services, or agri-allied ventures. Women veterans and eligible categories receive dedicated Stand-Up India facilitation; PSU banks also have ESM schemes.",
      hi: "ग्रीनफील्ड विनिर्माण, सेवा या कृषि-संबद्ध उद्यमों के लिए ऋण। महिला पूर्व सैनिक विशेष रूप से पात्र।",
      mr: "ग्रीनफील्ड उत्पादन, सेवा किंवा कृषी-संलग्न उद्योगांसाठी कर्ज सुविधा.",
    },
    officialUrl: "https://www.standupmitra.in/",
    source: "Stand-Up Mitra Portal",
    lastVerified: "2026-10-12",
  },
];

export const BUSINESS_STRUCTURES = [
  {
    id: "proprietorship",
    name: "Sole Proprietorship",
    bestFor: "Solo consultants, EV/solar workshops, local academies (fast setup, low compliance)",
    udyamNote: "Free online Udyam Registration with Aadhaar + PAN",
  },
  {
    id: "llp",
    name: "Limited Liability Partnership (LLP)",
    bestFor: "2+ veteran co-founders, advisory firms, security ops agencies (limited personal liability)",
    udyamNote: "Register LLP on MCA first, then apply for Udyam & GST",
  },
  {
    id: "pvtltd",
    name: "Private Limited Company",
    bestFor: "Institutional B2B contracts, PSARA multi-state operations, startup equity funding",
    udyamNote: "Higher annual ROC compliance; hire a qualified CA/CS",
  },
  {
    id: "fpo",
    name: "FPO / Cooperative Society",
    bestFor: "Agri-processing, cold chain, rural supply collectives led with local farmers",
    udyamNote: "Eligible for NABARD/SFAC FPO support schemes",
  },
];
