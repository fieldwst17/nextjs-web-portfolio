"use client";
import Image from "next/image";
import { useLang } from "../../context/language";

// Product screens drawn in code, in the site's own palette. Sample data only.
const INK = "#141414";
const PAPER = "#F7F7F4";
const NOTE = "#FFE066";
const MUTED = "#5C5C57";
const RULE = "#D5D5CF";
const HEAD = { fontFamily: "var(--font-display)", fontWeight: 600 };
const MONO = { fontFamily: "var(--font-mono)" };

function Frame({ label, w, h, bg = PAPER, children }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
      fontFamily="var(--font-sans)"
      fontSize={17}
      fill={INK}
    >
      <rect width={w} height={h} fill={bg} />
      {children}
    </svg>
  );
}

function Title({ x, y, size = 34, children }) {
  return (
    <text x={x} y={y} fontSize={size} letterSpacing={size * -0.01} style={HEAD}>
      {children}
    </text>
  );
}

function Tag({ x, y, w, on, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={28} rx={2} fill={on ? NOTE : "none"} stroke={on ? INK : MUTED} />
      <text x={w / 2} y={19} fontSize={15} textAnchor="middle">{children}</text>
    </g>
  );
}

function FleetPreview() {
  const { t } = useLang();
  const jobs = [
    ["WO-2026-0042", t("ผ้าเบรก", "Brake pads"), t("กำลังซ่อม", "In repair"), true],
    ["WO-2026-0041", t("น้ำมันเครื่อง", "Engine oil"), t("รออนุมัติ", "To approve"), false],
    ["WO-2026-0040", t("สลับยาง", "Tire rotation"), t("นัดแล้ว", "Scheduled"), false],
    ["WO-2026-0039", t("กรองอากาศ", "Air filter"), t("เสร็จแล้ว", "Done"), false],
  ];
  return (
    <Frame w={800} h={600} label={t("ระบบซ่อมบำรุงรถ: รายการใบสั่งงานและประวัติสต็อกอะไหล่", "Fleet maintenance: work orders and spare parts history")}>
      <rect width={168} height={600} fill={INK} />
      <text x={28} y={56} fontSize={22} fill={PAPER} style={HEAD}>FleetCare</text>
      <rect x={16} y={128} width={136} height={38} rx={4} fill={NOTE} />
      {[t("รถ", "Vehicles"), t("ใบสั่งงาน", "Work orders"), t("แผนบำรุง", "Plans"), t("อะไหล่", "Parts"), t("ค่าใช้จ่าย", "Expenses")].map((item, i) => (
        <text key={item} x={28} y={106 + i * 46} fontSize={16} fill={i === 1 ? INK : "#A8A8A1"}>{item}</text>
      ))}
      <Title x={200} y={62}>{t("ใบสั่งงาน", "Work orders")}</Title>
      {jobs.map(([code, name, state, on], i) => (
        <g key={code} transform={`translate(200 ${92 + i * 58})`}>
          <rect width={568} height={1} fill={RULE} />
          <text y={36} fontSize={16} style={MONO}>{code}</text>
          <text x={164} y={36}>{name}</text>
          <Tag x={448} y={16} w={120} on={on}>{state}</Tag>
        </g>
      ))}
      <rect x={200} y={324} width={568} height={1} fill={RULE} />
      <Title x={200} y={384} size={26}>{t("ประวัติสต็อก ผ้าเบรก", "Stock history: brake pads")}</Title>
      {[[t("รับเข้า", "Received"), "+20", "24"], [t("เบิกออก", "Issued"), "-4", "20"], [t("คืน", "Returned"), "+4", "24"]].map(([type, qty, balance], i) => (
        <g key={type} transform={`translate(200 ${404 + i * 46})`} style={MONO} fontSize={16}>
          <rect width={360} height={1} fill={RULE} />
          <text y={30}>{type}</text>
          <text x={220} y={30} textAnchor="end">{qty}</text>
          <text x={350} y={30} textAnchor="end">{balance}</text>
        </g>
      ))}
    </Frame>
  );
}

function DormitoryPreview() {
  const { t } = useLang();
  const paid = new Set([1, 2, 4, 5, 6, 8, 10, 11]);
  return (
    <Frame w={640} h={800} bg="#E4E4DE" label={t("ระบบหอพัก: ผังห้องที่แสดงสถานะการชำระเงิน", "Dormitory: room map with payment status")}>
      <Title x={48} y={92} size={42}>{t("ห้องพัก", "Rooms")}</Title>
      <text x={592} y={88} textAnchor="end" fill={MUTED}>{t("ชั้น 2", "Floor 2")}</text>
      {Array.from({ length: 12 }, (_, i) => {
        const picked = i === 6;
        return (
          <g key={i} transform={`translate(${48 + (i % 3) * 184} ${128 + Math.floor(i / 3) * 116})`}>
            <rect width={176} height={106} rx={4} fill={picked ? NOTE : PAPER} stroke={picked ? INK : "#C6C6C0"} />
            <text x={16} y={42} fontSize={28} style={HEAD}>{201 + i}</text>
            <circle cx={22} cy={78} r={5} fill={paid.has(i) ? INK : "none"} stroke={INK} strokeWidth={1.5} />
            <text x={36} y={84}>{paid.has(i) ? t("จ่ายแล้ว", "Paid") : t("ค้างจ่าย", "Unpaid")}</text>
          </g>
        );
      })}
      <rect x={48} y={610} width={544} height={130} rx={4} fill={INK} />
      <text x={72} y={656} fontSize={26} fill={PAPER} style={HEAD}>{t("ห้อง 207", "Room 207")}</text>
      <text x={72} y={696} fill="#A8A8A1">{t("สัญญา มิเตอร์ และบิล", "Contract, meter and bills")}</text>
    </Frame>
  );
}

function EventPreview() {
  const { t } = useLang();
  return (
    <Frame w={640} h={800} bg={INK} label={t("ระบบลงทะเบียนงาน: ที่นั่งคงเหลือและแบบฟอร์ม", "Event registration: seats left and the form")}>
      <text x={56} y={96} fontSize={20} fill="#A8A8A1">{t("ที่นั่งคงเหลือ", "Seats left")}</text>
      <text x={48} y={236} fontSize={152} letterSpacing={-7} fill={PAPER} style={HEAD}>18</text>
      <text x={250} y={232} fontSize={24} fill="#A8A8A1">{t("จาก 50", "of 50")}</text>
      {Array.from({ length: 50 }, (_, i) => (
        <rect
          key={i}
          x={56 + (i % 10) * 54}
          y={280 + Math.floor(i / 10) * 38}
          width={42}
          height={26}
          rx={3}
          fill={i < 32 ? "#5C5C57" : i === 32 ? NOTE : "none"}
          stroke={i < 32 ? "none" : i === 32 ? NOTE : "#A8A8A1"}
        />
      ))}
      <rect x={56} y={506} width={528} height={238} rx={6} fill={PAPER} />
      {[t("ชื่อ นามสกุล", "Full name"), t("เบอร์โทร", "Phone")].map((name, i) => (
        <g key={name} transform={`translate(${80 + i * 244} 536)`}>
          <text y={16}>{name}</text>
          <rect y={30} width={236} height={48} rx={4} fill="#FFFFFF" stroke={MUTED} />
        </g>
      ))}
      <rect x={80} y={640} width={180} height={52} rx={4} fill={INK} />
      <text x={170} y={672} fill={PAPER} textAnchor="middle" fontWeight={500}>{t("ลงทะเบียน", "Register")}</text>
    </Frame>
  );
}

function ShipmentPreview() {
  const { t } = useLang();
  const drops = [[t("ต้นทาง", "Origin"), t("คลังบางนา", "Bang Na depot"), "08:00"], [t("จุดที่ 1", "Stop 1"), t("สมุทรปราการ", "Samut Prakan"), "09:20"], [t("จุดที่ 2", "Stop 2"), t("ฉะเชิงเทรา", "Chachoengsao"), "10:45"], [t("จุดที่ 3", "Stop 3"), t("ชลบุรี", "Chonburi"), "12:10"]];
  const costs = [[t("น้ำมัน", "Fuel"), "1,850"], [t("ทางด่วน", "Tolls"), "240"], [t("ค่าแรง", "Labor"), "600"]];
  return (
    <Frame w={800} h={600} bg="#D5D5CF" label={t("ระบบขนส่ง: ใบงานพร้อมจุดส่งตามลำดับและค่าใช้จ่าย", "Shipping: a job with ordered stops and costs")}>
      <Title x={44} y={78} size={40}>{t("ใบงาน 1024", "Job 1024")}</Title>
      <Tag x={636} y={50} w={120} on>{t("กำลังส่ง", "In transit")}</Tag>
      <rect x={44} y={112} width={432} height={444} rx={4} fill={PAPER} />
      <rect x={79} y={166} width={2} height={318} fill={INK} />
      {drops.map(([step, place, time], i) => (
        <g key={step} transform={`translate(80 ${166 + i * 106})`}>
          <circle r={11} fill={i < 2 ? INK : i === 2 ? NOTE : PAPER} stroke={INK} strokeWidth={2} />
          <text x={34} y={-4} fontSize={15} fill={MUTED}>{step}</text>
          <text x={34} y={20} fontSize={21} fontWeight={500}>{place}</text>
          <text x={368} y={20} fontSize={17} textAnchor="end" style={MONO}>{time}</text>
        </g>
      ))}
      <rect x={492} y={112} width={264} height={444} rx={4} fill={PAPER} />
      <Title x={516} y={158} size={24}>{t("ค่าใช้จ่าย", "Expenses")}</Title>
      {costs.map(([name, sum], i) => (
        <g key={name} transform={`translate(516 ${184 + i * 54})`}>
          <rect width={216} height={1} fill={RULE} />
          <text y={34}>{name}</text>
          <text x={216} y={34} textAnchor="end" style={MONO}>{sum}</text>
        </g>
      ))}
      <rect x={516} y={346} width={216} height={2} fill={INK} />
      <text x={516} y={384} fontWeight={500}>{t("รวม", "Total")}</text>
      <text x={732} y={392} fontSize={34} textAnchor="end" letterSpacing={-1} style={HEAD}>2,690</text>
    </Frame>
  );
}

const PREVIEWS = {
  fleet: FleetPreview,
  dormitory: DormitoryPreview,
  event: EventPreview,
  shipment: ShipmentPreview,
};

export function Preview({ project, priority }) {
  const { t } = useLang();
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={t(`หน้าจอของ${project.name}`, `Screenshot of ${project.name}`)}
        fill
        priority={priority}
        sizes="(min-width: 768px) 58vw, 100vw"
        className="object-cover object-top"
      />
    );
  }
  const Drawing = PREVIEWS[project.preview];
  if (Drawing) return <Drawing />;
  return (
    <div className="grid h-full place-items-center bg-surface p-8 text-center font-display text-[40px] font-semibold leading-tight tracking-[-0.01em]">
      {project.name}
    </div>
  );
}

// Two people issue the last unit, in two designs.
function Lane({ x, name, dark }) {
  return (
    <g>
      <rect x={x} y={84} width={2} height={340} fill={dark ? MUTED : "#A8A8A1"} />
      <text x={x + 1} y={62} fontSize={19} fontWeight={500} textAnchor="middle">{name}</text>
    </g>
  );
}

function Step({ x, y, w = 206, tone, lines }) {
  const fill = tone === "ink" ? INK : tone === "note" ? NOTE : PAPER;
  return (
    <g transform={`translate(${x - w / 2 + 1} ${y})`}>
      <rect width={w} height={lines.length * 24 + 20} rx={4} fill={fill} stroke={INK} />
      {lines.map((line, i) => (
        <text key={line} x={w / 2} y={28 + i * 24} fontSize={17} textAnchor="middle" fill={tone === "ink" ? PAPER : INK}>
          {line}
        </text>
      ))}
    </g>
  );
}

export function BeforeDiagram() {
  const { t } = useLang();
  return (
    <Frame w={760} h={560} bg="#D5D5CF" label={t("ก่อนแก้: ช่างสองคนอ่านสต็อกได้ 1 ชิ้นพร้อมกัน แล้วเบิกซ้ำ", "Before: two mechanics read a stock of 1 at the same time and both take it")}>
      <Lane x={210} name={t("ช่าง A", "Mechanic A")} dark />
      <Lane x={548} name={t("ช่าง B", "Mechanic B")} dark />
      <Step x={210} y={94} lines={[t("อ่านสต็อก: 1", "Read stock: 1")]} />
      <Step x={548} y={162} lines={[t("อ่านสต็อก: 1", "Read stock: 1")]} />
      <Step x={210} y={230} lines={[t("เขียนสต็อก: 0", "Write stock: 0")]} />
      <Step x={548} y={298} lines={[t("เขียนสต็อก: 0", "Write stock: 0")]} />
      <Step x={379} y={404} w={544} tone="ink" lines={[t("ของชิ้นเดียวถูกเบิกสองครั้ง", "One part is issued twice"), t("และไม่รู้ว่าใครเบิกไป", "and nobody knows who took it")]} />
    </Frame>
  );
}

export function AfterDiagram() {
  const { t } = useLang();
  return (
    <Frame w={760} h={560} label={t("หลังแก้: UPDATE แบบมีเงื่อนไขให้ช่างเพียงคนเดียวเบิกชิ้นสุดท้ายได้ พร้อมบันทึกประวัติ", "After: a conditional UPDATE lets only one mechanic take the last part and records it")}>
      <Lane x={210} name={t("ช่าง A", "Mechanic A")} />
      <Lane x={548} name={t("ช่าง B", "Mechanic B")} />
      <Step x={210} y={94} w={280} lines={[t("UPDATE เมื่อสต็อก >= 1", "UPDATE if stock >= 1"), t("แก้ไป 1 แถว", "1 row changed")]} />
      <Step x={210} y={194} w={280} tone="note" lines={[t("ประวัติ: เบิก 1 เหลือ 0", "History: 1 out, 0 left"), t("ใน transaction เดียวกัน", "in the same transaction")]} />
      <Step x={548} y={294} w={280} lines={[t("UPDATE เมื่อสต็อก >= 1", "UPDATE if stock >= 1"), t("0 แถว แจ้งว่าของหมด", "0 rows, out of stock")]} />
      <Step x={379} y={404} w={618} tone="ink" lines={[t("ของชิ้นเดียวถูกเบิกครั้งเดียว", "One part is issued once"), t("รู้ว่าใครเบิก เมื่อไร และงานไหน", "with who, when and which job on record")]} />
    </Frame>
  );
}

export function Workspace() {
  const { t } = useLang();
  return (
    <Frame w={640} h={800} bg="#DEDED8" label={t("ภาพวาดโต๊ะทำงาน มีจอแสดงโค้ด คีย์บอร์ด และสมุดโน้ต", "Drawing of a desk with code on a screen, a keyboard and a notepad")}>
      <path d="M0 0 H270 L90 600 H0Z" fill="#E9E9E5" />
      <rect y={596} width={640} height={204} fill="#A8A8A1" />
      <rect y={596} width={640} height={10} fill={MUTED} />
      <path d="M288 496 H372 L384 606 H276Z" fill={MUTED} />
      <rect x={226} y={600} width={208} height={12} rx={4} fill={INK} />
      <rect x={70} y={152} width={500} height={350} rx={12} fill={INK} />
      {[[0, 150], [1, 230], [1, 190], [2, 250], [2, 168], [1, 90], [0, 60], [0, 0], [0, 206], [1, 270]].map(([indent, w], i) => (
        <g key={i}>
          <text x={96} y={196 + i * 30} fontSize={14} fill="#A8A8A1" style={MONO}>{i + 1}</text>
          <rect x={132 + indent * 28} y={184 + i * 30} width={w} height={12} rx={2} fill={i === 3 ? NOTE : i % 3 === 0 ? PAPER : "#8B8B84"} />
        </g>
      ))}
      <path d="M150 660 H430 L452 716 H128Z" fill={PAPER} />
      {[674, 688, 702].map((y, r) => (
        <path key={y} d={`M${152 - r * 5} ${y} H${428 + r * 5}`} stroke="#A8A8A1" strokeWidth={8} strokeDasharray="17 5" />
      ))}
      <g transform="rotate(8 530 690)">
        <rect x={480} y={636} width={104} height={120} rx={3} fill={NOTE} stroke={INK} />
        {[664, 684, 704].map((y) => (
          <rect key={y} x={496} y={y} width={y === 704 ? 44 : 70} height={3} fill={INK} />
        ))}
      </g>
    </Frame>
  );
}
