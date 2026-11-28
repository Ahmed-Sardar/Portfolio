// Every fact below comes from Ahmed Sardar's supplied resume. Nothing invented.
// Projects link out only if real URLs are configured in src/config/site.js.

export const about = {
  intro:
    "I'm Ahmed Sardar, a MERN stack developer based in Hyderabad, India. Since August 2025 I've been a Full Stack Developer Intern at Datavalley.ai, building full-stack applications end to end — from MongoDB data models and Express REST APIs to responsive React interfaces.",
  detail:
    "I enjoy turning complex business workflows — CRMs, e-commerce storefronts, ERP records — into interfaces that feel effortless: clean REST APIs, predictable state, and carefully designed React components. I also hold a Bachelor of Technology from All Saints College of Technology (2021–2025, CGPA 7.61).",
  highlights: [
    { label: "Role", value: "Full Stack Developer Intern" },
    { label: "Company", value: "Datavalley.ai" },
    { label: "Focus", value: "MERN Stack Applications" },
    { label: "Location", value: "Hyderabad, India" },
  ],
};

export const skillGroups = [
  {
    title: "Frontend",
    accent: "sky",
    skills: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Redux"],
  },
  {
    title: "Backend",
    accent: "mint",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "NestJS"],
  },
  {
    title: "Databases",
    accent: "lav",
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    title: "Tools",
    accent: "peach",
    skills: ["Git", "GitHub", "Postman", "Render", "Vercel"],
  },
   {
    title: "Languages",
    accent: "mint",
    skills: ["TypeScript", "Java", "Python"],
  },
];

export const experience = {
  role: "Full Stack Developer ",
  company: "Datavalley.ai",
  period: "August 2025 – Present",
  location: "Hyderabad, India",
  points: [
    "Build full-stack MERN applications end to end — React frontends, Express REST APIs and MongoDB data models.",
    "Develop and maintain core features such as authentication, CRUD workflows and responsive interfaces.",
    "Integrate REST APIs across the stack and keep components reusable and maintainable.",
    "Collaborate in a professional development team, following Git-based workflows.",
  ],
};

export const education = {
  degree: "Bachelor of Technology",
  school: "All Saints College of Technology",
  period: "2021 – 2025",
  cgpa: "7.61",
};

export const projects = [
  {
    id: "crm",
    name: "CRM System",
    stack: "MERN Stack",
    tagline: "Manage leads, contacts, follow-ups and sales pipelines.",
    description:
      "A customer relationship management system for managing leads, contacts, follow-ups and sales pipelines.",
    features: [
      "JWT authentication",
      "Role-based access",
      "Lead assignment",
      "Lead status tracking",
      "CRUD for leads, activities and users",
      "Search, filtering and pagination",
      "Responsive React interface",
      "Axios-based REST API integration",
      "MongoDB data models",
    ],
    theme: { primary: "#4682D9", soft: "#BDE0FE", deep: "#172554" },
    mockup: "crm",
  },
  {
    id: "ecommerce",
    name: "E-Commerce Website",
    stack: "MERN Stack",
    tagline: "A storefront with cart, wishlist and payments.",
    description:
      "A full e-commerce platform with product management, a shopping experience and secure payment flow.",
    features: [
      "JWT-based authentication",
      "Product CRUD",
      "Shopping cart",
      "Wishlist",
      "Search, filtering and sorting",
      "Stripe / Razorpay payment gateway integration",
      "REST APIs",
      "MongoDB data models",
    ],
    theme: { primary: "#E98BAB", soft: "#FFD9E5", deep: "#3B285F" },
    mockup: "ecommerce",
  },
  {
    id: "erp",
    name: "ERP System",
    stack: "MERN Stack",
    tagline: "Centralized records and day-to-day business workflows.",
    description:
      "A business application that centralizes records, operational workflows and day-to-day processes in a single interface.",
    features: [
      "CRUD operations",
      "REST APIs",
      "MongoDB data models",
      "Responsive React interface",
      "Form validation",
      "Reusable components",
    ],
    theme: { primary: "#123C3A", soft: "#B8F3E4", deep: "#0F2B29" },
    mockup: "erp",
  },
];
