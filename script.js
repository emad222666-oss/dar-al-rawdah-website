/* ==========================================================================
   Dar Al Rawdah Building Construction — Bilingual Engine & Interactions
   Official Contact:
     WhatsApp: +965 66828230
     Phone:    +965 90072078
     Email:    emad222666@gmail.com
   ========================================================================== */

const WHATSAPP_NUMBER = "96566828230";

const PROJECTS_DATA = [
  {
    src: "assets/project-facade.jpg",
    ar: {
      tag: "واجهات ومساح خارجي",
      title: "واجهة فيلا حديثة — مساح كامل",
      desc: "تشطيب واجهة معمارية حديثة بأعمال المساح الخارجي المستوي وتجهيزها بالكامل للسيجما أو الحجر.",
    },
    en: {
      tag: "Facades & Plastering",
      title: "Modern Villa Facade — Full Plastering",
      desc: "Smooth exterior cement plaster finish on a contemporary villa facade, prepared for Sigma coating or stone cladding.",
    },
  },
  {
    src: "assets/project-elevation.jpg",
    ar: {
      tag: "تنفيذ ميداني",
      title: "مساح خارجي متكامل لقسيمة سكنية",
      desc: "تنفيذ أعمال المساح الخارجي من الأعلى إلى الأسفل تحت إشراف مباشر مع الالتزام بالسلامة والمواعيد.",
    },
    en: {
      tag: "Field Execution",
      title: "Multi-Story Residential Plastering",
      desc: "Complete exterior plastering execution under direct on-site supervision with disciplined scheduling.",
    },
  },
  {
    src: "assets/project-corner.jpg",
    ar: {
      tag: "جودة التأسيس",
      title: "شبك منع التشققات وزوايا مجلفنة",
      desc: "تثبيت الشبك المقاوم للتشققات وزوايا الحماية المجلفنة في نقاط الالتقاء لضمان متانة المساح لسنوات طويلة.",
    },
    en: {
      tag: "Substrate Quality",
      title: "Anti-Crack Mesh & Galvanized Corner Beads",
      desc: "Reinforced anti-crack mesh and galvanized corner beads applied at wall joints for durable, crack-free plastering.",
    },
  },
  {
    src: "assets/project-plumb.jpg",
    ar: {
      tag: "دقة التنفيذ",
      title: "ضبط الاستقامة والأركان بالخيط",
      desc: "عمل فني دقيق لضبط استقامة الجدران والأركان باستخدام الخيط والأدوات المعتمدة قبل التشطيب النهائي.",
    },
    en: {
      tag: "Precision Alignment",
      title: "Plumb-Line Wall & Edge Alignment",
      desc: "Careful plumb-line calibration ensuring crisp vertical edges and even plaster surfaces prior to final finishing.",
    },
  },
  {
    src: "assets/project-prep.jpg",
    ar: {
      tag: "تجهيز الموقع",
      title: "سقالات وشبك حماية للواجهات الجانبية",
      desc: "تنظيم السقالات وتركيب شبك الحماية لتجهيز الواجهات الجانبية وتنفيذ الأعمال بأمان ونظافة.",
    },
    en: {
      tag: "Site Preparation",
      title: "Scaffolding & Protective Mesh Setup",
      desc: "Safe scaffolding and green protective screening installed for clean and organized side-facade execution.",
    },
  },
];

const TRANSLATIONS = {
  ar: {
    "meta.title": "دار الروضة لتشييد المباني | عنوان الثقة والإتقان",
    "meta.description":
      "دار الروضة لتشييد المباني — متخصصون في أعمال المساح وجميع أعمال البناء والتشطيب والسيجما والديكور في الكويت. مجمع فايزة سنتر، الدور الثاني، مكتب 10.",
    "brand.name": "دار الروضة",
    "brand.sub": "لتشييد المباني",
    "brand.aria": "دار الروضة لتشييد المباني",
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.services": "الخدمات",
    "nav.projects": "أعمالنا",
    "nav.contact": "تواصل معنا",
    "nav.quote": "اطلب عرض سعر",
    "nav.whatsapp": "واتساب مباشر",
    "hero.eyebrow": "عنوان الثقة والإتقان",
    "hero.title": "نبني حلمك من الأساس بأعلى معايير الجودة",
    "hero.subtitle":
      "في دار الروضة لتشييد المباني نقدم جميع أعمال البناء والتشطيب والديكور، ومتخصصون في أعمال المساح الخارجي والداخلي والسيجما بأعلى معايير الإتقان والالتزام بالمواعيد.",
    "hero.ctaPrimary": "تواصل عبر واتساب",
    "hero.ctaSecondary": "شاهد أعمالنا الميدانية",
    "pillars.qualityTitle": "جودة عالية",
    "pillars.qualityDesc": "خامات معتمدة وتنفيذ وفق أصول الصنعة الهندسية",
    "pillars.timeTitle": "التزام بالمواعيد",
    "pillars.timeDesc": "جداول زمنية دقيقة وإشراف مستمر حتى التسليم",
    "pillars.priceTitle": "أسعار مناسبة",
    "pillars.priceDesc": "عروض أسعار شفافة وتكلفة مدروسة دون مبالغة",
    "about.eyebrow": "من نحن",
    "about.title": "شريكك الموثوق في البناء والتشطيب المتكامل",
    "about.badgeLabel": "شعارنا",
    "about.badgeQuote": "«دار الروضة ... هنا الأمان»",
    "about.lead":
      "في دار الروضة لتشييد المباني، نقدم لعملائنا حلولاً متكاملة تشمل كافة أعمال البناء والتشطيب والديكور، مع تخصص دقيق في أعمال المساح الخارجي والداخلي، والعازل المائي، والتشطيبات والسيجما، والواجهات الحجرية.",
    "about.body":
      "نعمل بفريق فني وهندسي ذي خبرة وكفاءة عالية يؤمن بأن البناء الناجح يبدأ بأسس متينة وتنفيذ منظم وينتهي بتسليم متقن في موعده. نحرص على استخدام الشبك المقاوم للتشققات والزوايا المجلفنة والمواد المعتمدة في كل تفصيلة.",
    "about.visionTitle": "رؤيتنا",
    "about.visionDesc":
      "أن نكون الخيار الأول والموثوق لكل من يبحث عن الجودة والاستدامة والالتزام في قطاع تشييد المباني والتشطيبات.",
    "about.missionTitle": "رسالتنا",
    "about.missionDesc":
      "تحويل مخططات عملائنا إلى واقع ملموس يتميز بالمتانة والجمال، عبر عمل احترافي منظم وأسعار عادلة وخدمة شفافة.",
    "about.cta": "تحدث مع فريقنا الآن",
    "services.eyebrow": "خدماتنا",
    "services.title": "أعمال البناء والتشطيب والديكور تحت سقف واحد",
    "services.subtitle":
      "نغطي جميع مراحل المشروع بدقة وإشراف مباشر، لضمان نتائج تدوم وتلبي أعلى تطلعاتكم.",
    "divisions.d1Title": "البناء والأساسات وأعمال المساح",
    "divisions.d1Desc":
      "تنفيذ المشاريع السكنية والتجارية من الهيكل الإنشائي والمباني وأعمال المساح والعزل وحتى التسليم المتكامل.",
    "divisions.d2Title": "التشطيبات والديكور الداخلي",
    "divisions.d2Desc":
      "أعمال الجبس والديكور والأصباغ والسيراميك والرخام بتناسق لوني ومعماري يبرز فخامة المكان.",
    "divisions.d3Title": "الواجهات الخارجية والسيجما والحجر",
    "divisions.d3Desc":
      "تشطيبات السيجما وتركيب الحجر الطبيعي والصناعي بأعلى دقة تثبيت لتحسين القيمة الجمالية والعمر الافتراضي للمبنى.",
    "services.listHeading": "قائمة الخدمات التخصصية",
    "services.listNote": "اختر أي خدمة لطلب عرض سعر مخصص لمشروعك",
    "services.requestBtn": "اطلب هذه الخدمة",
    "srv.plaster.short": "أعمال المساح",
    "srv.plaster.title": "أعمال المساح (تخصص رئيسي)",
    "srv.plaster.desc":
      "مساح خارجي وداخلي احترافي للفلل والمباني مع الطرطشة، شبك منع التشققات، الزوايا المجلفنة، وضبط الاستقامة بدقة عالية.",
    "srv.mep.title": "أعمال الكهرباء والصحي",
    "srv.mep.desc":
      "تمديدات كهربائية وصحية متكاملة وفق أعلى معايير الأمان والكفاءة وباستخدام أفضل المواسير والأسلاك المعتمدة.",
    "srv.insulation.title": "أعمال العزل",
    "srv.insulation.desc":
      "عزل مائي وحراري متكامل للأسطح والحمامات والأساسات وفق الأصول الفنية لحماية المبنى من الرطوبة والتسربات.",
    "srv.gypsum.title": "الجبس والديكور",
    "srv.gypsum.desc":
      "تصميم وتنفيذ الأسقف المستعارة والجبس بورد والديكورات المعمارية الراقية مع توزيع مدروس للإضاءة المخفية.",
    "srv.painting.title": "الأصباغ وتشطيبات السيجما",
    "srv.painting.desc":
      "تنفيذ جميع أنواع الأصباغ الداخلية والخارجية وتشطيبات السيجما وتأسيس المعجون باحترافية وملمس متجانس يدوم طويلاً.",
    "srv.ceramic.title": "السيراميك",
    "srv.ceramic.desc":
      "تركيب السيراميك والبورسلان والرخام للأرضيات والجدران بميزانية ليزرية دقيقة وتشطيب فواصل نظيف ومتقن.",
    "srv.stone.title": "تركيب الحجر",
    "srv.stone.desc":
      "تكسية وتثبيت الحجر الطبيعي والصناعي للواجهات والمداخل والأسوار بطرق ميكانيكية وأسمنتية معتمدة تدوم لعقود وتمنح المبنى هيبة معمارية فريدة.",
    "projects.eyebrow": "أعمالنا الميدانية",
    "projects.title": "نماذج حقيقية من مواقع تنفيذ دار الروضة",
    "projects.subtitle":
      "لقطات موثقة من مشاريعنا الفعلية توضح دقة أعمال المساح، استقامة الزوايا، وجودة التجهيز والتنفيذ في الموقع.",
    "projects.filterAll": "الكل",
    "projects.filterFacades": "الواجهات",
    "projects.filterPlaster": "أعمال المساح",
    "projects.filterDetails": "التفاصيل الفنية",
    "proj.p1.tag": "واجهات ومساح خارجي",
    "proj.p1.title": "واجهة فيلا حديثة — مساح كامل",
    "proj.p2.tag": "تنفيذ ميداني",
    "proj.p2.title": "مساح خارجي متكامل لقسيمة سكنية",
    "proj.p3.tag": "جودة التأسيس",
    "proj.p3.title": "شبك منع التشققات وزوايا مجلفنة",
    "proj.p4.tag": "دقة التنفيذ",
    "proj.p4.title": "ضبط الاستقامة والأركان بالخيط",
    "proj.p5.tag": "تجهيز الموقع",
    "proj.p5.title": "سقالات وشبك حماية للواجهات الجانبية",
    "statement.quote": "«لما تيجي تبني حلمك .. لازم تختار اللي يقدر يحوله لحقيقة»",
    "statement.attr": "دار الروضة لتشييد المباني — عنوان الثقة والإتقان",
    "statement.cta": "تواصل واتساب: 66828230",
    "statement.call": "اتصال: 90072078",
    "contact.eyebrow": "تواصل معنا",
    "contact.title": "نسعد بخدمتكم والإجابة على جميع استفساراتكم",
    "contact.subtitle":
      "أرسل تفاصيل مشروعك أو تواصل معنا مباشرة عبر الواتساب أو الهاتف، وسيقوم فريقنا بالرد في أقرب وقت.",
    "contact.addressLabel": "العنوان",
    "contact.addressValue": "مجمع فايزة سنتر — الدور الثاني — مكتب 10",
    "contact.whatsappLabel": "واتساب مباشر",
    "contact.phoneLabel": "رقم الهاتف للاتصال",
    "contact.emailLabel": "البريد الإلكتروني",
    "contact.noteTitle": "استشارة ومعاينة أولية",
    "contact.noteDesc":
      "يمكنكم حجز موعد للمعاينة الميدانية ومناقشة تفاصيل المخططات وأعمال المساح والتكلفة مباشرة مع فريقنا.",
    "form.title": "نموذج طلب استشارة أو عرض سعر",
    "form.nameLabel": "الاسم الكامل *",
    "form.namePlaceholder": "أدخل اسمك الكامل",
    "form.phoneLabel": "رقم الهاتف *",
    "form.phonePlaceholder": "+965 66828230",
    "form.emailLabel": "البريد الإلكتروني",
    "form.emailPlaceholder": "name@example.com",
    "form.serviceLabel": "الخدمة المطلوبة *",
    "form.servicePlaceholder": "اختر الخدمة",
    "form.srvFull": "بناء وتشطيب متكامل",
    "form.messageLabel": "تفاصيل المشروع *",
    "form.messagePlaceholder": "اذكر نبذة عن المشروع، الموقع، أو المساحة التقريبية...",
    "form.submit": "إرسال عبر الواتساب",
    "form.errName": "يرجى إدخال الاسم الكامل.",
    "form.errPhone": "يرجى إدخال رقم هاتف صحيح.",
    "form.errEmail": "يرجى إدخال بريد إلكتروني صحيح.",
    "form.errService": "يرجى اختيار الخدمة المطلوبة.",
    "form.errMessage": "يرجى كتابة نبذة عن المشروع (10 أحرف على الأقل).",
    "form.success": "تم تجهيز طلبك بنجاح! يمكنك إرساله مباشرة عبر الواتساب إلى دار الروضة.",
    "form.waBtn": "فتح محادثة واتساب",
    "footer.desc":
      "نبني حلمك من الأساس — متخصصون في أعمال المساح وكافة أعمال البناء والتشطيب والديكور بأعلى معايير الجودة والإتقان.",
    "footer.quickLinks": "روابط سريعة",
    "footer.servicesCol": "أبرز الخدمات",
    "footer.contactCol": "معلومات التواصل",
    "footer.copyright": "© 2026 دار الروضة لتشييد المباني. جميع الحقوق محفوظة.",
    "wa.label": "واتساب",
    "wa.aria": "تواصل معنا عبر واتساب 66828230",
    "toggle.label": "EN",
    "toggle.aria": "Switch language to English",
    "alt.hero": "دار الروضة لتشييد المباني - واجهة معمارية فاخرة",
    "alt.about": "مقر دار الروضة لتشييد المباني وتصميم المخططات الهندسية",
    "alt.contracting": "أعمال البناء والتشييد",
    "alt.interior": "التشطيبات الداخلية والديكور",
    "alt.realestate": "الواجهات وتركيب الحجر",
  },
  en: {
    "meta.title": "Dar Al Rawdah Building Construction Company | Trust & Excellence",
    "meta.description":
      "Dar Al Rawdah Building Construction Company — specialists in plastering, building, Sigma coatings, waterproofing, and interior finishing in Kuwait. Fayza Center Complex, 2nd Floor, Office 10.",
    "brand.name": "Dar Al Rawdah",
    "brand.sub": "Building Construction",
    "brand.aria": "Dar Al Rawdah Building Construction Company",
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.services": "Services",
    "nav.projects": "Our Work",
    "nav.contact": "Contact",
    "nav.quote": "Request Quote",
    "nav.whatsapp": "WhatsApp Now",
    "hero.eyebrow": "The Address of Trust & Excellence",
    "hero.title": "Building Your Dream from the Ground Up with Precision",
    "hero.subtitle":
      "At Dar Al Rawdah Building Construction Company, we deliver complete construction, finishing, and decor works — specializing in exterior and interior plastering and Sigma finishes with strict schedule discipline.",
    "hero.ctaPrimary": "Chat on WhatsApp",
    "hero.ctaSecondary": "View Field Projects",
    "pillars.qualityTitle": "High Quality",
    "pillars.qualityDesc": "Certified materials executed to strict engineering standards",
    "pillars.timeTitle": "On-Time Delivery",
    "pillars.timeDesc": "Structured schedules and continuous on-site supervision",
    "pillars.priceTitle": "Competitive Pricing",
    "pillars.priceDesc": "Transparent quotations and carefully planned project budgets",
    "about.eyebrow": "About Us",
    "about.title": "Your Trusted Partner in Construction & Turnkey Finishing",
    "about.badgeLabel": "Our Promise",
    "about.badgeQuote": "“Dar Al Rawdah ... Peace of Mind”",
    "about.lead":
      "Dar Al Rawdah Building Construction Company delivers end-to-end construction, finishing, and decor solutions — with deep specialization in exterior and interior plastering, waterproofing, Sigma coatings, and natural stone facades.",
    "about.body":
      "Our experienced field and engineering teams believe lasting buildings begin with solid foundations, organized workmanship, and on-time delivery. We apply anti-crack mesh, galvanized corner beads, and approved materials down to every detail.",
    "about.visionTitle": "Our Vision",
    "about.visionDesc":
      "To be the premier and most reliable choice for clients seeking lasting quality, structural integrity, and commitment in construction.",
    "about.missionTitle": "Our Mission",
    "about.missionDesc":
      "To turn our clients' plans into enduring reality through organized craftsmanship, fair pricing, and transparent communication.",
    "about.cta": "Speak With Our Team Now",
    "services.eyebrow": "Our Services",
    "services.title": "Construction, Finishing & Decor Under One Roof",
    "services.subtitle":
      "We oversee every stage of the project directly to ensure durable outcomes tailored to your expectations.",
    "divisions.d1Title": "Structure, Foundations & Plastering",
    "divisions.d1Desc":
      "Residential and commercial execution from concrete foundations and masonry through plastering and waterproofing.",
    "divisions.d2Title": "Interior Finishing & Decor",
    "divisions.d2Desc":
      "Gypsum ceilings, painting, ceramic, porcelain, and marble works harmonized to elevate interior spaces.",
    "divisions.d3Title": "Exterior Facades, Sigma & Stone",
    "divisions.d3Desc":
      "Sigma textured finishes and precision stone cladding that strengthen architectural value and durability.",
    "services.listHeading": "Specialized Services Directory",
    "services.listNote": "Select any service to request a tailored quotation",
    "services.requestBtn": "Request This Service",
    "srv.plaster.short": "Plastering Works",
    "srv.plaster.title": "Plastering & Rendering (Core Specialty)",
    "srv.plaster.desc":
      "Professional exterior and interior cement plastering for villas and buildings including spatterdash, anti-crack mesh, galvanized corner beads, and plumb-line alignment.",
    "srv.mep.title": "Electrical & Plumbing Works",
    "srv.mep.desc":
      "Complete MEP installations executed to strict safety standards using certified conduits, cabling, and piping systems.",
    "srv.insulation.title": "Waterproofing & Insulation",
    "srv.insulation.desc":
      "Thermal and waterproof protection systems for roofs, wet areas, and foundations guarding against leaks and heat.",
    "srv.gypsum.title": "Gypsum & Interior Decor",
    "srv.gypsum.desc":
      "Suspended ceilings, gypsum board designs, and refined architectural moldings integrated with thoughtful indirect lighting.",
    "srv.painting.title": "Painting & Sigma Finishes",
    "srv.painting.desc":
      "Interior and exterior coatings, Sigma textured facade finishes, and smooth putty preparation for durable, uniform walls.",
    "srv.ceramic.title": "Ceramic & Tiling Works",
    "srv.ceramic.desc":
      "Laser-leveled installation of ceramic, porcelain, and marble floors and walls with clean, durable grout alignment.",
    "srv.stone.title": "Natural Stone Cladding",
    "srv.stone.desc":
      "Mechanical and mortar-based stone cladding for building facades, entrances, and boundary walls crafted for decades of distinction.",
    "projects.eyebrow": "Our Field Projects",
    "projects.title": "Real Photographs From Dar Al Rawdah Job Sites",
    "projects.subtitle":
      "Documented shots from our active sites showcasing exterior plastering precision, galvanized corner work, and organized execution.",
    "projects.filterAll": "All",
    "projects.filterFacades": "Facades",
    "projects.filterPlaster": "Plastering",
    "projects.filterDetails": "Technical Details",
    "proj.p1.tag": "Facades & Plastering",
    "proj.p1.title": "Modern Villa Facade — Full Plastering",
    "proj.p2.tag": "Field Execution",
    "proj.p2.title": "Multi-Story Residential Plastering",
    "proj.p3.tag": "Substrate Quality",
    "proj.p3.title": "Anti-Crack Mesh & Galvanized Beads",
    "proj.p4.tag": "Precision Alignment",
    "proj.p4.title": "Plumb-Line Wall & Edge Alignment",
    "proj.p5.tag": "Site Preparation",
    "proj.p5.title": "Scaffolding & Protective Mesh Setup",
    "statement.quote":
      "“When you build your dream, choose the team that can turn it into reality.”",
    "statement.attr": "Dar Al Rawdah Building Construction Company — Trust & Excellence",
    "statement.cta": "WhatsApp: 66828230",
    "statement.call": "Call: 90072078",
    "contact.eyebrow": "Contact Us",
    "contact.title": "We Welcome Your Inquiries & Project Consultations",
    "contact.subtitle":
      "Send your project details or reach us directly via WhatsApp or phone — our team will respond promptly.",
    "contact.addressLabel": "Office Address",
    "contact.addressValue": "Fayza Center Complex — 2nd Floor — Office 10",
    "contact.whatsappLabel": "Direct WhatsApp",
    "contact.phoneLabel": "Phone Call",
    "contact.emailLabel": "Email Address",
    "contact.noteTitle": "Initial Consultation & Site Visit",
    "contact.noteDesc":
      "Schedule an on-site assessment to review drawings, plastering scope, and cost estimates directly with our team.",
    "form.title": "Consultation & Quotation Request",
    "form.nameLabel": "Full Name *",
    "form.namePlaceholder": "Enter your full name",
    "form.phoneLabel": "Phone Number *",
    "form.phonePlaceholder": "+965 66828230",
    "form.emailLabel": "Email Address",
    "form.emailPlaceholder": "name@example.com",
    "form.serviceLabel": "Required Service *",
    "form.servicePlaceholder": "Select a service",
    "form.srvFull": "Turnkey Construction & Finishing",
    "form.messageLabel": "Project Details *",
    "form.messagePlaceholder": "Briefly describe your project, location, or approximate area...",
    "form.submit": "Send via WhatsApp",
    "form.errName": "Please enter your full name.",
    "form.errPhone": "Please enter a valid phone number.",
    "form.errEmail": "Please enter a valid email address.",
    "form.errService": "Please select the required service.",
    "form.errMessage": "Please provide brief project details (at least 10 characters).",
    "form.success": "Your inquiry is ready! Tap below to send it directly to Dar Al Rawdah on WhatsApp.",
    "form.waBtn": "Open WhatsApp Chat",
    "footer.desc":
      "Building your dream from the foundation — specialists in plastering, construction, finishing, and interior decor.",
    "footer.quickLinks": "Quick Links",
    "footer.servicesCol": "Key Services",
    "footer.contactCol": "Contact Info",
    "footer.copyright": "© 2026 Dar Al Rawdah Building Construction Company. All rights reserved.",
    "wa.label": "WhatsApp",
    "wa.aria": "Chat with us on WhatsApp 66828230",
    "toggle.label": "عربي",
    "toggle.aria": "التبديل إلى اللغة العربية",
    "alt.hero": "Dar Al Rawdah Building Construction - refined architectural facade",
    "alt.about": "Dar Al Rawdah architectural studio and project blueprints",
    "alt.contracting": "Building construction and contracting works",
    "alt.interior": "Interior finishing and decor works",
    "alt.realestate": "Exterior facades and stone cladding development",
  },
};

let currentLang = "ar";
let lastWaUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
let activeLightboxIdx = 0;

try {
  const saved = localStorage.getItem("dar_alrawdah_lang");
  if (saved === "ar" || saved === "en") currentLang = saved;
} catch {
  // ignore storage errors
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = TRANSLATIONS[lang];
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = dict["meta.title"];

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict["meta.description"]);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  const feedback = document.getElementById("formFeedback");
  if (feedback && !feedback.hidden && feedback.classList.contains("success")) {
    renderSuccessFeedback(feedback, lastWaUrl);
  }

  const lightbox = document.getElementById("lightbox");
  if (lightbox && lightbox.classList.contains("open")) {
    renderLightboxContent(activeLightboxIdx);
  }

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.querySelector(".lang-code").textContent = dict["toggle.label"];
    langToggle.setAttribute("aria-label", dict["toggle.aria"]);
  }

  clearValidationErrors();

  try {
    localStorage.setItem("dar_alrawdah_lang", lang);
  } catch {
    // ignore storage errors
  }
}

function clearValidationErrors() {
  document.querySelectorAll(".field-group").forEach((g) => g.classList.remove("invalid"));
  document.querySelectorAll(".field-error").forEach((e) => (e.textContent = ""));
}

function renderSuccessFeedback(container, waUrl) {
  const dict = TRANSLATIONS[currentLang];
  container.innerHTML = "";
  const msg = document.createElement("span");
  msg.textContent = dict["form.success"];
  const link = document.createElement("a");
  link.href = waUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "feedback-wa-link";
  link.textContent = dict["form.waBtn"];
  container.appendChild(msg);
  container.appendChild(link);
}

function renderLightboxContent(idx) {
  const item = PROJECTS_DATA[idx];
  if (!item) return;
  const meta = item[currentLang];
  const img = document.getElementById("lightboxImg");
  const tag = document.getElementById("lightboxTag");
  const title = document.getElementById("lightboxTitle");
  const desc = document.getElementById("lightboxDesc");
  if (img) {
    img.src = item.src;
    img.alt = meta.title;
  }
  if (tag) tag.textContent = meta.tag;
  if (title) title.textContent = meta.title;
  if (desc) desc.textContent = meta.desc;
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);

  // Language switcher
  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });
  }

  // Sticky header shadow + active nav highlight
  const header = document.getElementById("siteHeader");
  const updateActiveNav = () => {
    const sections = document.querySelectorAll("main section[id]");
    const scrollPos = window.scrollY + 140;
    let currentId = "home";
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };
  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    updateActiveNav();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const closeDrawer = () => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.remove("open");
    mobileDrawer.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  };
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  // Service shortcut buttons -> scroll to contact and pre-select
  const serviceSelect = document.getElementById("serviceSelect");
  document.querySelectorAll(".service-cta[data-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const srv = btn.getAttribute("data-service");
      if (serviceSelect && srv) serviceSelect.value = srv;
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("fullName")?.focus({ preventScroll: true }), 550);
    });
  });

  // Field Projects Filter
  const projectsGrid = document.getElementById("projectsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const projectCards = document.querySelectorAll(".project-card[data-category]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (projectsGrid) projectsGrid.classList.toggle("filtered", filter !== "all");
      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(/\s+/);
        const match = filter === "all" || cats.includes(filter);
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const openLightbox = (idx) => {
    if (!lightbox) return;
    activeLightboxIdx = idx;
    renderLightboxContent(idx);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  const stepLightbox = (delta) => {
    activeLightboxIdx = (activeLightboxIdx + delta + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    renderLightboxContent(activeLightboxIdx);
  };

  projectCards.forEach((card) => {
    const idx = Number(card.getAttribute("data-index"));
    card.addEventListener("click", () => openLightbox(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => stepLightbox(1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Scroll reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Contact form validation & WhatsApp pre-filled link
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  if (form && feedback) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearValidationErrors();
      feedback.hidden = true;
      feedback.className = "form-feedback";

      const dict = TRANSLATIONS[currentLang];
      const nameEl = document.getElementById("fullName");
      const phoneEl = document.getElementById("phone");
      const emailEl = document.getElementById("email");
      const serviceEl = document.getElementById("serviceSelect");
      const msgEl = document.getElementById("message");

      let valid = true;
      const setErr = (input, errId, key) => {
        input.closest(".field-group")?.classList.add("invalid");
        const err = document.getElementById(errId);
        if (err) err.textContent = dict[key];
        valid = false;
      };

      if (!nameEl.value.trim() || nameEl.value.trim().length < 2) setErr(nameEl, "errName", "form.errName");
      const phoneClean = phoneEl.value.replace(/[\s\-()]/g, "");
      if (!/^\+?\d{7,15}$/.test(phoneClean)) setErr(phoneEl, "errPhone", "form.errPhone");
      if (emailEl.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
        setErr(emailEl, "errEmail", "form.errEmail");
      }
      if (!serviceEl.value) setErr(serviceEl, "errService", "form.errService");
      if (!msgEl.value.trim() || msgEl.value.trim().length < 10) setErr(msgEl, "errMessage", "form.errMessage");
      if (!valid) return;

      const selectedServiceLabel = serviceEl.options[serviceEl.selectedIndex]?.textContent || serviceEl.value;
      const waText =
        currentLang === "ar"
          ? `مرحباً دار الروضة لتشييد المباني،\nالاسم: ${nameEl.value.trim()}\nالهاتف: ${phoneEl.value.trim()}\n${emailEl.value.trim() ? `البريد: ${emailEl.value.trim()}\n` : ""}الخدمة: ${selectedServiceLabel}\nتفاصيل المشروع: ${msgEl.value.trim()}`
          : `Hello Dar Al Rawdah Building Construction,\nName: ${nameEl.value.trim()}\nPhone: ${phoneEl.value.trim()}\n${emailEl.value.trim() ? `Email: ${emailEl.value.trim()}\n` : ""}Service: ${selectedServiceLabel}\nDetails: ${msgEl.value.trim()}`;

      lastWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
      renderSuccessFeedback(feedback, lastWaUrl);
      feedback.classList.add("success");
      feedback.hidden = false;
      form.reset();
    });
  }
});
