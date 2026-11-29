import { Locale, LocalizedText } from "@/types/veersetu";

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.en;
}

export const UI_STRINGS = {
  brandName: { en: "VeerSetu", hi: "वीरसेतु", mr: "वीरसेतू" },
  heroHeadline: {
    en: "A bridge for those who bridged us",
    hi: "जिन्होंने हमें जोड़ा, उनके लिए एक सेतु",
    mr: "ज्यांनी आपल्याला जोडले, त्यांच्यासाठी एक सेतू",
  },
  heroSub: {
    en: "A free, rank-aware second-mission platform helping retired Indian defence personnel (NCOs, JCOs, Officers) step into dignified careers, enterprises, and community service.",
    hi: "सेवानिवृत्त भारतीय रक्षा कर्मियों (NCO, JCO, अधिकारी) के लिए सम्मानजनक दूसरे करियर, उद्यम और समाज सेवा का निःशुल्क, रैंक-आधारित मंच।",
    mr: "निवृत्त भारतीय संरक्षण दलातील जवानांसाठी (NCO, JCO, अधिकारी) सन्मानजनक दुसऱ्या करिअर, उद्योग आणि समाजसेवेचा मोफत, रँक-आधारित मंच.",
  },
  startBridge: {
    en: "Start your bridge",
    hi: "अपना सेतु शुरू करें",
    mr: "तुमचा सेतू सुरू करा",
  },
  tryDemoTitle: {
    en: "Try instant demo by rank track",
    hi: "रैंक ट्रैक के अनुसार तुरंत डेमो देखें",
    mr: "रँक ट्रॅकनुसार त्वरित डेमो पहा",
  },
  howItWorks: {
    en: "How VeerSetu works",
    hi: "वीरसेतु कैसे काम करता है",
    mr: "वीरसेतू कसे कार्य करते",
  },
  dignityPledgeTitle: {
    en: "The Dignity Pledge",
    hi: "गरिमा प्रतिज्ञा (Dignity Pledge)",
    mr: "सन्मान प्रतिज्ञा (Dignity Pledge)",
  },
  talkToHuman: {
    en: "Talk to a human",
    hi: "मानव सलाहकार से बात करें",
    mr: "तज्ज्ञ व्यक्तीशी बोला",
  },
  howWeProtectYou: {
    en: "How we protect you",
    hi: "हम आपकी सुरक्षा कैसे करते हैं",
    mr: "आम्ही तुमची सुरक्षा कशी करतो",
  },
  navHome: { en: "Home", hi: "होम", mr: "मुख्यपृष्ठ" },
  navOnboarding: { en: "Onboarding", hi: "ऑनबोर्डिंग", mr: "नोंदणी" },
  navMyBridge: { en: "My Bridge", hi: "मेरा सेतु", mr: "माझा सेतू" },
  navPathways: { en: "Pathways", hi: "मार्गदर्शिका", mr: "मार्गदर्शक" },
  navCourses: { en: "Courses", hi: "कोर्स", mr: "कोर्सेस" },
  navBusiness: { en: "Udyam Guide", hi: "उद्यम गाइड", mr: "उद्यम गाईड" },
  navMentors: { en: "Mentors & Seva", hi: "मेंटर व सेवा", mr: "मेंटर व सेवा" },
  navProfile: { en: "Privacy & Family", hi: "गोपनीयता व परिवार", mr: "गोपनीयता व कुटुंब" },
  navPartner: { en: "Partner Metrics", hi: "पार्टनर डैशबोर्ड", mr: "पार्टनर डॅशबोर्ड" },
  freeForeverBadge: {
    en: "100% Free for Veterans • No Ads • No Data Selling • No False Income Promises",
    hi: "पूर्व सैनिकों के लिए 100% निःशुल्क • कोई विज्ञापन नहीं • कोई डेटा बिक्री नहीं • कोई झूठा आय वादा नहीं",
    mr: "माजी सैनिकांसाठी १००% मोफत • जाहिराती नाहीत • डेटा विक्री नाही • उत्पन्नाची खोटी हमी नाही",
  },
  largeText: { en: "Large text", hi: "बड़ा फ़ॉन्ट", mr: "मोठा मजकूर" },
  footerLine: {
    en: "Built for Pune Hacks by Nerds Room | Team SentinelSolo | Rushikesh Anil Patil",
    hi: "Built for Pune Hacks by Nerds Room | Team SentinelSolo | Rushikesh Anil Patil",
    mr: "Built for Pune Hacks by Nerds Room | Team SentinelSolo | Rushikesh Anil Patil",
  },
  sampleVerifyBanner: {
    en: "Prototype Notice: Courses, schemes, and helpline numbers shown here are sample reference data. Always verify eligibility, fees, and dates on official government portals (DGR, Skill India, NSDC, SWAYAM, MSME) before enrolling or applying.",
    hi: "प्रोटोटाइप सूचना: यहाँ दिखाए गए कोर्स, योजनाएँ और हेल्पलाइन सैंपल संदर्भ डेटा हैं। आवेदन से पहले आधिकारिक सरकारी पोर्टल पर विवरण अवश्य सत्यापित करें।",
    mr: "प्रोटोटाईप सूचना: येथील कोर्सेस, योजना आणि हेल्पलाइन क्रमांक नमुना संदर्भ आहेत. अर्ज करण्यापूर्वी अधिकृत सरकारी पोर्टलवर तपशील तपासा.",
  },
} as const;

export const RANK_LABELS: Record<"nco" | "jco" | "officer", LocalizedText> = {
  nco: {
    en: "NCO Track — Leader, Not Guard",
    hi: "NCO ट्रैक — नेतृत्वकर्ता, पहरेदार नहीं",
    mr: "NCO ट्रॅक — नेतृत्व करणारे, पहारेकरी नाही",
  },
  jco: {
    en: "JCO Track — Experience Is the Asset",
    hi: "JCO ट्रैक — अनुभव ही पूंजी है",
    mr: "JCO ट्रॅक — अनुभव हीच खरी संपत्ती",
  },
  officer: {
    en: "Officer Track — Refresh & Return",
    hi: "Officer ट्रैक — नवीनीकरण और वापसी",
    mr: "Officer ट्रॅक — अद्ययावत व्हा आणि परत या",
  },
};
