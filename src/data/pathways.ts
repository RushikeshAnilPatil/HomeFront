import { RankPathway } from "@/types/veersetu";

export const RANK_PATHWAYS: Record<"nco" | "jco" | "officer", RankPathway> = {
  nco: {
    rankGroup: "nco",
    tagline: {
      en: "Leader, Not Guard",
      hi: "नेतृत्वकर्ता, केवल पहरेदार नहीं",
      mr: "नेतृत्व करणारे, केवळ पहारेकरी नाही",
    },
    summary: {
      en: "Map section, logistics, equipment, and drill leadership directly into supervisory, safety, technical, and operations management roles—never defaulting to static watchman jobs.",
      hi: "सेक्शन, लॉजिस्टिक्स, उपकरण और प्रशिक्षण नेतृत्व को सीधे सुपरवाइज़र, सेफ्टी, तकनीकी और ऑपरेशंस मैनेजमेंट भूमिकाओं में बदलें—केवल गार्ड की नौकरी तक सीमित न रहें।",
      mr: "सेक्शन, लॉजिस्टिक्स, उपकरणे आणि प्रशिक्षण नेतृत्व थेट सुपरवायझर, सेफ्टी, तांत्रिक आणि ऑपरेशन्स मॅनेजमेंट भूमिकांमध्ये रूपांतरित करा.",
    },
    targetRoles: [
      {
        id: "nco-role-1",
        title: {
          en: "Security Operations Supervisor",
          hi: "सिक्योरिटी ऑपरेशंस सुपरवाइज़र",
          mr: "सुरक्षा ऑपरेशन्स सुपरवायझर",
        },
        roleFamily: "Industrial Security Management",
        skillFitScore: 95,
        leadershipLevel: "Supervisor",
        dignityNote: {
          en: "Leads 15–40 personnel, shift rosters, incident audits, and CCTV/access control teams.",
          hi: "15–40 कर्मियों, शिफ्ट रोस्टर और इंसिडेंट ऑडिट का नेतृत्व।",
          mr: "15–40 कर्मचाऱ्यांचे नेतृत्व, शिफ्ट नियोजन आणि सुरक्षा ऑडिट.",
        },
      },
      {
        id: "nco-role-2",
        title: {
          en: "Warehouse & Inventory Shift Supervisor",
          hi: "वेयरहाउस और इन्वेंटरी शिफ्ट सुपरवाइज़र",
          mr: "वेअरहाऊस आणि इन्व्हेंटरी शिफ्ट सुपरवायझर",
        },
        roleFamily: "Logistics & Supply Chain",
        skillFitScore: 93,
        leadershipLevel: "Supervisor",
        dignityNote: {
          en: "Applies quartermaster, storekeeping, dispatch discipline, and WMS software skills.",
          hi: "क्वार्टरमास्टर, स्टोरकीपिंग और डिस्पैच अनुशासन का उपयोग।",
          mr: "स्टोअरकीपिंग, डिस्पॅच शिस्त आणि WMS प्रणालीचा वापर.",
        },
      },
      {
        id: "nco-role-3",
        title: {
          en: "Industrial Safety & Fire Officer",
          hi: "औद्योगिक सुरक्षा एवं अग्निशमन अधिकारी",
          mr: "औद्योगिक सुरक्षा व अग्निशमन अधिकारी",
        },
        roleFamily: "Safety & Fire",
        skillFitScore: 90,
        leadershipLevel: "Manager",
        dignityNote: {
          en: "Manages EHS compliance, emergency drills, hazard audits, and factory safety teams.",
          hi: "फैक्ट्री सेफ्टी ऑडिट, इमरजेंसी ड्रिल और ईएचएस अनुपालन प्रबंधन।",
          mr: "कारखाना सुरक्षा ऑडिट, आपत्कालीन सराव आणि EHS व्यवस्थापन.",
        },
      },
      {
        id: "nco-role-4",
        title: {
          en: "DGCA-Certified Drone & GIS Survey Operator",
          hi: "DGCA प्रमाणित ड्रोन और GIS सर्वे ऑपरेटर",
          mr: "DGCA प्रमाणित ड्रोन व GIS सर्वे ऑपरेटर",
        },
        roleFamily: "Drone & GIS",
        skillFitScore: 87,
        leadershipLevel: "Supervisor",
        dignityNote: {
          en: "Leverages terrain reading, discipline, and technical SOP adherence in agri/infra mapping.",
          hi: "मैप रीडिंग और एसओपी अनुशासन का कृषि व इंफ्रास्ट्रक्चर मैपिंग में उपयोग।",
          mr: "नकाशा वाचन आणि तांत्रिक शिस्तीचा कृषी व पायाभूत क्षेत्रात वापर.",
        },
      },
      {
        id: "nco-role-5",
        title: {
          en: "Skill India Sector Trainer / Technical Lead",
          hi: "स्किल इंडिया सेक्टर ट्रेनर / टेक्निकल लीड",
          mr: "स्किल इंडिया सेक्टर ट्रेनर / तांत्रिक प्रमुख",
        },
        roleFamily: "Trainer-Assessor",
        skillFitScore: 86,
        leadershipLevel: "Supervisor",
        dignityNote: {
          en: "Transfers instructional discipline into NSQF vocational workshops and ITI centres.",
          hi: "प्रशिक्षण अनुभव का उपयोग NSQF वोकेशनल और ITI केंद्रों में।",
          mr: "प्रशिक्षण कौशल्याचा वापर NSQF व ITI केंद्रांमध्ये.",
        },
      },
      {
        id: "nco-role-lower",
        title: {
          en: "Static Site Gate Guard (Entry Shift)",
          hi: "स्टैटिक साइट गेट गार्ड (प्रारंभिक शिफ्ट)",
          mr: "स्टॅटिक साइट गेट गार्ड (प्राथमिक शिफ्ट)",
        },
        roleFamily: "Basic Guarding",
        skillFitScore: 42,
        leadershipLevel: "Entry (Opt-in)",
        isLowerLevel: true,
        dignityNote: {
          en: "Below your NCO leadership band. Hidden by default by Dignity Guard unless you opt in.",
          hi: "आपके NCO नेतृत्व स्तर से नीचे। डिग्निटी गार्ड द्वारा डिफ़ॉल्ट रूप से छिपाया गया।",
          mr: "तुमच्या NCO नेतृत्व पातळीपेक्षा कमी भूमिका. डिग्निटी गार्डद्वारे लपवलेली.",
        },
      },
    ],
    steps: [
      {
        id: "nco-step-1",
        category: "reskilling",
        timelineWindow: {
          en: "Days 1–30",
          hi: "दिन 1–30",
          mr: "दिवस १–३०",
        },
        title: {
          en: "Translate Section & Store Leadership into Civilian Terms",
          hi: "सेक्शन और स्टोर नेतृत्व को सिविलियन कौशल में बदलें",
          mr: "सेक्शन व स्टोअर नेतृत्वाचे नागरी कौशल्यांत रूपांतर करा",
        },
        description: {
          en: "Convert daily parade, ration/equipment accountability, convoy coordination, and team coaching into supervisory metrics without revealing unit details.",
          hi: "दैनिक अनुशासन, इन्वेंटरी जवाबदेही और टीम प्रबंधन को बिना यूनिट विवरण बताए सुपरवाइज़री रिज्यूमे में बदलें।",
          mr: "दैनिक शिस्त, इन्व्हेंटरी जबाबदारी आणि टीम व्यवस्थापन हे युनिटची माहिती न देता सुपरवायझरी प्रोफाइलमध्ये मांडा.",
        },
        actionChecklist: [
          {
            en: "Run Veer AI Skill Translator on your trade duties",
            hi: "अपने ट्रेड कार्यों पर Veer AI कौशल अनुवादक चलाएँ",
            mr: "तुमच्या कामाच्या वर्णनावर Veer AI कौशल्य भाषांतरकार चालवा",
          },
          {
            en: "Register on DGR Resettlement & Rajya Sainik Board portal",
            hi: "DGR पुनर्वास और राज्य सैनिक बोर्ड पोर्टल पर पंजीकरण करें",
            mr: "DGR पुनर्वसन आणि राज्य सैनिक बोर्ड पोर्टलवर नोंदणी करा",
          },
        ],
        source: "Directorate General Resettlement (DGR)",
        sourceUrl: "https://dgrindia.gov.in/",
        lastVerified: "2026-10-15",
      },
      {
        id: "nco-step-2",
        category: "certification",
        timelineWindow: {
          en: "Days 31–75",
          hi: "दिन 31–75",
          mr: "दिवस ३१–७५",
        },
        title: {
          en: "Complete NSQF Level 5–6 Bridge Certification",
          hi: "NSQF लेवल 5–6 ब्रिज प्रमाणन पूरा करें",
          mr: "NSQF स्तर ५–६ ब्रिज प्रमाणपत्र पूर्ण करा",
        },
        description: {
          en: "Pick one high-demand badge: Industrial Safety (NEBOSH/DISM), Warehouse Supervisory Ops, EV Fleet Maintenance, or DGCA Drone Pilot.",
          hi: "मांग वाले प्रमाणपत्र चुनें: इंडस्ट्रियल सेफ्टी, वेयरहाउस सुपरवाइज़र, EV मेंटेनेंस या DGCA ड्रोन पायलट।",
          mr: "मागणी असलेले प्रमाणपत्र निवडा: औद्योगिक सुरक्षा, वेअरहाऊस सुपरवायझर, EV किंवा DGCA ड्रोन पायलट.",
        },
        actionChecklist: [
          {
            en: "Save 2 Bridge Courses to your Learning Plan",
            hi: "अपने लर्निंग प्लान में 2 ब्रिज कोर्स सेव करें",
            mr: "तुमच्या लर्निंग प्लॅनमध्ये २ ब्रिज कोर्सेस जतन करा",
          },
          {
            en: "Apply for DGR/NSDC fee waiver or Skill India RPL credit",
            hi: "DGR/NSDC शुल्क छूट या Skill India RPL क्रेडिट के लिए आवेदन करें",
            mr: "DGR/NSDC शुल्क सवलत किंवा Skill India RPL साठी अर्ज करा",
          },
        ],
        source: "Skill India Digital / NSDC",
        sourceUrl: "https://www.skillindiadigital.gov.in/",
        lastVerified: "2026-10-20",
      },
      {
        id: "nco-step-3",
        category: "employment",
        timelineWindow: {
          en: "Days 76–120",
          hi: "दिन 76–120",
          mr: "दिवस ७६–१२०",
        },
        title: {
          en: "Apply Only to Dignity-Pledge Supervisory Roles",
          hi: "केवल डिग्निटी-प्लेज़ सुपरवाइज़री भूमिकाओं में आवेदन करें",
          mr: "केवळ डिग्निटी-प्लेझ सुपरवायझरी भूमिकांसाठी अर्ज करा",
        },
        description: {
          en: "Target logistics hubs, port/airport security ops, manufacturing EHS departments, and solar/telecom field ops with verified Dignity Pledge employers.",
          hi: "लॉजिस्टिक्स हब, प्लांट सुरक्षा संचालन और मैन्युफैक्चरिंग EHS भूमिकाओं में सत्यापित नियोक्ताओं के साथ जुड़ें।",
          mr: "लॉजिस्टिक्स हब, प्लांट सुरक्षा ऑपरेशन्स आणि मॅन्युफॅक्चरिंग EHS भूमिकांमध्ये सत्यापित नियोक्त्यांकडे अर्ज करा.",
        },
        actionChecklist: [
          {
            en: "Book a 30-min resume review in Mentors & Seva Circle",
            hi: "मेंटर्स सर्कल में 30-मिनट का रिज्यूमे रिव्यू बुक करें",
            mr: "मेंटर सर्कलमध्ये ३० मिनिटांचा रिझ्युमे आढावा बुक करा",
          },
        ],
        source: "VeerSetu Dignity Framework & DGR Placement Cells",
        sourceUrl: "https://dgrindia.gov.in/",
        lastVerified: "2026-10-22",
      },
      {
        id: "nco-step-4",
        category: "entrepreneurship",
        timelineWindow: {
          en: "Months 4–6",
          hi: "माह 4–6",
          mr: "महिने ४–६",
        },
        title: {
          en: "Launch a Micro-Enterprise or Fleet/Safety Venture",
          hi: "माइक्रो-एंटरप्राइज़ या सेफ्टी/फ्लीट उद्यम शुरू करें",
          mr: "सूक्ष्म-उद्योग किंवा सेफ्टी/फ्लीट व्यवसाय सुरू करा",
        },
        description: {
          en: "Use Udyam Guide to validate a local EV workshop, safety audit consultancy, or DGR-empanelled security supervision agency with MUDRA/PMEGP support.",
          hi: "उद्यम गाइड के साथ MUDRA/PMEGP सहायता से EV वर्कशॉप, सेफ्टी ऑडिट या सुपरवाइज़री एजेंसी की योजना बनाएँ।",
          mr: "उद्यम गाईडद्वारे MUDRA/PMEGP मदतीने EV वर्कशॉप किंवा सुरक्षा सल्लागार सेवा तपासा.",
        },
        actionChecklist: [
          {
            en: "Run break-even numbers in Udyam Guide",
            hi: "उद्यम गाइड में ब्रेक-ईवन कैलकुलेटर चलाएँ",
            mr: "उद्यम गाईडमधील ब्रेक-ईव्हन कॅल्क्युलेटर तपासा",
          },
        ],
        source: "Ministry of MSME — Udyam Registration",
        sourceUrl: "https://udyamregistration.gov.in/",
        lastVerified: "2026-10-18",
      },
      {
        id: "nco-step-5",
        category: "community",
        timelineWindow: {
          en: "Ongoing",
          hi: "निरंतर",
          mr: "सतत",
        },
        title: {
          en: "Two-Way Bridge: Earn Seva Hours Mentoring Youth",
          hi: "टू-वे ब्रिज: युवाओं को मार्गदर्शन देकर सेवा घंटे अर्जित करें",
          mr: "टू-वे ब्रिज: युवकांना मार्गदर्शन करून सेवा तास मिळवा",
        },
        description: {
          en: "Lead weekend discipline, fitness, and crisis-readiness circles for college students while receiving hands-on help with Excel, mobile banking, and AI tools.",
          hi: "छात्रों को अनुशासन व संकट प्रबंधन सिखाएँ और बदले में एक्सेल व AI टूल्स सीखें।",
          mr: "विद्यार्थ्यांना शिस्त व संकट व्यवस्थापन शिकवा आणि त्या बदल्यात डिजिटल कौशल्ये शिका.",
        },
        actionChecklist: [
          {
            en: "Log your first 2 Seva Hours in Seva Circle",
            hi: "सेवा सर्कल में अपने पहले 2 सेवा घंटे दर्ज करें",
            mr: "सेवा सर्कलमध्ये तुमचे पहिले २ सेवा तास नोंदवा",
          },
        ],
        source: "VeerSetu Seva Charter",
        sourceUrl: "https://nss.gov.in/",
        lastVerified: "2026-10-25",
      },
    ],
  },

  jco: {
    rankGroup: "jco",
    tagline: {
      en: "Experience Is the Asset",
      hi: "अनुभव ही सबसे बड़ी पूंजी है",
      mr: "अनुभव हीच खरी संपत्ती",
    },
    summary: {
      en: "JCOs retire with 24–30 years of people, conflict-resolution, and training wisdom. Focus on roles where seniority is the qualification, paired with short, part-time regional-language bridge courses.",
      hi: "JCO 24–30 वर्षों के जन-प्रबंधन और प्रशिक्षण अनुभव के साथ सेवानिवृत्त होते हैं। ऐसी भूमिकाएँ चुनें जहाँ वरिष्ठता ही योग्यता हो, और क्षेत्रीय भाषा में संक्षिप्त कोर्स करें।",
      mr: "JCO २४–३० वर्षांच्या मनुष्यबळ आणि प्रशिक्षण अनुभवासह निवृत्त होतात. जिथे ज्येष्ठता हीच पात्रता आहे अशा भूमिका आणि प्रादेशिक भाषेतील लघु अभ्यासक्रम निवडा.",
    },
    targetRoles: [
      {
        id: "jco-role-1",
        title: {
          en: "NSQF Certified Trainer & Vocational Assessor",
          hi: "NSQF प्रमाणित ट्रेनर और वोकेशनल असेसर",
          mr: "NSQF प्रमाणित ट्रेनर व व्यावसायिक मूल्यांकनकर्ता",
        },
        roleFamily: "Trainer-Assessor",
        skillFitScore: 96,
        leadershipLevel: "Manager",
        dignityNote: {
          en: "Respects decades of drill, instructional delivery, and fair evaluation standards.",
          hi: "दशकों के प्रशिक्षण और निष्पक्ष मूल्यांकन अनुभव का सम्मान।",
          mr: "दशकांच्या प्रशिक्षण आणि निष्पक्ष मूल्यमापन अनुभवाचा सन्मान.",
        },
      },
      {
        id: "jco-role-2",
        title: {
          en: "NCC / Sainik School / Campus Discipline & Leadership Instructor",
          hi: "NCC / सैनिक स्कूल / कैंपस अनुशासन एवं नेतृत्व प्रशिक्षक",
          mr: "NCC / सैनिक स्कूल / कॅम्पस शिस्त व नेतृत्व प्रशिक्षक",
        },
        roleFamily: "Education & Youth Leadership",
        skillFitScore: 95,
        leadershipLevel: "Manager",
        dignityNote: {
          en: "High-prestige campus mentoring role shaping youth character and physical readiness.",
          hi: "छात्रों के चरित्र निर्माण और नेतृत्व विकास की सम्मानजनक भूमिका।",
          mr: "विद्यार्थ्यांचे चारित्र्य व नेतृत्व घडवणारी प्रतिष्ठित भूमिका.",
        },
      },
      {
        id: "jco-role-3",
        title: {
          en: "Disaster Management & Civil Defence Master Trainer",
          hi: "आपदा प्रबंधन एवं नागरिक सुरक्षा मास्टर ट्रेनर",
          mr: "आपत्ती व्यवस्थापन व नागरी संरक्षण मास्टर ट्रेनर",
        },
        roleFamily: "Disaster & Civil Defence",
        skillFitScore: 92,
        leadershipLevel: "Manager",
        dignityNote: {
          en: "Works with SDMA, municipalities, and factories on flood, fire, and evacuation drills.",
          hi: "SDMA, नगर निकायों और कारखानों के साथ आपदा तैयारी प्रशिक्षण।",
          mr: "SDMA, महापालिका आणि कारखान्यांसाठी आपत्ती सराव प्रशिक्षण.",
        },
      },
      {
        id: "jco-role-4",
        title: {
          en: "Farmer Producer Organisation (FPO) / Cooperative Operations Manager",
          hi: "किसान उत्पादक संगठन (FPO) / सहकारी संचालन प्रबंधक",
          mr: "शेतकरी उत्पादक कंपनी (FPO) / सहकारी व्यवस्थापक",
        },
        roleFamily: "Agri & FPO Management",
        skillFitScore: 89,
        leadershipLevel: "Manager",
        dignityNote: {
          en: "Brings trust, transparent bookkeeping, and rural community mobilisation to local FPOs.",
          hi: "ग्रामीण समुदायों और FPO में पारदर्शी संचालन और विश्वास का नेतृत्व।",
          mr: "ग्रामीण समुदाय आणि FPO मध्ये पारदर्शक कारभार व विश्वासार्ह नेतृत्व.",
        },
      },
      {
        id: "jco-role-5",
        title: {
          en: "Independent Compliance & Facility Liaison Consultant",
          hi: "स्वतंत्र अनुपालन एवं सुविधा संपर्क सलाहकार",
          mr: "स्वतंत्र अनुपालन व सुविधा संपर्क सल्लागार",
        },
        roleFamily: "Consulting & Admin",
        skillFitScore: 85,
        leadershipLevel: "Senior Advisor",
        dignityNote: {
          en: "Flexible part-time advisory for industrial estates, townships, and universities.",
          hi: "औद्योगिक परिसरों और विश्वविद्यालयों के लिए लचीला पार्ट-टाइम परामर्श।",
          mr: "औद्योगिक वसाहती आणि विद्यापीठांसाठी लवचिक अर्धवेळ सल्लामसलत.",
        },
      },
      {
        id: "jco-role-lower",
        title: {
          en: "Night Shift Watchman / Caretaker",
          hi: "रात्रि पाली चौकीदार / केयरटेकर",
          mr: "रात्रपाळी वॉचमन / केअरटेकर",
        },
        roleFamily: "Basic Guarding",
        skillFitScore: 28,
        leadershipLevel: "Entry (Opt-in)",
        isLowerLevel: true,
        dignityNote: {
          en: "Severely under-utilises 25+ years of JCO command experience. Hidden unless explicitly opted in.",
          hi: "25+ वर्षों के JCO अनुभव का अत्यधिक कम उपयोग। केवल विकल्प चुनने पर ही दिखेगा।",
          mr: "२५+ वर्षांच्या JCO अनुभवाचा अत्यंत कमी वापर. केवळ तुमची परवानगी असल्यासच दिसेल.",
        },
      },
    ],
    steps: [
      {
        id: "jco-step-1",
        category: "reskilling",
        timelineWindow: {
          en: "Weeks 1–3",
          hi: "सप्ताह 1–3",
          mr: "आठवडे १–३",
        },
        title: {
          en: "Recognise Seniority & People-Governance Capital",
          hi: "वरिष्ठता और जन-प्रबंधन पूंजी को पहचानें",
          mr: "ज्येष्ठता आणि लोक-व्यवस्थापन भांडवल ओळखा",
        },
        description: {
          en: "No starting from zero: document mentoring of 100+ personnel, welfare administration, dispute mediation, and inspection rigor.",
          hi: "शून्य से शुरुआत नहीं: 100+ कर्मियों के मार्गदर्शन, कल्याण प्रबंधन और निरीक्षण अनुभव को संकलित करें।",
          mr: "शून्यातून सुरुवात नाही: १००+ कर्मचाऱ्यांचे मार्गदर्शन, कल्याण व्यवस्थापन आणि तपासणी अनुभव मांडा.",
        },
        actionChecklist: [
          {
            en: "Choose Hindi or Marathi regional mode in Header if preferred",
            hi: "यदि चाहें तो हेडर में हिंदी या मराठी भाषा चुनें",
            mr: "आवडीनुसार शीर्षलेखामध्ये मराठी किंवा हिंदी भाषा निवडा",
          },
        ],
        source: "NSDC Recognition of Prior Learning (RPL)",
        sourceUrl: "https://nsdcindia.org/",
        lastVerified: "2026-10-12",
      },
      {
        id: "jco-step-2",
        category: "certification",
        timelineWindow: {
          en: "Weeks 4–8 (Part-time)",
          hi: "सप्ताह 4–8 (पार्ट-टाइम)",
          mr: "आठवडे ४–८ (अर्धवेळ)",
        },
        title: {
          en: "Short Regional-Language Bridge Module",
          hi: "क्षेत्रीय भाषा में संक्षिप्त ब्रिज मॉड्यूल",
          mr: "प्रादेशिक भाषेतील लघु ब्रिज अभ्यासक्रम",
        },
        description: {
          en: "Take a 2–6 week part-time certification: NSDC ToT (Training of Trainers), NDMA Community Disaster Responder, or NABARD FPO Management.",
          hi: "2–6 सप्ताह का पार्ट-टाइम कोर्स चुनें: NSDC ट्रेनर-असेसर, NDMA आपदा प्रशिक्षक या NABARD FPO प्रबंधन।",
          mr: "२–६ आठवड्यांचा अर्धवेळ अभ्यासक्रम निवडा: NSDC ट्रेनर, NDMA आपत्ती प्रशिक्षक किंवा FPO व्यवस्थापन.",
        },
        actionChecklist: [
          {
            en: "Filter Bridge Courses by 'Part-time Regional' & HI/MR",
            hi: "ब्रिज कोर्स को 'पार्ट-टाइम क्षेत्रीय' और हिंदी/मराठी से फ़िल्टर करें",
            mr: "ब्रिज कोर्सेसमध्ये 'Part-time Regional' आणि मराठी/हिंदी निवडा",
          },
        ],
        source: "NSDC Takshashila & NIDM",
        sourceUrl: "https://nidm.gov.in/",
        lastVerified: "2026-10-19",
      },
      {
        id: "jco-step-3",
        category: "employment",
        timelineWindow: {
          en: "Months 2–4",
          hi: "माह 2–4",
          mr: "महिने २–४",
        },
        title: {
          en: "Connect with Schools, SDMA, and Rural Cooperatives",
          hi: "स्कूलों, SDMA और ग्रामीण सहकारी समितियों से जुड़ें",
          mr: "शाळा, SDMA आणि ग्रामीण सहकारी संस्थांशी जोडा",
        },
        description: {
          en: "Apply for campus warden/instructor, district disaster trainer, or FPO CEO/manager tracks through Dignity-Pledge partners.",
          hi: "सैनिक स्कूलों, जिला आपदा प्राधिकरण या FPO प्रबंधक पदों के लिए आवेदन करें।",
          mr: "सैनिक शाळा, जिल्हा आपत्ती प्राधिकरण किंवा FPO व्यवस्थापक पदांसाठी अर्ज करा.",
        },
        actionChecklist: [
          {
            en: "Connect with an Established JCO Mentor in Seva Circle",
            hi: "सेवा सर्कल में अनुभवी JCO मेंटर से जुड़ें",
            mr: "सेवा सर्कलमध्ये अनुभवी JCO मार्गदर्शकांशी संपर्क साधा",
          },
        ],
        source: "Kendriya Sainik Board & SFAC FPO Guidelines",
        sourceUrl: "https://ksb.gov.in/",
        lastVerified: "2026-10-10",
      },
      {
        id: "jco-step-4",
        category: "entrepreneurship",
        timelineWindow: {
          en: "Months 4–8",
          hi: "माह 4–8",
          mr: "महिने ४–८",
        },
        title: {
          en: "Build an FPO Agri-Hub or Local Training Academy",
          hi: "FPO एग्री-हब या स्थानीय प्रशिक्षण अकादमी शुरू करें",
          mr: "FPO कृषी-केंद्र किंवा स्थानिक प्रशिक्षण अकादमी सुरू करा",
        },
        description: {
          en: "Anchor a district pre-recruitment/skill coaching centre or cold-chain/agri-processing collective with transparent governance.",
          hi: "पारदर्शी संचालन के साथ जिला स्तरीय कौशल अकादमी या कृषि-प्रसंस्करण केंद्र स्थापित करें।",
          mr: "पारदर्शक व्यवस्थापनासह जिल्हास्तरीय कौशल्य अकादमी किंवा कृषी-प्रक्रिया केंद्र उभारा.",
        },
        actionChecklist: [
          {
            en: "Review FPO & Training Academy blueprints in Udyam Guide",
            hi: "उद्यम गाइड में FPO और प्रशिक्षण अकादमी मॉडल देखें",
            mr: "उद्यम गाईडमधील FPO आणि प्रशिक्षण अकादमी आराखडा पहा",
          },
        ],
        source: "SFAC / NABARD & NIESBUD",
        sourceUrl: "https://sfacindia.com/",
        lastVerified: "2026-10-16",
      },
      {
        id: "jco-step-5",
        category: "community",
        timelineWindow: {
          en: "Ongoing",
          hi: "निरंतर",
          mr: "सतत",
        },
        title: {
          en: "Lead Civic Preparedness & Student Character Circles",
          hi: "नागरिक तैयारी और छात्र चरित्र निर्माण मंडलों का नेतृत्व करें",
          mr: "नागरी सज्जता आणि विद्यार्थी चारित्र्य मंडळांचे नेतृत्व करा",
        },
        description: {
          en: "Host regional-language leadership circles for youth while pairing with a college student for WhatsApp Business, UPI accounting, and digital forms.",
          hi: "युवाओं को क्षेत्रीय भाषा में नेतृत्व सिखाएँ और छात्रों से डिजिटल अकाउंटिंग व फॉर्म भरना सीखें।",
          mr: "युवकांना प्रादेशिक भाषेत नेतृत्व शिकवा आणि विद्यार्थ्यांमार्फत डिजिटल साधने शिका.",
        },
        actionChecklist: [
          {
            en: "Pair with a Reverse Tech Mentor in Seva Circle",
            hi: "सेवा सर्कल में रिवर्स टेक मेंटर से जुड़ें",
            mr: "सेवा सर्कलमध्ये रिवर्स टेक मेंटरसोबत जोडा",
          },
        ],
        source: "VeerSetu Two-Way Bridge",
        sourceUrl: "https://www.mygov.in/",
        lastVerified: "2026-10-25",
      },
    ],
  },

  officer: {
    rankGroup: "officer",
    tagline: {
      en: "Refresh & Return",
      hi: "नवीनीकरण और वापसी",
      mr: "अद्ययावत व्हा आणि परत या",
    },
    summary: {
      en: "Strategic command leadership stays razor-sharp, while modern corporate stacks, AI workflows, ESG/CSR norms, and board governance evolve fast. Audit knowledge gaps, refresh via reverse mentoring, and step into advisory and institution-building roles.",
      hi: "रणनीतिक नेतृत्व सदैव मज़बूत रहता है, लेकिन आधुनिक कॉर्पोरेट टूल्स, AI, CSR/ESG और बोर्ड गवर्नेंस तेज़ी से बदलते हैं। नॉलेज-गैप ऑडिट करें और एडवाइज़री व नीति भूमिकाओं में लौटें।",
      mr: "धोरणात्मक नेतृत्व मजबूत असतेच, पण आधुनिक साधने, AI, CSR/ESG आणि गव्हर्नन्स झपाट्याने बदलतात. नॉलेज-गॅप ऑडिट करून सल्लागार व संस्था-निर्मिती भूमिकांत प्रवेश करा.",
    },
    targetRoles: [
      {
        id: "off-role-1",
        title: {
          en: "Independent Director / Strategic Advisory Board Member",
          hi: "स्वतंत्र निदेशक / रणनीतिक सलाहकार बोर्ड सदस्य",
          mr: "स्वतंत्र संचालक / धोरणात्मक सल्लागार मंडळ सदस्य",
        },
        roleFamily: "Governance & Board Advisory",
        skillFitScore: 95,
        leadershipLevel: "Senior Advisor",
        dignityNote: {
          en: "Brings crisis governance, risk audit, and ethical oversight to mid-cap boards and defence-tech startups.",
          hi: "संकट प्रबंधन, जोखिम ऑडिट और नैतिक नेतृत्व का बोर्ड स्तर पर योगदान।",
          mr: "संकट व्यवस्थापन, जोखीम ऑडिट आणि नैतिक देखरेखीचे योगदान.",
        },
      },
      {
        id: "off-role-2",
        title: {
          en: "Head of CSR, ESG & Foundation Operations",
          hi: "CSR, ESG और फाउंडेशन संचालन प्रमुख",
          mr: "CSR, ESG व फाउंडेशन ऑपरेशन्स प्रमुख",
        },
        roleFamily: "CSR & Social Impact",
        skillFitScore: 93,
        leadershipLevel: "Manager",
        dignityNote: {
          en: "Applies large-scale programme execution, vendor audit, and community impact governance.",
          hi: "बड़े कार्यक्रमों के क्रियान्वयन और सामाजिक प्रभाव प्रबंधन का उपयोग।",
          mr: "मोठ्या कार्यक्रमांची अंमलबजावणी आणि सामाजिक प्रभाव व्यवस्थापनाचा वापर.",
        },
      },
      {
        id: "off-role-3",
        title: {
          en: "University Registrar / Dean of Operations / Institution Builder",
          hi: "विश्वविद्यालय कुलसचिव / संचालन डीन / संस्था निर्माता",
          mr: "विद्यापीठ कुलसचिव / ऑपरेशन्स डीन / संस्था निर्माते",
        },
        roleFamily: "Education & Institution Building",
        skillFitScore: 91,
        leadershipLevel: "Senior Advisor",
        dignityNote: {
          en: "Builds academic campuses, research parks, and multi-department governance frameworks.",
          hi: "शैक्षणिक परिसरों और बहु-विभागीय प्रशासनिक ढांचे का निर्माण।",
          mr: "शैक्षणिक संकुले आणि बहु-विभागीय प्रशासनिक चौकटीची उभारणी.",
        },
      },
      {
        id: "off-role-4",
        title: {
          en: "Public Policy & Critical Infrastructure Resilience Fellow",
          hi: "लोक नीति और महत्वपूर्ण बुनियादी ढांचा लचीलापन फेलो",
          mr: "सार्वजनिक धोरण व पायाभूत सुविधा लवचिकता फेलो",
        },
        roleFamily: "Policy & Think Tanks",
        skillFitScore: 88,
        leadershipLevel: "Senior Advisor",
        dignityNote: {
          en: "Contributes strategic risk, cyber/maritime/supply-chain resilience insights to policy bodies.",
          hi: "नीति संस्थानों में रणनीतिक जोखिम और सप्लाई-चेन सुरक्षा का योगदान।",
          mr: "धोरण संस्थांमध्ये धोरणात्मक जोखीम व पुरवठा-साखळी लवचिकतेचे योगदान.",
        },
      },
      {
        id: "off-role-lower",
        title: {
          en: "Junior Admin Coordinator (Entry-level)",
          hi: "जूनियर एडमिन कोऑर्डिनेटर (प्रारंभिक स्तर)",
          mr: "कनिष्ठ प्रशासन समन्वयक (प्राथमिक स्तर)",
        },
        roleFamily: "Entry Admin",
        skillFitScore: 30,
        leadershipLevel: "Entry (Opt-in)",
        isLowerLevel: true,
        dignityNote: {
          en: "Mismatch for senior command experience. Blocked by Dignity Guard unless explicitly toggled.",
          hi: "वरिष्ठ कमान अनुभव से मेल नहीं खाती। डिग्निटी गार्ड द्वारा रोकी गई भूमिका।",
          mr: "वरिष्ठ कमांड अनुभवाशी विसंगत भूमिका. डिग्निटी गार्डद्वारे लपवलेली.",
        },
      },
    ],
    steps: [
      {
        id: "off-step-1",
        category: "reskilling",
        timelineWindow: {
          en: "Weeks 1–2",
          hi: "सप्ताह 1–2",
          mr: "आठवडे १–२",
        },
        title: {
          en: "Run the 5-Pillar Knowledge-Gap Audit",
          hi: "5-स्तंभीय नॉलेज-गैप ऑडिट पूरा करें",
          mr: "५-स्तंभीय नॉलेज-गॅप ऑडिट पूर्ण करा",
        },
        description: {
          en: "Benchmark familiarity across Digital Tools, AI Basics, Finance & Compliance, Modern Agile Management, and Corporate/CSR Governance.",
          hi: "डिजिटल टूल्स, AI बेसिक्स, वित्त व अनुपालन, आधुनिक प्रबंधन और गवर्नेंस में अपनी तैयारी की जांच करें।",
          mr: "डिजिटल साधने, AI मूलतत्त्वे, वित्त व अनुपालन, आधुनिक व्यवस्थापन आणि गव्हर्नन्स यातील तयारी तपासा.",
        },
        actionChecklist: [
          {
            en: "Complete the interactive Knowledge-Gap Audit on My Bridge",
            hi: "माई ब्रिज पर नॉलेज-गैप ऑडिट पूरा करें",
            mr: "माय ब्रिजवर नॉलेज-गॅप ऑडिट पूर्ण करा",
          },
        ],
        source: "IICA Independent Director Databank & DGR Management Courses",
        sourceUrl: "https://www.independentdirectorsdatabank.in/",
        lastVerified: "2026-10-21",
      },
      {
        id: "off-step-2",
        category: "certification",
        timelineWindow: {
          en: "Weeks 3–10",
          hi: "सप्ताह 3–10",
          mr: "आठवडे ३–१०",
        },
        title: {
          en: "Targeted Executive Refresher & Reverse Mentoring",
          hi: "लक्षित एग्जीक्यूटिव रिफ्रेशर और रिवर्स मेंटरिंग",
          mr: "लक्ष्यित एक्झिक्युटिव्ह रिफ्रेशर आणि रिवर्स मेंटरिंग",
        },
        description: {
          en: "Pair executive modules (SWAYAM AI/Governance, IICA Board Readiness, PMP/Agile) with 1:1 reverse-mentoring sessions from young product/AI professionals.",
          hi: "SWAYAM व IICA मॉड्यूल के साथ युवा टेक पेशेवरों से 1:1 रिवर्स मेंटरिंग लें।",
          mr: "SWAYAM व IICA मॉड्यूल्ससोबत तरुण टेक व्यावसायिकांकडून १:१ रिवर्स मेंटरिंग घ्या.",
        },
        actionChecklist: [
          {
            en: "Ask Veer AI Knowledge-Refresh Coach to explain any modern term",
            hi: "Veer AI नॉलेज-रिफ्रेश कोच से आधुनिक विषय सरल भाषा में समझें",
            mr: "Veer AI नॉलेज-रिफ्रेश कोचला आधुनिक संज्ञा सोप्या भाषेत विचारा",
          },
        ],
        source: "SWAYAM / NPTEL & IIM-DGR MDP",
        sourceUrl: "https://swayam.gov.in/",
        lastVerified: "2026-10-19",
      },
      {
        id: "off-step-3",
        category: "employment",
        timelineWindow: {
          en: "Months 3–5",
          hi: "माह 3–5",
          mr: "महिने ३–५",
        },
        title: {
          en: "Position for Board, CSR, Policy & Institution Roles",
          hi: "बोर्ड, CSR, नीति और संस्थान नेतृत्व भूमिकाओं की ओर बढ़ें",
          mr: "बोर्ड, CSR, धोरण आणि संस्थात्मक नेतृत्वासाठी सज्ज व्हा",
        },
        description: {
          en: "Publish an outcomes-driven civilian executive brief focusing on P&L equivalents, risk governance, and stakeholder alignment.",
          hi: "जोखिम प्रशासन और बड़े कार्यक्रम नेतृत्व पर केंद्रित सिविलियन एग्जीक्यूटिव प्रोफाइल तैयार करें।",
          mr: "जोखीम प्रशासन आणि मोठ्या कार्यक्रमांच्या नेतृत्वावर आधारित नागरी प्रोफाइल तयार करा.",
        },
        actionChecklist: [
          {
            en: "Draft executive bio via Veer AI Resume Writer and review before saving",
            hi: "Veer AI से बायो ड्राफ्ट करें और समीक्षा के बाद सेव करें",
            mr: "Veer AI द्वारे बायो मसुदा तयार करा आणि तपासून जतन करा",
          },
        ],
        source: "IICA & MCA CSR Rules Reference",
        sourceUrl: "https://www.mca.gov.in/",
        lastVerified: "2026-10-14",
      },
      {
        id: "off-step-4",
        category: "entrepreneurship",
        timelineWindow: {
          en: "Months 5–9",
          hi: "माह 5–9",
          mr: "महिने ५–९",
        },
        title: {
          en: "Found an Advisory Practice, Skill Institute, or Impact Venture",
          hi: "एडवाइज़री प्रैक्टिस, स्किल इंस्टिट्यूट या सोशल वेंचर शुरू करें",
          mr: "सल्लागार संस्था, कौशल्य संस्था किंवा सामाजिक उपक्रम सुरू करा",
        },
        description: {
          en: "Establish a boutique ESG/risk advisory LLP or partner with Section-8/higher-ed incubators.",
          hi: "ESG/रिस्क एडवाइज़री LLP या सेक्शन-8 कौशल संस्थान की स्थापना करें।",
          mr: "ESG/जोखीम सल्लागार LLP किंवा सेक्शन-८ कौशल्य संस्थेची स्थापना करा.",
        },
        actionChecklist: [
          {
            en: "Compare LLP vs Section-8 vs Pvt Ltd in Udyam Guide",
            hi: "उद्यम गाइड में LLP बनाम Pvt Ltd संरचना की तुलना करें",
            mr: "उद्यम गाईडमध्ये LLP विरुद्ध Pvt Ltd रचनेची तुलना करा",
          },
        ],
        source: "MCA & Startup India",
        sourceUrl: "https://www.startupindia.gov.in/",
        lastVerified: "2026-10-18",
      },
      {
        id: "off-step-5",
        category: "community",
        timelineWindow: {
          en: "Ongoing",
          hi: "निरंतर",
          mr: "सतत",
        },
        title: {
          en: "Two-Way Bridge: Mentor Student Leaders & Learn Modern Tech",
          hi: "टू-वे ब्रिज: छात्र नेताओं का मार्गदर्शन करें और आधुनिक टेक सीखें",
          mr: "टू-वे ब्रिज: विद्यार्थी नेत्यांना मार्गदर्शन करा आणि आधुनिक तंत्रज्ञान शिका",
        },
        description: {
          en: "Run crisis-decision case workshops for university fellows while trading reverse-mentoring hours on AI workflows and modern analytics.",
          hi: "विश्वविद्यालय छात्रों के लिए संकट-निर्णय कार्यशालाएँ लें और बदले में AI वर्कफ़्लो सीखें।",
          mr: "विद्यापीठातील विद्यार्थ्यांसाठी संकट-निर्णय कार्यशाळा घ्या आणि बदल्यात AI कार्यपद्धती शिका.",
        },
        actionChecklist: [
          {
            en: "Offer 2 Seva Hours of Leadership/Crisis Mentoring",
            hi: "नेतृत्व और संकट प्रबंधन के 2 सेवा घंटे दें",
            mr: "नेतृत्व व संकट व्यवस्थापनाचे २ सेवा तास द्या",
          },
        ],
        source: "VeerSetu Seva Circle",
        sourceUrl: "https://www.aicte-india.org/",
        lastVerified: "2026-10-25",
      },
    ],
  },
};
