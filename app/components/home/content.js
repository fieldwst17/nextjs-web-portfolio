// Thai copy for the home page; English is in content.en.js. Name, email, bio and photo come from the profile in
// context/PortfolioContext.js, and the project cards from data/projects.js.
export const GITHUB = "https://github.com/fieldwst17";

// The file lives in public/. Replace it there to update the download.
export const RESUME = "/Wongsathorn-resume.pdf";

export const NAV = [
  { href: "#work", label: "ผลงาน" },
  { href: "#experience", label: "ประสบการณ์" },
  { href: "#skills", label: "ทักษะ" },
  { href: "#process", label: "วิธีทำงาน" },
  { href: "#about", label: "เกี่ยวกับ" },
];

// The three hero notes: what to know at a glance. [label, text]
export const HIGHLIGHTS = [
  ["เครื่องมือหลัก", "TypeScript, Next.js, NestJS, PostgreSQL"],
  ["จุดเด่น", "วิเคราะห์ปัญหาและออกแบบระบบ"],
  ["ผลงาน", "4 ระบบ ตั้งแต่งานซ่อมบำรุงถึงขนส่ง"],
];

export const STACK = [
  ["TypeScript", "ภาษา"],
  ["React / Next.js", "เฟรมเวิร์ก"],
  ["Node.js", "รันไทม์"],
  ["PostgreSQL", "ฐานข้อมูล"],
  ["Docker", "คอนเทนเนอร์"],
  ["Vercel", "โฮสติ้ง"],
];

export const PROCESS = [
  [
    "01",
    "ฟังปัญหาให้เข้าใจ",
    "คุยกับคนใช้",
    "ถามว่าตอนนี้ทำงานกันอย่างไร ติดตรงไหน และเสียเวลากับอะไรมากที่สุด",
  ],
  [
    "02",
    "หาต้นเหตุที่แท้จริง",
    "วิเคราะห์",
    "ไล่ดูทีละขั้นว่าปัญหาเริ่มจากจุดไหน แล้วเลือกแก้เรื่องที่สำคัญก่อน",
  ],
  [
    "03",
    "ออกแบบและลงมือทำ",
    "สร้างเว็บ",
    "วางข้อมูลและหน้าจอให้ตรงกับงานจริง แล้วทำส่วนหลักให้ใช้ได้ก่อน",
  ],
  [
    "04",
    "ลองใช้แล้วปรับ",
    "ทดสอบ",
    "ลองทำงานจริงบนเว็บตั้งแต่ต้นจนจบ ดูว่าตรงไหนยังติด แล้วแก้ให้ดีขึ้น",
  ],
];

// From the resume. Keep the two in step.
export const EXPERIENCE = [
  {
    period: "มี.ค. 2024 ถึงปัจจุบัน",
    role: "Back-end Web Developer",
    company: "Xsense Information Service Co., Ltd.",
    text: "วิเคราะห์ความต้องการของลูกค้า แล้วออกแบบและพัฒนา API ให้ระบบติดตามตำแหน่งและรายงาน",
    work: [
      [
        "ระบบ Smart Service",
        "รับช่วงต่อจากทีม outsource พัฒนา API และเว็บแอดมินสำหรับงานบริการภาคสนาม เช่น อนุมัติค่าใช้จ่าย งานสอบเทียบ และแจ้งเตือนเช็กอิน",
      ],
      ["ระบบติดตามรถด้วย GPS", "พัฒนาระบบดูตำแหน่งและติดตามรถแบบเรียลไทม์"],
      [
        "แอปติดตามเรือด้วย GPS",
        "พัฒนา API ให้แอปมือถือ โดยทำงานร่วมกับหน่วยงานภาครัฐ",
      ],
      [
        "ข้อมูลสำหรับรายงาน",
        "ใช้ Redis ทำแคช และ ClickHouse จัดการและประมวลผลข้อมูล",
      ],
      [
        "API และการทำงานกับทีม",
        "สร้าง RESTful API ด้วย NestJS, Prisma และ PostgreSQL ทำเอกสารด้วย Swagger แล้วเชื่อมต่อและทดสอบร่วมกับทีม Front-end",
      ],
    ],
  },
];

export const FACTS = [
  "อยู่นนทบุรี",
  "ถนัด Back-end ทำ Full-Stack ได้",
  "ภาษาไทย / อังกฤษ",
];

// Add more links here.
export const SOCIAL = [{ label: "GitHub", href: GITHUB }];
