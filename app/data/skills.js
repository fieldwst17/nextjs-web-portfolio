import {
  Blocks,
  Bug,
  Cable,
  ClipboardList,
  Database,
  GitBranch,
  Lightbulb,
  Network,
  PanelsTopLeft,
  SearchCheck,
  Server,
  Workflow,
} from "lucide-react";

// The Skills section on the home page: three categories, four skills each.
// Text is { th, en }. In technologies, a name that is the same in both
// languages is a plain string. icon is any icon from lucide-react.
export const SKILL_CATEGORIES = [
  {
    title: { th: "วิเคราะห์ธุรกิจและปัญหา", en: "Business & Problem Analysis" },
    skills: [
      {
        name: { th: "วิเคราะห์ความต้องการ", en: "Business Requirement Analysis" },
        description: {
          th: "เปลี่ยนสิ่งที่คุยกับผู้ใช้ให้เป็นขอบเขตงานที่ชัดเจน พอที่จะนำไปสร้างระบบได้",
          en: "I turn conversations with users into a clear scope that a system can be built from.",
        },
        details: {
          th: "ถามว่าทุกวันนี้ทำงานกันอย่างไร แยกสิ่งที่จำเป็นออกจากสิ่งที่อยากได้ แล้วสรุปผู้ใช้ กฎ และผลที่ต้องการ",
          en: "Asking how the work is done today, separating needs from wishes, and writing down users, rules and expected results.",
        },
        technologies: [
          { th: "พูดคุยกับผู้ใช้", en: "User interviews" },
          "User stories",
          { th: "กำหนดขอบเขตงาน", en: "Scope definition" },
        ],
        icon: ClipboardList,
      },
      {
        name: { th: "แก้ปัญหา", en: "Problem Solving" },
        description: {
          th: "แบ่งปัญหาใหญ่ให้เล็กลง แล้วเริ่มจากส่วนที่กระทบงานประจำวันมากที่สุด",
          en: "I break a large problem into smaller parts and start with the one that affects daily work most.",
        },
        details: {
          th: "เทียบหลายทางเลือก ชั่งแรงที่ใช้กับประโยชน์ที่ได้ แล้วเลือกวิธีที่ง่ายที่สุดซึ่งแก้ปัญหาได้จริง",
          en: "Comparing a few options, weighing effort against benefit, and choosing the simplest one that solves the problem.",
        },
        technologies: [
          { th: "แยกย่อยปัญหา", en: "Problem breakdown" },
          { th: "จัดลำดับความสำคัญ", en: "Prioritization" },
          { th: "เทียบข้อดีข้อเสีย", en: "Trade-off analysis" },
        ],
        icon: Lightbulb,
      },
      {
        name: { th: "หาต้นเหตุของปัญหา", en: "Root Cause Analysis" },
        description: {
          th: "ไล่ย้อนไปถึงจุดที่ปัญหาเริ่ม เพื่อแก้ที่ต้นเหตุ ไม่ใช่แค่อาการ",
          en: "I trace an issue back to where it starts, so the fix addresses the cause and not only the symptom.",
        },
        details: {
          th: "ทำให้ปัญหาเกิดซ้ำ ไล่ดูข้อมูลทีละขั้น และยืนยันสาเหตุก่อนแก้โค้ด",
          en: "Reproducing the issue, following the data through each step, and confirming the cause before changing any code.",
        },
        technologies: [
          { th: "ตรวจ log", en: "Log review" },
          { th: "ค้นข้อมูลด้วย SQL", en: "SQL queries" },
          { th: "ไล่เส้นทางข้อมูล", en: "Data tracing" },
        ],
        icon: SearchCheck,
      },
      {
        name: { th: "ออกแบบตรรกะทางธุรกิจ", en: "Business Logic Design" },
        description: {
          th: "แปลงกฎของธุรกิจให้เป็นตรรกะที่ทำงานเหมือนเดิมทุกครั้ง รวมถึงกรณียกเว้น",
          en: "I translate business rules into logic that behaves the same way every time, including the exceptions.",
        },
        details: {
          th: "กำหนดสถานะ เงื่อนไข และสิทธิ์ แล้วตัดสินใจว่าจะเกิดอะไรขึ้นเมื่อขั้นตอนไหนล้มเหลวหรือถูกยกเลิก",
          en: "Defining statuses, conditions and permissions, and deciding what should happen when a step fails or is cancelled.",
        },
        technologies: [
          "TypeScript",
          { th: "ลำดับสถานะ", en: "Status flows" },
          { th: "กฎตรวจข้อมูล", en: "Validation rules" },
        ],
        icon: GitBranch,
      },
    ],
  },
  {
    title: { th: "ออกแบบระบบและแนวทางแก้ไข", en: "System & Solution Design" },
    skills: [
      {
        name: { th: "วิเคราะห์ระบบ", en: "System Analysis" },
        description: {
          th: "ดูว่าคน ข้อมูล และเครื่องมือที่มีอยู่ทำงานร่วมกันอย่างไร ก่อนตัดสินใจว่าจะสร้างหรือเปลี่ยนอะไร",
          en: "I study how people, data and existing tools work together before deciding what to build or change.",
        },
        details: {
          th: "เขียนขั้นตอนการทำงานปัจจุบัน หาขั้นตอนที่ซ้ำหรือทำด้วยมือ และดูว่าส่วนไหนขึ้นอยู่กับส่วนไหน",
          en: "Mapping the current workflow, finding repeated or manual steps, and noting which parts depend on each other.",
        },
        technologies: [
          { th: "ผังขั้นตอนการทำงาน", en: "Workflow mapping" },
          { th: "ตรวจการไหลของข้อมูล", en: "Data flow review" },
        ],
        icon: Workflow,
      },
      {
        name: { th: "ออกแบบแนวทางแก้ไข", en: "Solution Design" },
        description: {
          th: "เปลี่ยนความต้องการให้เป็นแผนที่ทำได้จริง เหมาะกับผู้ใช้ เวลา และเทคโนโลยีที่มี",
          en: "I shape requirements into a practical plan that fits the users, the timeline and the technology.",
        },
        details: {
          th: "ร่างหน้าจอ ข้อมูล และขั้นตอนหลัก แล้วเลือกว่าอะไรต้องอยู่ในรุ่นแรก อะไรรอได้",
          en: "Outlining screens, data and main flows, then deciding what belongs in the first version and what can wait.",
        },
        technologies: [
          { th: "เส้นทางผู้ใช้", en: "User flows" },
          { th: "วางแผนฟีเจอร์", en: "Feature planning" },
          { th: "บันทึกทางเทคนิค", en: "Technical notes" },
        ],
        icon: Blocks,
      },
      {
        name: { th: "ออกแบบฐานข้อมูล", en: "Database Design" },
        description: {
          th: "ออกแบบตารางและความสัมพันธ์ให้ตรงกับการทำงานจริง และคุมให้ข้อมูลตรงกันเสมอ",
          en: "I design tables and relationships that match how the business works and keep records consistent.",
        },
        details: {
          th: "เลือก key, constraint และ index แล้วปรับโครงสร้างอย่างปลอดภัยผ่าน migration เมื่อความต้องการเปลี่ยน",
          en: "Choosing keys, constraints and indexes, and changing the structure safely through migrations as needs grow.",
        },
        technologies: ["PostgreSQL", "Prisma ORM", { th: "แผนภาพ ER", en: "ER diagrams" }],
        icon: Database,
      },
      {
        name: { th: "ออกแบบ API และโครงสร้างระบบ", en: "API & System Architecture" },
        description: {
          th: "กำหนดว่าแต่ละส่วนของระบบคุยกันอย่างไร มี endpoint ชัดเจนและแบ่งหน้าที่กัน",
          en: "I define how each part of a system communicates, with clear endpoints and separate responsibilities.",
        },
        details: {
          th: "วางแบบ RESTful API รูปแบบคำขอและข้อผิดพลาด และดูว่าควรใช้แคชหรือที่เก็บไฟล์ตรงไหน",
          en: "Planning RESTful resources, request and error formats, and where caching or file storage should fit.",
        },
        technologies: ["RESTful API", "NestJS", "Swagger / OpenAPI", "Redis", "AWS S3"],
        icon: Network,
      },
    ],
  },
  {
    title: { th: "พัฒนาเว็บแอปพลิเคชัน", en: "Web Application Development" },
    skills: [
      {
        name: { th: "พัฒนาหน้าบ้าน", en: "Frontend Development" },
        description: {
          th: "สร้างหน้าจอที่ใช้ได้ทุกขนาดจอ ช่วยให้คนทำงานเสร็จ และเข้าใจว่าติดตรงไหนเมื่อทำไม่สำเร็จ",
          en: "I build responsive screens that help people finish their tasks and understand what went wrong when they cannot.",
        },
        details: {
          th: "ทำคอมโพเนนต์ที่ใช้ซ้ำได้ ฟอร์มที่มีข้อความชัดเจน และหน้าจอตอนกำลังโหลด ไม่มีข้อมูล หรือเกิดข้อผิดพลาด",
          en: "Creating reusable components, forms with clear messages, and loading, empty and error states.",
        },
        technologies: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
        icon: PanelsTopLeft,
      },
      {
        name: { th: "พัฒนาหลังบ้าน", en: "Backend Development" },
        description: {
          th: "พัฒนาบริการที่อยู่เบื้องหลังแอป ตั้งแต่กฎธุรกิจไปจนถึงข้อมูลที่ส่งกลับ",
          en: "I develop the services behind an application, from business rules to the data they return.",
        },
        details: {
          th: "เขียนโค้ดแบ่งเป็นโมดูล ตรวจข้อมูลขาเข้า คุมสิทธิ์การเข้าถึง และเตรียมข้อมูลสำหรับรายงาน",
          en: "Writing structured modules, validating input, controlling access, and preparing data for reports.",
        },
        technologies: ["Node.js", "NestJS", "TypeScript", "Prisma ORM", "ClickHouse"],
        icon: Server,
      },
      {
        name: { th: "เชื่อมฐานข้อมูลและ API", en: "Database & API Integration" },
        description: {
          th: "เชื่อมหน้าจอ บริการ และฐานข้อมูลเข้าด้วยกัน ให้ข้อมูลเดียวกันถูกต้องตั้งแต่ต้นจนจบ",
          en: "I connect screens, services and databases so the same information stays correct from end to end.",
        },
        details: {
          th: "ใช้ transaction เมื่อแก้ข้อมูลที่เกี่ยวกัน แคชข้อมูลที่อ่านบ่อย และรับมือกับคำขอที่ล้มเหลว",
          en: "Using transactions for related changes, caching repeated reads, and handling failed requests properly.",
        },
        technologies: ["RESTful API", "PostgreSQL", "Prisma ORM", "Redis"],
        icon: Cable,
      },
      {
        name: { th: "ทดสอบและแก้บั๊ก", en: "Testing & Debugging" },
        description: {
          th: "ตรวจขั้นตอนหลักก่อนปล่อยใช้งาน และไล่แก้ปัญหาทางเทคนิคทีละขั้น",
          en: "I check the main flows before release and work through technical issues step by step.",
        },
        details: {
          th: "ทดสอบ endpoint และกรณีที่ไม่ปกติ อ่าน log และข้อผิดพลาด แล้วตรวจซ้ำหลังแก้",
          en: "Testing endpoints and edge cases, reading logs and errors, and checking again after a fix.",
        },
        technologies: ["Postman", "Browser DevTools", "Git", "Docker (Basic)"],
        icon: Bug,
      },
    ],
  },
];
