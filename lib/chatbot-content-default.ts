export type ChatbotAction = { label: string; href: string };
export type ChatbotTopic = {
  id: string;
  label: string;
  icon: string;
  keywords: string[];
  response: string;
  actions: ChatbotAction[];
  position: number;
  active: boolean;
};
export type ChatbotContent = {
  title: string;
  subtitle: string;
  welcomeText: string;
  welcomeActions: ChatbotAction[];
  fallbackText: string;
  fallbackActions: ChatbotAction[];
  inputPlaceholder: string;
  topics: ChatbotTopic[];
};

export const defaultChatbotContent: ChatbotContent = {
  title: "ITHS Admissions",
  subtitle: "Online • Instant Assistance",
  welcomeText: "Hello! Welcome to **Institute of Translational Health Science (ITHS)**.\n\nI am your admissions assistant. You can call or WhatsApp our admissions counselor directly, or choose a topic below to get instant information:",
  welcomeActions: [
    { label: "Call Counselor", href: "tel:+917696614978" },
    { label: "Chat on WhatsApp", href: "https://wa.me/917696614978?text=Hello%20ITHS%2C%20I%20would%20like%20to%20enquire%20about%20admissions" },
  ],
  fallbackText: "Thank you for your message! Our admissions counselors can give you precise details regarding admissions, fee structure, syllabus, and seat availability.\n\nWould you like to connect with a counselor right now?",
  fallbackActions: [
    { label: "Call Admissions", href: "tel:+917696614978" },
    { label: "Chat on WhatsApp", href: "https://wa.me/917696614978?text=Hello%20ITHS%2C%20I%20have%20a%20question%20regarding%20admissions" },
    { label: "Submit Enquiry Form", href: "/enquire/" },
  ],
  inputPlaceholder: "Ask about admissions, courses, fees...",
  topics: [
    {
      id: "contact", label: "Call & WhatsApp Details", icon: "phone", position: 1, active: true,
      keywords: ["call", "phone", "contact", "number", "whatsapp", "wtsp", "helpline"],
      response: "You can reach our Admissions Team immediately:\n\n• **Helpline:** +91 76966 14978\n• **WhatsApp:** +91 76966 14978\n• **Email:** admissions@ithsedu.in\n\nOur counselors are available Monday to Saturday to guide you with programme selection and admissions.",
      actions: [
        { label: "Call Now", href: "tel:+917696614978" },
        { label: "Open WhatsApp", href: "https://wa.me/917696614978?text=Hello%20ITHS%2C%20I%20would%20like%20to%20enquire%20about%20admissions" },
        { label: "Enquire Online", href: "/enquire/" },
      ],
    },
    {
      id: "courses", label: "Health Science Programmes", icon: "book", position: 2, active: true,
      keywords: ["course", "programme", "program", "btech", "msc", "phd", "embryology", "cancer", "tissue", "stem cell"],
      response: "ITHS offers specialised undergraduate, postgraduate, and doctoral degrees in translational health sciences, including:\n\n• **B.Tech & M.Tech** in Tissue Engineering & Biotechnology\n• **M.Sc** in Clinical Embryology & Assisted Reproductive Technology\n• **M.Sc** in Cancer Biology & Molecular Oncology\n• **M.Sc** in Molecular Medicine & Neuroscience\n• **Ph.D.** Doctoral research programmes with advanced laboratory access.",
      actions: [
        { label: "Explore All Programmes", href: "/programmes/" },
        { label: "Course Directory", href: "/academics/" },
        { label: "Apply Online", href: "/apply/" },
      ],
    },
    {
      id: "scholarships", label: "Scholarships & ITHS-SET", icon: "trophy", position: 3, active: true,
      keywords: ["scholarship", "set", "fee", "discount", "exam"],
      response: "ITHS-SET is an optional scholarship test run by ITHS, and anyone can take it. The fee is ₹99. The test is online, with 50 questions in 30 minutes. Scholarships go up to ₹1 Lakh, based on your score. Admission does not depend on ITHS-SET. The last date to apply is May 2027.",
      actions: [
        { label: "About ITHS-SET", href: "/iths-set/#register" },
        { label: "Scholarship Details", href: "/admissions/scholarships-iths-set/" },
        { label: "Fee Enquiry", href: "/enquire/?topic=fees" },
      ],
    },
    {
      id: "campuses", label: "Campuses & Hostels", icon: "university", position: 4, active: true,
      keywords: ["campus", "hostel", "bhopal", "hoshiarpur", "mohali", "shimla", "location", "where"],
      response: "ITHS has state-of-the-art academic & research campuses equipped with modern research labs, student wellness studios, libraries, and safe residential hostel facilities at:\n\n• **Bhopal Campus** (Scope Global Skills University)\n• **Shimla Hills Campus** (Bahra University, Waknaghat)\n• **Hoshiarpur Campus** (Rayat Bahra Professional University)\n• **Mohali Campus** (Rayat Bahra University)",
      actions: [
        { label: "View Campuses", href: "/campuses/" },
        { label: "Campus Life", href: "/campus-life/" },
        { label: "Book Campus Tour", href: "/contact/" },
      ],
    },
    {
      id: "admissions", label: "Admissions 2027-28", icon: "graduation", position: 5, active: true,
      keywords: ["admission", "apply", "date", "eligibility", "how to apply"],
      response: "Admissions for Academic Session **2027-28** are currently OPEN!\n\n**Simple 3-step admission process:**\n1. Select your preferred health science programme.\n2. Complete online application or register for ITHS-SET.\n3. Verify documents and confirm your seat with our admissions office.",
      actions: [
        { label: "Apply Online Now", href: "/apply/" },
        { label: "Check Eligibility", href: "/admissions/eligibility/" },
        { label: "How to Apply Guide", href: "/admissions/how-to-apply/" },
      ],
    },
  ],
};
