export const FOUNDATION_CONFIG = {
  name: "Sinux India Foundation",
  hindiName: "सिनक्स इंडिया फाउंडेशन",
  founder: "Ajay Kashyap",
  founderTitle: "Founder & President",
  address: "Padariya Tula, Bijuwa, Bhira, Lakhimpur Kheri, Uttar Pradesh - 262901",
  website: "https://sinuxindiafoundation.org",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Padariya+Tula+Bijuwa+Bhira+Lakhimpur+Kheri+Uttar+Pradesh+262901",
  contact: {
    phone: "7518338831",
    whatsapp: "917518338831",
    email: "sinuxindiafoundation@gmail.com",
    upiId: "0101785538@indus",
  },
  social: {
    youtube: "https://www.youtube.com/@SinuxIndiaFoundation",
    instagram: "https://www.instagram.com/sinuxindia",
    facebook: "https://www.facebook.com/sinuxindiafoundation",
  },
  legal: {
    registrationType: "Section 8 Company",
    registrationDate: "30 April 2025",
    cin: "U85500UP2025NPL222746",
    pan: "ABQCS1078Q",
    reg12A: "ABOCS1078QE2025101",
    reg80G: "ABQCS1078QF2025101",
    ngoDarpan: "UP/2025/0621967",
    csr1: "Application Submitted – Awaiting Number",
  },
} as const;
export const NAV_DEPARTMENTS = [
  {
    key: "about",
    labelHi: "संस्था की जानकारी",
    labelEn: "About Us",
    items: [
      { label: "Home", href: "/" },
      { label: "About Sinux India Foundation", href: "/about" },
      { label: "Founder & Leadership", href: "/about#founder" },
      { label: "Mission, Vision & Values", href: "/about#mission" },
      { label: "Registration & Legal Details", href: "/about#legal" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    key: "work",
    labelHi: "हमारे कार्य",
    labelEn: "Our Work",
    items: [
      { label: "Animal Welfare & Rescue", href: "/our-work#animal" },
      { label: "Cow Protection & Animal Care", href: "/our-work#cow" },
      { label: "Free Computer Education", href: "/our-work#education" },
      { label: "Community Health Mission", href: "/our-work#health" },
      { label: "JeevSathi Project", href: "/our-work#jeevsathi" },
    ],
  },
  {
    key: "rescue",
    labelHi: "Animal Rescue",
    labelEn: "Animal Rescue",
    items: [
      { label: "Report an Injured Animal", href: "/rescue" },
      { label: "Rescue Request Tracking", href: "/rescue#track" },
      { label: "Volunteer / Rescuer Network", href: "/rescue#volunteers" },
    ],
  },
  {
    key: "education",
    labelHi: "शिक्षा पोर्टल",
    labelEn: "Education",
    items: [
      { label: "Vishuna Computer Institute", href: "/education" },
      { label: "Courses & Training (CCC/ADCA)", href: "/education#courses" },
      { label: "Student Registration", href: "/education#register" },
    ],
  },
  {
    key: "health",
    labelHi: "Health Mission",
    labelEn: "Health Mission",
    items: [
      { label: "Health & Eye Check-up Camps", href: "/health-mission" },
      { label: "Upcoming & Completed Camps", href: "/health-mission#camps" },
    ],
  },
  {
    key: "csr",
    labelHi: "CSR साझेदारी",
    labelEn: "CSR & Corporate",
    items: [
      { label: "CSR Partnership", href: "/csr" },
      { label: "Proposed Projects & Budgets", href: "/csr#projects" },
      { label: "Corporate Partner Enquiry", href: "/csr#enquiry" },
    ],
  },
  {
    key: "donate",
    labelHi: "सहयोग / दान",
    labelEn: "Donate",
    items: [
      { label: "Donate Now (UPI / 80G)", href: "/donate" },
      { label: "Animal Rescue Support", href: "/donate?purpose=animal" },
    ],
  },
  {
    key: "transparency",
    labelHi: "गैलरी व पारदर्शिता", labelEn: "Gallery & Transparency",
    items: [
      { label: "Registration Certificates (12A/80G)", href: "/transparency#certs" },
      { label: "Annual & Financial Statements", href: "/transparency#reports" },
      { label: "📸 Photo Gallery & Ground Work", href: "/gallery-news" }, { label: "📰 News & Press Coverage", href: "/gallery-news" },
    ],
  },
];

