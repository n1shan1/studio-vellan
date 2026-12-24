import type { ReactNode } from "react";
import type { PlanId, Story } from "@/content/types";

/** Plans are drawn in centimetres. `at` places the number of each room, in the order of the list beside the plan. */
const PLANS: Record<PlanId, { width: number; height: number; at: readonly (readonly [number, number])[]; drawing: ReactNode }> = {
  apartment: {
    width: 900, height: 600,
    at: [[745, 480], [848, 222], [505, 250], [290, 240], [85, 260], [370, 30]],
    drawing: (
      <>
        <rect className="oak" x="0" y="0" width="740" height="60" />
        <path className="thin" d="M92.5 0v60M185 0v60M277.5 0v60M462.5 0v60M555 0v60M647.5 0v60" />
        <rect className="clay" x="0" y="170" width="170" height="430" />
        <rect className="thin" x="8" y="380" width="60" height="140" /><path className="thin" d="M0 290h170" strokeDasharray="10 8" />
        <rect className="linen" x="190" y="360" width="200" height="220" /><path className="thin" d="M190 420h200M205 372h80v36h-80zM295 372h80v36h-80z" />
        <rect className="olive" x="410" y="180" width="60" height="410" /><rect className="thin" x="420" y="340" width="40" height="60" />
        <rect className="linen" x="640" y="300" width="90" height="220" /><path className="thin" d="M662 300v220M662 410h68" />
        <rect className="stone" x="760" y="345" width="70" height="110" />
        <rect className="oak" x="850" y="250" width="50" height="120" />
        <path className="wall" d="M0 0H900V600H0Z" />
        <path className="wall" d="M0 170h80M160 170h20V600M180 170h20M380 170h20V600M560 340V600" />
        <path className="glass" d="M560 180V340M900 130v120M900 370v120" /><path className="opening" d="M0 75v85" />
        <path className="thin" d="M200 170h180M80 170a80 80 0 0 0 80 80V170M0 75a85 85 0 0 0 85 85H0" />
      </>
    ),
  },
  house: {
    width: 1775, height: 800,
    at: [[655, 260], [1180, 250], [1430, 640], [220, 170], [790, 640]],
    drawing: (
      <>
        <rect className="basalt" x="610" y="60" width="90" height="400" />
        <rect className="linen" x="60" y="60" width="200" height="180" /><path className="thin" d="M110 60v180" />
        <rect className="linen" x="60" y="560" width="200" height="180" /><path className="thin" d="M110 560v180" />
        <rect className="thin" x="20" y="360" width="160" height="80" rx="30" /><rect className="thin" x="330" y="350" width="60" height="50" />
        <rect className="stone" x="820" y="130" width="100" height="100" rx="40" /><rect className="stone" x="820" y="290" width="100" height="100" rx="40" /><circle className="thin" cx="990" cy="260" r="42" />
        <rect className="thin" x="1330" y="170" width="260" height="110" /><path className="thin" d="M1370 150h60v14h-60zM1490 150h60v14h-60zM1370 286h60v14h-60zM1490 286h60v14h-60z" />
        <rect className="fir" x="1000" y="730" width="700" height="60" /><rect className="fir" x="1705" y="520" width="60" height="270" /><rect className="thin" x="1712" y="590" width="44" height="90" />
        <rect className="oak" x="620" y="560" width="50" height="180" />
        <path className="wall" d="M0 0H1775V800H0Z" />
        <path className="wall" d="M0 320H440M440 0V210M440 300V400M0 490H440M440 480V510M440 600V800M600 0V60M600 460V500H760M860 500H990V640M990 740V800M600 500V800" />
        <path className="glass" d="M720 0H1755M1775 20V400M100 0h240M100 800h240M1775 560v150" /><path className="opening" d="M740 800h100M600 640v90" />
        <path className="thin" d="M740 800a100 100 0 0 1 100 -100V800M440 210a90 90 0 0 0 -90 90h90M440 510a90 90 0 0 1 -90 90h90M440 400a80 80 0 0 0 -80 80h80" />
      </>
    ),
  },
  cafe: {
    width: 760, height: 500,
    at: [[400, 185], [28, 230], [220, 470], [680, 90]],
    drawing: (
      <>
        <rect className="clay" x="270" y="140" width="260" height="90" rx="30" />
        <rect className="olive" x="0" y="20" width="56" height="420" />
        {[40, 138, 236, 334].map((y) => <g key={y}><rect className="oak" x="72" y={y} width="56" height="56" /><circle className="thin" cx="150" cy={y + 28} r="19" /></g>)}
        <rect className="oak" x="60" y="450" width="320" height="36" /><circle className="thin" cx="235" cy="424" r="17" /><circle className="thin" cx="335" cy="424" r="17" />
        <rect className="stone" x="270" y="8" width="320" height="46" />
        <path className="wall" d="M0 0H760V500H0Z" /><path className="wall" d="M610 0V60M610 140V180H760" />
        <path className="glass" d="M50 500H390M760 300v140" /><path className="opening" d="M480 500h100M610 60v80" />
        <path className="thin" d="M480 500a100 100 0 0 1 100 -100V500M610 60a80 80 0 0 0 80 80H610" />
      </>
    ),
  },
};

export function Plan({ plan }: { plan: Story["plan"] }) {
  const { width, height, at, drawing } = PLANS[plan.id];
  const k = width / 900; // Keeps numbers and lines the same size on every plan.
  return (
    <figure className="plan">
      <svg viewBox={`${-14 * k} ${-14 * k} ${width + 28 * k} ${height + 74 * k}`} role="img" aria-label={plan.label} style={{ "--k": k } as React.CSSProperties}>
        {drawing}
        {at.map(([x, y], i) => <g key={i} className="plan-number"><circle cx={x} cy={y} r={27 * k} /><text x={x} y={y} dy="0.35em" fontSize={32 * k}>{i + 1}</text></g>)}
        <g className="plan-scale"><path d={`M0 ${height + 34 * k}v${12 * k}h200v${-12 * k}`} /><text x={200 + 14 * k} y={height + 50 * k} fontSize={28 * k}>2 metres</text></g>
      </svg>
      <figcaption>
        <p>{plan.caption}</p>
        <ol>{plan.rooms.map(([name, id]) => <li key={name}>{id ? <a href={`#${id}`}>{name}</a> : name}</li>)}</ol>
      </figcaption>
    </figure>
  );
}
