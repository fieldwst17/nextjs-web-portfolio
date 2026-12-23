// Only name, description and url are edited on the Manage page. The rest is
// optional: urlNote tells visitors what to expect at url, image is a screenshot in public/projects, and without one preview
// picks a drawing from components/home/Previews.js. Each project gets a page at
// /projects/<slug>; its case study is in data/case-studies.js, matched by id.
// en holds the English text; localize() falls back to Thai when it is missing.
export const SAMPLE_PROJECTS = [
  {
    id: 2,
    name: "ระบบซ่อมบำรุงรถ ตั้งแต่แจ้งซ่อมถึงอนุมัติ",
    description:
      "ระบบจัดการซ่อมบำรุงรถสำหรับธุรกิจโลจิสติกส์ ตั้งแต่แผนบำรุงรักษา ใบสั่งงานซ่อม สต็อกอะไหล่ ไปจนถึงอนุมัติค่าใช้จ่าย",
    url: "https://vehicle-maintenance-management-b5lo.vercel.app",
    urlNote: "ต้องเข้าสู่ระบบ แต่มีโหมดผู้เยี่ยมชมให้ลองดู",
    repo: "https://github.com/fieldwst17/vehicle-maintenance-management",
    year: "2026",
    stack: "Next.js, Prisma, PostgreSQL",
    insight: "สต็อกขยับทุกครั้ง มีประวัติให้ตรวจเสมอ",
    image: "/projects/fleet.jpg",
    preview: "fleet",
    en: {
      name: "Fleet maintenance, from repair request to approval",
      description:
        "Fleet repair management for logistics businesses, covering maintenance plans, work orders, spare parts stock and expense approval.",
      urlNote: "Sign-in required, with a guest mode to look around",
      insight: "Every stock change leaves a record",
    },
  },
  {
    id: 1,
    name: "ระบบจัดการหอพัก",
    description:
      "เว็บนี้คือ ระบบจัดการหอพัก (Dormitory Management System) ที่พัฒนาด้วย Next.js โดยมีจุดประสงค์หลักเพื่อ แทนที่กระดาษ/เอกสารด้วยฐานข้อมูลดิจิทัล และช่วยให้ผู้ดูแลหอพักจัดการงานประจำวันได้ง่ายขึ้น อีกทั้งระบบนี้ยังช่วยให้เจ้าของหอพักเปลี่ยนจากการจดบันทึกด้วยกระดาษมาเป็นระบบดิจิทัลครบวงจร ตั้งแต่รับผู้เช่า ทำสัญญา จดมิเตอร์ ออกบิล ไปจนถึงติดตามการชำระเงิน",
    url: "https://dormitory-app.vercel.app/",
    urlNote: "ต้องมีบัญชีจึงจะเข้าใช้งานได้",
    year: "2026",
    stack: "Next.js",
    insight: "สัญญา มิเตอร์ และบิล ใช้ข้อมูลชุดเดียวกัน",
    image: "/projects/dormitory.jpg",
    preview: "dormitory",
    en: {
      name: "Dormitory management system",
      description:
        "A system that replaces paper records for dormitories, from tenants and contracts to meter readings, bills and payments.",
      urlNote: "An account is required to sign in",
      insight: "Contracts, meters and bills share one set of data",
    },
  },
  {
    id: 3,
    name: "ระบบลงทะเบียนงาน พร้อมที่นั่งคงเหลือ",
    description:
      "ระบบลงทะเบียนเข้างาน แสดงที่นั่งคงเหลือ พร้อมหน้า Back Office สำหรับผู้ดูแล",
    url: "",
    repo: "https://github.com/fieldwst17/event-registration-app",
    year: "2026",
    stack: "Next.js, MongoDB",
    insight: "เบอร์เดิมลงทะเบียนซ้ำไม่ได้ เพราะมี unique index",
    preview: "event",
    en: {
      name: "Event registration with live seat count",
      description:
        "Event registration that shows the seats left, with a back office for the organizer.",
      insight: "A unique index stops the same phone registering twice",
    },
  },
  {
    id: 4,
    name: "ระบบใบงานขนส่ง ครบทุกจุดส่งและค่าใช้จ่าย",
    description:
      "เว็บบริหารจัดการใบงานขนส่ง ลูกค้า คนขับ รถ จุดส่ง และค่าใช้จ่ายของแต่ละงาน",
    url: "",
    repo: "https://github.com/fieldwst17/shipment-app",
    year: "2026",
    stack: "Next.js, PostgreSQL, Docker",
    insight: "จุดส่งมีลำดับกำกับ เส้นทางจึงไม่สลับ",
    preview: "shipment",
    en: {
      name: "Shipment jobs with every stop and cost",
      description:
        "Manages shipment jobs with their customers, drivers, vehicles, stops and costs.",
      insight: "Stops are numbered, so routes stay in order",
    },
  },
];

// Projects saved in the browser before English was added have no en of their own.
export function localize(project, lang) {
  if (lang !== "en" || !project) return project;
  const en = project.en ?? SAMPLE_PROJECTS.find(({ id }) => id === project.id)?.en;
  return { ...project, ...en };
}
