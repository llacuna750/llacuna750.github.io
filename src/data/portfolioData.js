export const certificatesData = [
  {
    id: "sololearn-html",
    title: "Introduction to HTML",
    provider: "SoloLearn",
    credentialId: "CC-LXZ3PTWZ",
    category: "Web",
    symbol: "<>",
    date: "Feb 22, 2025",
    accentColor: "blue",
    skills: [
      "Semantic HTML",
      "DOM Structure",
      "Forms & Inputs",
      "Accessibility Basics",
    ],
    url: "https://www.sololearn.com/en/certificates/CC-LXZ3PTWZ",
    description:
      "Foundations of web document structure, semantic tags, forms, tables, and browser rendering principles.",
  },
  {
    id: "sololearn-css",
    title: "Introduction to CSS",
    provider: "SoloLearn",
    credentialId: "CC-Y4RUSTTH",
    category: "Web",
    symbol: "#",
    date: "April 20, 2025",
    accentColor: "indigo",
    skills: ["Box Model", "Flexbox", "CSS Grid", "Responsive Layouts"],
    url: "https://www.sololearn.com/certificates/CC-Y4RUSTTH",
    description:
      "Styling interfaces, box model architecture, cascade specificity, flexbox alignments, and media queries.",
  },
  {
    id: "sololearn-java-intro",
    title: "Introduction to Java",
    provider: "SoloLearn",
    credentialId: "CC-WH6NXDX5",
    category: "Programming",
    symbol: "Java",
    date: "September 27, 2024",
    accentColor: "cyan",
    skills: ["Syntax & Types", "Control Flow", "Methods", "Basic OOP"],
    url: "https://www.sololearn.com/en/certificates/CC-WH6NXDX5",
    description:
      "Object-oriented programming fundamentals in Java, covering static typing, data structures, and algorithmic logic.",
  },
  {
    id: "sololearn-js-intro",
    title: "Introduction to JavaScript",
    provider: "SoloLearn",
    credentialId: "CC-ZP0LA5TU",
    category: "Programming",
    symbol: "JS",
    date: "May 15, 2025",
    accentColor: "amber",
    skills: [
      "Variables & Scopes",
      "Functions & Closures",
      "DOM Manipulation",
      "Event Handling",
    ],
    url: "https://www.sololearn.com/en/certificates/CC-ZP0LA5TU",
    description:
      "Core ECMAScript capabilities, functional programming patterns, event-driven web behavior, and asynchronous execution.",
  },
  {
    id: "sololearn-js-inter",
    title: "JavaScript Intermediate",
    provider: "SoloLearn",
    credentialId: "CC-F6HWAJFZ",
    category: "Programming",
    symbol: "JS++",
    date: "May 31, 2025",
    accentColor: "emerald",
    skills: [
      "ES6+ Modules",
      "Promises & Async/Await",
      "Error Handling",
      "Prototypes",
    ],
    url: "https://www.sololearn.com/certificates/CC-F6HWAJFZ",
    description:
      "Advanced JavaScript paradigms including asynchronous promise chains, object modeling, and modern browser APIs.",
  },
  {
    id: "sololearn-java-inter",
    title: "Java Intermediate",
    provider: "SoloLearn",
    credentialId: "CC-WJD14OUO",
    category: "Programming",
    symbol: "Java",
    date: "June 20, 2025",
    accentColor: "blue",
    skills: [
      "Inheritance & Polymorphism",
      "Exceptions",
      "Collections Framework",
      "Generics",
    ],
    url: "https://www.sololearn.com/certificates/CC-WJD14OUO",
    description:
      "Intermediate enterprise Java architecture, object inheritance trees, encapsulation, and the Collections API.",
  },
  {
    id: "coddy-js-fundamentals",
    title: "JavaScript Fundamentals",
    provider: "Coddy",
    credentialId: "CtLK6K-Bi8cmJ",
    category: "Programming",
    symbol: "JS",
    date: "February 25, 2026",
    accentColor: "indigo",
    skills: [
      "Problem Solving",
      "Data Structures",
      "String Manipulation",
      "Array Methods",
    ],
    url: "https://coddy.tech/certifications/CtLK6K-javascript-Bi8cmJ",
    description:
      "Hands-on coding challenges validating algorithmic thinking, data filtering, and practical problem solving.",
  },
  {
    id: "coddy-js-logic",
    title: "JavaScript Logic & Flow",
    provider: "Coddy",
    credentialId: "CtLK6K-pIPeoH",
    category: "Programming",
    symbol: "{ }",
    date: "February 19, 2026",
    accentColor: "rose",
    skills: [
      "Boolean Logic",
      "Recursion & Loops",
      "Conditionals",
      "Edge Case Analysis",
    ],
    url: "https://coddy.tech/certifications/CtLK6K-javascript-pIPeoH",
    description:
      "Deep dive into computational control flow, boundary conditions, truthy/falsy evaluation, and iterative algorithms.",
  },
];

export const projectsData = [
  {
    id: 'assignment-notifier',
    title: 'AssignmentNotifier',
    summary:
      'Track assignments and study sessions with live timers and Messenger deadline alerts.',
    tags: [
      'Node.js',
      'Express.js',
      'MySQL',
      'Meta Graph API',
      'Railway',
    ],
    path: 'https://assignmentnotifier.up.railway.app/',
    previewImage: '/assignmentnotifier-preview.png',
    previewSrcSet:
      '/assignmentnotifier-preview-640.png 640w, /assignmentnotifier-preview-800.png 800w, /assignmentnotifier-preview.png 1200w',
    previewSizes: '(max-width: 720px) calc(100vw - 32px), 680px',
    previewAlt: 'AssignmentNotifier sign-in page with email and password fields',
  },
]

export const skillsCategories = [
  {
    id: 'all',
    label: 'All Skills'
  },
  {
    id: 'networking',
    label: 'Networking & Systems'
  },
  {
    id: 'programming',
    label: 'Programming'
  },
  {
    id: 'web',
    label: 'Web & Tools'
  }
]

export const skillsData = [
  { name: 'TCP/IP & OSI Model', category: 'networking', level: 'Core Foundation' },
  { name: 'IPv4 Subnetting & CIDR', category: 'networking', level: 'Practical Lab' },
  { name: 'Network Topology Design', category: 'networking', level: 'Academic' },
  { name: 'Packet Flow Analysis', category: 'networking', level: 'Foundation' },
  { name: 'Java OOP', category: 'programming', level: 'Intermediate' },
  { name: 'JavaScript (ES6+)', category: 'programming', level: 'Intermediate' },
  { name: 'Algorithms & Control Flow', category: 'programming', level: 'Core Foundation' },
  { name: 'React SPA', category: 'web', level: 'Hands-on' },
  { name: 'HTML5 Semantic Layouts', category: 'web', level: 'Proficient' },
  { name: 'Modern CSS & Flex/Grid', category: 'web', level: 'Proficient' },
  { name: 'Git & GitHub Version Control', category: 'web', level: 'Practical' },
  { name: 'Linux Terminal & CLI', category: 'networking', level: 'Essential' }
]
