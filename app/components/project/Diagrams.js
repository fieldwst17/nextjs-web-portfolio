"use client";
import { useLang } from "../../context/language";

// Diagrams drawn from the data in data/case-studies.js.

const BOX = { w: 248, h: 132, gapX: 88, gapY: 72, pad: 12 };

function place([col, row]) {
  const x = BOX.pad + col * (BOX.w + BOX.gapX);
  const y = BOX.pad + row * (BOX.h + BOX.gapY);
  return { x, y, cx: x + BOX.w / 2, cy: y + BOX.h / 2 };
}

// Straight line in the same row or column, otherwise one bend: down, then across.
function route(a, b) {
  const right = b.cx > a.cx;
  const bx = right ? b.x : b.x + BOX.w;
  if (a.cy === b.cy) {
    const ax = right ? a.x + BOX.w : a.x;
    const d = right ? 1 : -1;
    return { path: `M${ax} ${a.cy}H${bx}`, one: [ax + 14 * d, a.cy - 9], many: [bx - 14 * d, a.cy - 9] };
  }
  const down = b.cy > a.cy;
  const ay = down ? a.y + BOX.h : a.y;
  const one = [a.cx + 14, down ? ay + 20 : ay - 10];
  if (a.cx === b.cx) {
    const by = down ? b.y : b.y + BOX.h;
    return { path: `M${a.cx} ${ay}V${by}`, one, many: [b.cx + 14, down ? by - 10 : by + 20] };
  }
  return { path: `M${a.cx} ${ay}V${b.cy}H${bx}`, one, many: [bx + (right ? -14 : 14), b.cy - 9] };
}

export function EntityDiagram({ entities, relations, note }) {
  const { t } = useLang();
  const at = Object.fromEntries(entities.map((e) => [e.name, place(e.at)]));
  const cols = Math.max(...entities.map((e) => e.at[0])) + 1;
  const rows = Math.max(...entities.map((e) => e.at[1])) + 1;
  const w = BOX.pad * 2 + cols * BOX.w + (cols - 1) * BOX.gapX;
  const h = BOX.pad * 2 + rows * BOX.h + (rows - 1) * BOX.gapY;
  const summary = relations.map(([a, b, many = "*"]) => t(`${a} 1 ต่อ ${many === "*" ? "หลาย" : many} ${b}`, `1 ${a} to ${many === "*" ? "many" : many} ${b}`)).join(", ");
  return (
    <figure>
      <div tabIndex={0} role="group" aria-label={t("แผนภาพฐานข้อมูล เลื่อนแนวนอนได้", "Database diagram, scrolls sideways")} className="overflow-x-auto rounded-[6px] border border-line bg-surface p-3 md:p-5">
        <svg role="img" aria-label={`${t("ตาราง", "Tables")}: ${entities.map((e) => e.name).join(", ")}. ${summary}`} viewBox={`0 0 ${w} ${h}`} className="mx-auto block w-full" style={{ minWidth: w * 0.72, maxWidth: w }}>
          {relations.map(([from, to, many = "*"]) => {
            const { path, one, many: end } = route(at[from], at[to]);
            return (
              <g key={`${from}-${to}`} fontFamily="var(--font-mono)" fontSize={17} textAnchor="middle" fill="var(--ink)">
                <path d={path} fill="none" stroke="var(--ink)" strokeWidth={1.5} />
                <text x={one[0]} y={one[1]}>1</text>
                <text x={end[0]} y={end[1]}>{many}</text>
              </g>
            );
          })}
          {entities.map(({ name, fields }) => (
            <g key={name} transform={`translate(${at[name].x} ${at[name].y})`}>
              <rect width={BOX.w} height={BOX.h} rx={4} fill="var(--paper)" stroke="var(--ink)" />
              <path d={`M0 38V4a4 4 0 0 1 4-4H${BOX.w - 4}a4 4 0 0 1 4 4V38Z`} fill="var(--ink)" />
              <text x={14} y={25} fontSize={17} fontWeight={600} fontFamily="var(--font-display)" fill="var(--paper)">{name}</text>
              {fields.map((field, i) => (
                <text key={field} x={14} y={63 + i * 26} fontSize={15} fontFamily="var(--font-mono)" fill="var(--ink)">{field}</text>
              ))}
            </g>
          ))}
        </svg>
      </div>
      {note && <figcaption className="mt-3 text-[15px] text-muted">{note}</figcaption>}
    </figure>
  );
}

export function Layers({ items }) {
  return (
    <ol>
      {items.map(([name, text], i) => (
        <li key={name}>
          {i > 0 && (
            <svg aria-hidden="true" width="12" height="28" viewBox="0 0 12 28" className="ml-6 block">
              <path d="M6 0V26M1 20L6 26L11 20" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
            </svg>
          )}
          <div className="grid gap-x-6 gap-y-1 rounded-[6px] border border-ink bg-paper px-5 py-4 md:grid-cols-[168px_1fr]">
            <span className="font-medium">{name}</span>
            <span>{text}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Steps({ items }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 xl:grid-flow-col xl:auto-cols-fr xl:grid-cols-none">
      {items.map(([name, text], i) => (
        <li key={name} className="rounded-[6px] border border-line bg-surface p-4 last:border-ink last:bg-note">
          <span className="font-mono text-[14px]">{i + 1}</span>
          <p className="mt-3 font-medium leading-snug">{name}</p>
          <p className="mt-1 text-[15px] leading-[1.6]">{text}</p>
        </li>
      ))}
    </ol>
  );
}
