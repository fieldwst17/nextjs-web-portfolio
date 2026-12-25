// English copy for the home page. Same names and shapes as content.js.
export const NAV = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
];

export const HIGHLIGHTS = [
  ["Main tools", "TypeScript, Next.js, NestJS, PostgreSQL"],
  ["Strength", "Problem analysis and system design"],
  ["Work", "3 systems: fleet repair, dormitory and shipping"],
];

export const STACK = [
  ["TypeScript", "Language"],
  ["React / Next.js", "Framework"],
  ["Node.js", "Runtime"],
  ["PostgreSQL", "Database"],
  ["Docker", "Containers"],
  ["Vercel", "Hosting"],
];

export const PROCESS = [
  [
    "01",
    "Listen to the problem",
    "Talk to users",
    "Ask how the work is done today, where it gets stuck and what takes the most time.",
  ],
  [
    "02",
    "Find the real cause",
    "Analyze",
    "Follow each step to see where the problem starts, then pick what matters most to fix first.",
  ],
  [
    "03",
    "Design and build",
    "Make the website",
    "Shape the data and screens around the real work, and get the main part usable first.",
  ],
  [
    "04",
    "Try it and improve",
    "Test",
    "Do the real task on the site from start to finish, see what still gets in the way, and fix it.",
  ],
];

export const EXPERIENCE = [
  {
    period: "Mar 2024 to present",
    role: "Back-end Web Developer",
    company: "Xsense Information Service Co., Ltd.",
    text: "Analyze client requirements, then design and develop APIs for tracking and reporting systems.",
    work: [
      [
        "Smart Service",
        "Took over a field service management system from an outsourced team and extended its API and admin web app, including expense approval, calibration records and check-in alerts.",
      ],
      [
        "GPS vehicle tracking",
        "Developed a system for monitoring and tracking vehicles in real time.",
      ],
      [
        "GPS vessel tracking app",
        "Developed APIs for a mobile application in collaboration with a government agency.",
      ],
      [
        "Data for reports",
        "Used Redis for caching and ClickHouse to manage and process data.",
      ],
      [
        "APIs and teamwork",
        "Built RESTful APIs with NestJS, Prisma and PostgreSQL, documented them in Swagger, and integrated and tested them with front-end developers.",
      ],
    ],
  },
];

export const FACTS = [
  "Based in Nonthaburi",
  "Back-end focused, full-stack capable",
  "Thai / English",
];
