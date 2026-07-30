export interface Project {
  id: string;
  name: string;
  url: string;
  description: string;
  tech: string[];
  category:
    | "E-Commerce"
    | "Portals & Dashboards"
    | "Healthcare & Services"
    | "Business Systems";
  highlights: string[];
  portalTypes?: string[];
  architecture?: string;
  isFeatured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Full-time" | "Internship";
  description: string;
  achievements: string[];
  techStack: string[];
  current?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number; icon: string; popular?: boolean }[];
}

export const PERSONAL_INFO = {
  name: "V Chandru",
  title: "Full Stack Developer",
  subtitle: "Java · Spring Boot · React.js",
  hook: "Full Stack Developer building production systems — from multi-vendor e-commerce platforms to GPS-tracked booking apps — end-to-end, database to UI.",
  location: "Tambaram, Chennai, Tamil Nadu",
  email: "vchandrukadambur71@gmail.com",
  phone: "+91 7639175310",
  github: "https://github.com/chandru143-rv",
  linkedin: "https://www.linkedin.com/in/v-chandru-5b7460215/",
  education: {
    degree: "B.E. Computer Science and Engineering",
    college: "St. Anne's College of Engineering and Technology",
    location: "Cuddalore, Tamil Nadu",
    period: "2020 – 2024",
  },
  currentWork: {
    role: "Java Full Stack Developer",
    company: "Hyperspace Soft",
    location: "Chennai",
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", level: 92, icon: "Atom", popular: true },
      { name: "JavaScript (ES6+)", level: 90, icon: "Code2", popular: true },
      { name: "Tailwind CSS", level: 95, icon: "Palette", popular: true },
      { name: "HTML5 / CSS3", level: 95, icon: "Layout" },
      { name: "Bootstrap", level: 85, icon: "Box" },
    ],
  },
  {
    title: "Backend Engineering",
    skills: [
      { name: "Java", level: 90, icon: "Coffee", popular: true },
      { name: "Spring Boot", level: 92, icon: "Server", popular: true },
      { name: "Node.js", level: 82, icon: "Cpu" },
      {
        name: "REST APIs Architecture",
        level: 95,
        icon: "Network",
        popular: true,
      },
      { name: "Spring Data JPA / Hibernate", level: 88, icon: "DatabaseZap" },
      {
        name: "JWT Authentication",
        level: 90,
        icon: "ShieldCheck",
        popular: true,
      },
    ],
  },
  {
    title: "Database & Security",
    skills: [
      { name: "MySQL Database", level: 88, icon: "Database", popular: true },
      { name: "Google OAuth 2.0", level: 85, icon: "Key" },
      { name: "OTP Verification & SMS", level: 88, icon: "Smartphone" },
      { name: "Role-Based Access Control", level: 92, icon: "Lock" },
    ],
  },
  {
    title: "Developer Tools & Workflows",
    skills: [
      { name: "Git & GitHub", level: 90, icon: "GitBranch", popular: true },
      { name: "Postman API Testing", level: 92, icon: "Send" },
      { name: "Maven Build Tool", level: 85, icon: "Wrench" },
      { name: "VS Code", level: 95, icon: "Code" },
      { name: "IntelliJ IDEA", level: 90, icon: "Terminal" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "hyperspace-fullstack",
    role: "Java Full Stack Developer",
    company: "Hyperspace Soft",
    location: "Chennai, Tamil Nadu",
    period: "Sep 2025 – Present",
    type: "Full-time",
    current: true,
    description:
      "Building and maintaining enterprise production web applications end-to-end using Spring Boot REST microservices, React single-page apps, Tailwind CSS, and secure JWT token authentication.",
    achievements: [
      "Architected a 3-portal Multi-Vendor E-Commerce Platform (Admin, Vendor, Buyer) with cart management, secure checkout, and commission-based automated payout splitting.",
      "Developed a high-concurrency News Portal with Google OAuth authentication, personalized dynamic feeds, and Cloud Image storage integration.",
      "Engineered optimized JPA/Hibernate queries and indexed MySQL databases to ensure sub-100ms response times for core API endpoints.",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "React.js",
      "Tailwind CSS",
      "MySQL",
      "JWT",
      "REST APIs",
      "Google OAuth",
    ],
  },
  {
    id: "hyperspace-intern",
    role: "Java Full Stack Developer Intern",
    company: "Hyperspace Soft",
    location: "Chennai, Tamil Nadu",
    period: "Jun 2025 – Aug 2025",
    type: "Internship",
    description:
      "Engineered a complete 3-portal Medical Test Booking ecosystem from scratch with live GPS tracking and secure OTP mobile verification.",
    achievements: [
      "Built 3 dedicated application portals: Admin Management, Driver/Collector Logistics, and Patient Booking Portal.",
      "Integrated real-time GPS location tracking for field medical specimen collectors to optimize route assignment and arrival times.",
      "Implemented transactional OTP verification and MySQL relational data modeling for medical records privacy.",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "GPS Tracking",
      "OTP Auth",
      "REST APIs",
    ],
  },
  {
    id: "itech-intern",
    role: "Frontend Developer Intern",
    company: "I Technologies",
    location: "Chennai, Tamil Nadu",
    period: "Aug 2024 – Jun 2025",
    type: "Internship",
    description:
      "Designed and built high-performance responsive web user interfaces for media and creative industry clients.",
    achievements: [
      "Built a fully responsive, modern visual website for a prominent VFX Studio utilizing HTML5, CSS3, JavaScript ES6+, and Bootstrap.",
      "Optimized asset loading speeds and core web vitals resulting in 40% faster initial page load times on mobile devices.",
      "Collaborated closely with UI/UX designers to translate Figma wireframes into pixel-perfect interactive code.",
    ],
    techStack: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Bootstrap",
      "Responsive Web Design",
      "Git",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "service-vendor",
    name: "Service Vendor — Multi-Vendor E-Commerce Platform",
    url: "https://shashtik.shop/dashboard",
    description:
      "3-portal marketplace (Admin, Vendor, Buyer) with product listing, cart, checkout, and automated commission-based payout splitting.",
    category: "E-Commerce",
    tech: ["Java", "Spring Boot", "React", "Tailwind CSS", "JWT", "MySQL"],
    portalTypes: ["Admin Portal", "Vendor Dashboard", "Buyer Storefront"],
    isFeatured: true,
    highlights: [
      "Multi-tenant architecture with separate secure portals for Platform Admins, Merchants/Vendors, and End-Buyers.",
      "Dynamic inventory management, order processing, and automated commission fee breakdown on sales.",
      "JWT token authentication with granular role-based authorization rules across all Spring Boot REST endpoints.",
    ],
    architecture:
      "Spring Boot REST API backend + React + Tailwind CSS client, MySQL relational database with transactional balance splits.",
  },
  {
    id: "shashtik-hospital",
    name: "Shashtik Multispeciality Hospital",
    url: "https://www.shashtikmultispecialityhospital.com/",
    description:
      "Healthcare portal featuring online appointment scheduling, doctor directory, multi-department showcases, and patient inquiry workflows.",
    category: "Healthcare & Services",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    portalTypes: ["Patient Portal", "Hospital Admin"],
    isFeatured: true,
    highlights: [
      "Interactive online doctor booking system with real-time schedule slot checking.",
      "Comprehensive department catalog, emergency service dispatch numbers, and patient feedback collection.",
      "Fast, mobile-optimized responsive layout designed for instant accessibility during emergency queries.",
    ],
    architecture:
      "Spring Boot backend handling booking queues and patient inquiries + React frontend hosted on Cloud production.",
  },
  {
    id: "easybooking-hotels",
    name: "EasyBooking — Hotel Booking Platform",
    url: "https://easybooking.co.in/hotels",
    description:
      "Comprehensive hotel reservation system with real-time room availability, multi-filter search, stay management, and instant booking confirmation.",
    category: "Healthcare & Services",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    portalTypes: ["Guest Booking Engine", "Property Showcase"],
    isFeatured: true,
    highlights: [
      "Advanced hotel search engine supporting location filtering, price ranges, and amenity tags.",
      "Instant reservation confirmation with automated booking reference generation and MySQL transaction locking.",
      "Clean interactive photo galleries and room tier comparisons.",
    ],
    architecture:
      "Modular Spring Boot backend services with indexed MySQL queries for instant room availability validation.",
  },
  {
    id: "hyperspace-payroll",
    name: "Hyperspace Payroll System",
    url: "https://hyperspacepayroll.com/Home",
    description:
      "Enterprise payroll management system handling automated salary processing, payslip generation, tax computations, and employee attendance logs.",
    category: "Business Systems",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    portalTypes: ["HR Admin Panel", "Employee Portal"],
    highlights: [
      "Automated payroll calculation routines factoring in daily attendance, deductions, and statutory allowances.",
      "Dynamic PDF payslip generation and confidential employee salary history archive.",
      "Role-based access allowing employees to review pay stubs while HR managers manage payroll cycles.",
    ],
    architecture:
      "Spring Boot server processing high-reliability financial calculations backed by ACID-compliant MySQL storage.",
  },
  {
    id: "hyperspace-gst",
    name: "Hyperspace GST Dashboard",
    url: "https://hyperspacegst.shop/dashboard",
    description:
      "GST billing and compliance dashboard empowering businesses with automated tax calculation, invoice creation, and financial report analytics.",
    category: "Business Systems",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    portalTypes: ["Merchant Dashboard"],
    highlights: [
      "Automated GST tax bracket calculation (CGST, SGST, IGST) based on state jurisdiction rules.",
      "Instant PDF GST-compliant invoice generation with customized business branding and QR codes.",
      "Visual financial dashboards tracking monthly tax liabilities, revenue trends, and filing schedules.",
    ],
    architecture:
      "React analytical UI powered by Spring Boot REST API for precise financial computations.",
  },
  {
    id: "easybooking-admin",
    name: "EasyBooking — Admin Dashboard",
    url: "https://admin.easybooking.co.in/DashBoard",
    description:
      "Centralized administration dashboard for property management, occupancy metrics, booking overrides, revenue analytics, and role-based access.",
    category: "Portals & Dashboards",
    tech: ["Java", "Spring Boot", "React", "JWT"],
    portalTypes: ["Super Admin Management"],
    highlights: [
      "Real-time revenue monitoring and hotel occupancy percentage graphs.",
      "Comprehensive property onboarding tool with photo upload management and price adjustment toggles.",
      "JWT role security restricting administrative operations to authorized platform managers.",
    ],
    architecture:
      "JWT-secured Spring Boot REST API backend + React admin dashboard built with responsive grid widgets.",
  },
  {
    id: "supernova-instruments",
    name: "Supernova Instruments",
    url: "https://supernovainstruments.in/",
    description:
      "Scientific instrument manufacturer portal presenting detailed product catalogs, technical specifications, quote requests, and corporate showcase.",
    category: "Healthcare & Services",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    portalTypes: ["Corporate Portal", "Product Showcase"],
    highlights: [
      "Structured scientific catalog with searchable technical parameter sheets and downloadable datasheets.",
      "Interactive request-a-quote workflow delivering qualified B2B leads straight to sales teams.",
      "Modern, highly polished corporate UI presenting laboratory equipment with sleek typography.",
    ],
    architecture:
      "React single page application backed by Spring Boot product database APIs.",
  },
  {
    id: "hyperspace-tms",
    name: "Hyperspace TMS (Transport Management)",
    url: "https://hyperspacetms.com/",
    description:
      "End-to-end logistics & fleet management system with trip scheduling, vehicle health tracking, driver assignments, and shipment route management.",
    category: "Business Systems",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    portalTypes: ["Fleet Operator Dashboard", "Driver App"],
    highlights: [
      "Fleet lifecycle tracking including maintenance schedules, fuel logs, and driver shift assignments.",
      "Route dispatch management with live trip status updates and customer delivery verification.",
      "Analytical reports highlighting fuel cost efficiency and vehicle uptime.",
    ],
    architecture:
      "Spring Boot enterprise web application integrated with relational database tracking fleet events.",
  },
  {
    id: "hyberbills",
    name: "HyberBills — Billing System",
    url: "https://hyberbills.com/",
    description:
      "Modern point-of-sale and invoicing engine supporting barcode scanning, itemized bill generation, customer receipts, and daily sales summaries.",
    category: "Business Systems",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    portalTypes: ["POS Billing Terminal"],
    highlights: [
      "Ultra-fast POS checkout screen optimized for quick item lookup and instant bill printing.",
      "Barcode scanner compatibility and inventory deduction upon invoice creation.",
      "Daily sales audit reports and customer purchase history tracking.",
    ],
    architecture:
      "Spring Boot backend microservice + low-latency React terminal interface.",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "9+ Production Deployments",
    description:
      "Architected and deployed 9 live web applications currently serving real users and business operations.",
    icon: "Rocket",
  },
  {
    title: "End-to-End Ownership",
    description:
      "Proficient across the full stack: MySQL schemas, Spring Boot microservices, REST APIs, and React interfaces.",
    icon: "Layers",
  },
  {
    title: "Advanced Authentication",
    description:
      "Implemented JWT token security, Google OAuth 2.0, OTP SMS verification, and multi-tenant role control.",
    icon: "ShieldCheck",
  },
  {
    title: "Real-Time Telematics",
    description:
      "Engineered live GPS tracking and location-based dispatch systems for medical logistics.",
    icon: "MapPin",
  },
];
