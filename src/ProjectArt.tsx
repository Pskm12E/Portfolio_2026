import type { ReactNode } from "react";

/* Drawn covers for projects without a photo or screenshot. They are
   illustrations in the site's palette, not captures of the real projects. */

const C = {
  ink: "#20374b",
  navy: "#18394f",
  blue: "#176fce",
  sky: "#3f8eeb",
  mid: "#7db6ee",
  light: "#a9cdf2",
  pale: "#d3e4f5",
  mist: "#e8f0f8",
  muted: "#6f8aa3",
  gold: "#f0c260",
  red: "#f07771",
  green: "#72d0b1",
};
const lift = "url(#art-shadow)";
const DROP = "M0 -9 C4 -3.5 6.5 0 6.5 3.2 A6.5 6.5 0 0 1 -6.5 3.2 C-6.5 0 -4 -3.5 0 -9Z";
const STAR =
  "M0 -8 L2.4 -2.6 8 -2.5 3.7 1.2 5.2 7 0 3.8 -5.2 7 -3.7 1.2 -8 -2.5 -2.4 -2.6Z";
const PIN = "M0 20 C-6 10 -13 5 -13 -3 A13 13 0 1 1 13 -3 C13 5 6 10 0 20Z";
const TOOTH =
  "M-9 -9 C-9 -15 -3 -15 0 -12 C3 -15 9 -15 9 -9 C9 -2 6 2 5 9 C4.4 12.5 2.2 12.5 1.6 9 L0.9 3.4 C0.6 1.6 -0.6 1.6 -0.9 3.4 L-1.6 9 C-2.2 12.5 -4.4 12.5 -5 9 C-6 2 -9 -2 -9 -9Z";

/** One shared drop shadow for every drawing. Render once per page. */
export function ArtDefs() {
  return (
    <svg className="art-defs" width="0" height="0" aria-hidden="true">
      <defs>
        <filter id="art-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="8"
            floodColor="#375e89"
            floodOpacity="0.17"
          />
        </filter>
      </defs>
    </svg>
  );
}

function Art({ children }: { children: ReactNode }) {
  return (
    <svg
      className="art"
      viewBox="0 0 360 200"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function Bar({
  x,
  y,
  w,
  h = 6,
  fill = C.pale,
  opacity,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill?: string;
  opacity?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={h / 2}
      fill={fill}
      opacity={opacity}
    />
  );
}

function SprayRobot() {
  return (
    <Art>
      <path
        d="M18 152 C92 152 104 74 176 74 S276 138 344 112"
        fill="none"
        stroke={C.ink}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <g filter={lift}>
        <rect x="10" y="160" width="50" height="32" rx="10" fill="#fff" />
      </g>
      <path d={DROP} transform="translate(35 177)" fill={C.sky} />
      <circle cx="262" cy="103" r="19" fill={C.sky} opacity="0.18" />
      <circle cx="262" cy="103" r="10" fill={C.sky} />
      <circle cx="222" cy="84" r="3" fill={C.sky} opacity="0.75" />
      <circle cx="233" cy="90" r="4" fill={C.sky} opacity="0.6" />
      <circle cx="244" cy="95" r="3" fill={C.sky} opacity="0.45" />
      <rect x="152" y="46" width="48" height="10" rx="5" fill={C.ink} />
      <rect x="152" y="92" width="48" height="10" rx="5" fill={C.ink} />
      <g filter={lift}>
        <rect x="146" y="52" width="60" height="44" rx="12" fill="#fff" />
      </g>
      <circle cx="166" cy="74" r="10" fill={C.pale} />
      <circle cx="166" cy="74" r="5" fill={C.mid} />
      <circle cx="192" cy="74" r="6" fill={C.navy} />
      <circle cx="192" cy="74" r="2.4" fill={C.sky} />
    </Art>
  );
}

function ChemicalTrace() {
  const bars: [number, number][] = [
    [0, 3],
    [5, 2],
    [9, 4],
    [15, 2],
    [19, 5],
    [26, 2],
    [30, 4],
    [36, 3],
    [41, 3],
    [46, 2],
  ];
  return (
    <Art>
      <rect x="78" y="38" width="48" height="20" rx="7" fill={C.ink} />
      <g filter={lift}>
        <rect x="60" y="50" width="84" height="112" rx="16" fill="#fff" />
      </g>
      <path d="M60 78 V66 a16 16 0 0 1 16 -16 h52 a16 16 0 0 1 16 16 v12Z" fill={C.navy} />
      <rect x="72" y="92" width="60" height="50" rx="8" fill={C.mist} />
      {bars.map(([dx, w]) => (
        <rect key={dx} x={78 + dx} y="101" width={w} height="26" fill={C.ink} />
      ))}
      <Bar x={78} y={132} w={32} h={4} fill={C.light} />
      <path d="M68 114 H136" stroke={C.red} strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M156 106 H192"
        stroke={C.sky}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 8"
      />
      <path d="M190 99 l9 7 l-9 7Z" fill={C.sky} />
      <g filter={lift}>
        <rect x="208" y="46" width="104" height="116" rx="16" fill="#fff" />
      </g>
      <text x="224" y="74" fontSize="14.5" fontWeight="750" fill={C.ink}>
        MCM
      </text>
      <circle cx="294" cy="69" r="5" fill={C.green} />
      {[96, 118, 140].map((y, i) => (
        <g key={y}>
          <circle cx="231" cy={y} r="7.5" fill={i < 2 ? C.sky : C.pale} />
          {i < 2 && (
            <path
              d={`M227.4 ${y} l2.6 2.8 l4.6 -5.4`}
              fill="none"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <Bar x={246} y={y - 3} w={[50, 38, 44][i]} />
        </g>
      ))}
    </Art>
  );
}

function Storefront() {
  const tile = (x: number) => (
    <g key={x}>
      <rect x={x} y="68" width="60" height="58" rx="10" fill={C.mist} />
      <Bar x={x + 2} y={134} w={38} h={5} fill={C.ink} />
      <Bar x={x + 2} y={145} w={24} h={5} />
    </g>
  );
  return (
    <Art>
      <g filter={lift}>
        <rect x="56" y="26" width="248" height="146" rx="18" fill="#fff" />
      </g>
      <circle cx="76" cy="45" r="3.6" fill={C.pale} />
      <circle cx="88" cy="45" r="3.6" fill={C.pale} />
      <circle cx="100" cy="45" r="3.6" fill={C.pale} />
      <Bar x={214} y={42} w={22} h={5} />
      <Bar x={242} y={42} w={22} h={5} />
      <circle cx="282" cy="45" r="6" fill="none" stroke={C.light} strokeWidth="2.5" />
      {[76, 150, 224].map(tile)}
      <rect x="86" y="94" width="40" height="16" rx="6" fill={C.sky} />
      <rect x="82" y="86" width="48" height="14" rx="7" fill={C.mid} />
      <path d="M90 110 v6 M122 110 v6" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M180 82 L170 100 H190Z" fill={C.gold} />
      <path d="M180 100 V116 M172 116 H188" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <rect x="242" y="96" width="24" height="12" rx="5" fill={C.navy} />
      <rect x="244" y="82" width="20" height="18" rx="6" fill={C.light} />
      <path d="M246 108 v8 M262 108 v8" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <g filter={lift}>
        <rect x="236" y="134" width="88" height="46" rx="14" fill={C.navy} />
      </g>
      <text x="250" y="165" fontSize="24" fontWeight="750" fill={C.gold}>
        %
      </text>
      <Bar x={276} y={150} w={34} h={5} fill="#fff" opacity={0.9} />
      <Bar x={276} y={162} w={22} h={5} fill="#fff" opacity={0.55} />
    </Art>
  );
}

function SmartWatering() {
  return (
    <Art>
      <path
        d="M112 28 H150 a10 10 0 0 1 10 10 V46"
        fill="none"
        stroke={C.ink}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d={DROP} transform="translate(160 64)" fill={C.sky} />
      <path d={DROP} transform="translate(148 82) scale(0.8)" fill={C.sky} opacity="0.7" />
      <path d={DROP} transform="translate(170 86) scale(0.7)" fill={C.sky} opacity="0.55" />
      <path
        d="M124 124 C124 104 122 96 124 82"
        fill="none"
        stroke={C.green}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M124 100 C104 100 94 90 92 74 C112 74 122 84 124 100Z" fill={C.green} />
      <path d="M124 90 C140 90 150 82 152 66 C136 66 126 76 124 90Z" fill="#8fdcc2" />
      <g filter={lift}>
        <path d="M84 122 H164 L156 172 a8 8 0 0 1 -8 7 H100 a8 8 0 0 1 -8 -7Z" fill="#fff" />
      </g>
      <rect x="78" y="114" width="92" height="16" rx="8" fill={C.navy} />
      <rect x="142" y="100" width="8" height="34" rx="4" fill={C.gold} />
      <path
        d="M178 132 C194 132 196 104 214 104"
        fill="none"
        stroke={C.sky}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 8"
      />
      <g filter={lift}>
        <rect x="216" y="50" width="104" height="110" rx="16" fill="#fff" />
      </g>
      <path
        d="M240 110 A28 28 0 0 1 296 110"
        fill="none"
        stroke={C.pale}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M240 110 A28 28 0 0 1 282 86"
        fill="none"
        stroke={C.sky}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path d={DROP} transform="translate(268 104) scale(0.9)" fill={C.sky} />
      <Bar x={234} y={128} w={68} h={6} fill={C.ink} />
      <Bar x={234} y={142} w={44} />
    </Art>
  );
}

function Notebook() {
  return (
    <Art>
      <rect
        x="118"
        y="26"
        width="150"
        height="158"
        rx="12"
        fill={C.pale}
        transform="rotate(6 190 104)"
      />
      <g transform="rotate(-4 180 100)">
        <g filter={lift}>
          <rect x="104" y="20" width="150" height="160" rx="12" fill="#fff" />
        </g>
        {[60, 86, 112, 138, 164].map((y) => (
          <Bar key={y} x={120} y={y} w={118} h={2} fill={C.mist} />
        ))}
        <path
          d="M122 72 c10 -22 20 22 32 0 s20 22 32 0 s18 18 28 -4"
          fill="none"
          stroke={C.sky}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M122 124 c8 -16 16 16 26 0 s16 14 24 0"
          fill="none"
          stroke={C.ink}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect
          x="186"
          y="104"
          width="48"
          height="36"
          rx="8"
          fill="none"
          stroke={C.light}
          strokeWidth="3"
          strokeDasharray="5 6"
        />
      </g>
      <g transform="rotate(38 262 128)">
        <rect x="254" y="72" width="16" height="88" rx="8" fill={C.navy} />
        <rect x="254" y="88" width="16" height="6" fill={C.sky} />
        <path d="M255 158 L269 158 L262 178Z" fill={C.sky} />
      </g>
    </Art>
  );
}

function FoodReview() {
  return (
    <Art>
      <path
        d="M52 168 C40 110 92 44 180 36 S300 58 312 44"
        fill="none"
        stroke={C.light}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 10"
      />
      <g filter={lift}>
        <rect x="88" y="52" width="184" height="104" rx="18" fill="#fff" />
      </g>
      <circle cx="134" cy="104" r="28" fill={C.mist} />
      <circle cx="134" cy="104" r="18" fill="#fff" stroke={C.pale} strokeWidth="2" />
      <circle cx="129" cy="100" r="6" fill={C.gold} />
      <circle cx="139" cy="108" r="5" fill={C.mid} />
      <Bar x={178} y={80} w={76} h={9} fill={C.ink} />
      <Bar x={178} y={98} w={54} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={STAR}
          transform={`translate(${186 + i * 17} 128)`}
          fill={i < 4 ? C.gold : C.pale}
        />
      ))}
      <g transform="translate(276 48) scale(1.25)">
        <path d={PIN} fill={C.sky} />
        <circle cy="-3" r="4.5" fill="#fff" />
      </g>
      <g transform="translate(80 152)">
        <path d={PIN} fill={C.navy} />
        <circle cy="-3" r="4.5" fill="#fff" />
      </g>
    </Art>
  );
}

function CalorieRing() {
  return (
    <Art>
      <circle cx="122" cy="100" r="46" fill="none" stroke={C.pale} strokeWidth="14" />
      <circle
        cx="122"
        cy="100"
        r="46"
        fill="none"
        stroke={C.sky}
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray="196 289"
        transform="rotate(-90 122 100)"
      />
      <text
        x="122"
        y="106"
        textAnchor="middle"
        fontSize="17"
        fontWeight="700"
        fill={C.ink}
      >
        kcal
      </text>
      <rect x="204" y="46" width="118" height="42" rx="17" fill={C.sky} />
      <path d="M306 84 l14 12 l-4 -16Z" fill={C.sky} />
      <Bar x={220} y={59} w={84} fill="#fff" opacity={0.95} />
      <Bar x={220} y={71} w={54} fill="#fff" opacity={0.7} />
      <g filter={lift}>
        <rect x="192" y="104" width="130" height="58" rx="17" fill="#fff" />
      </g>
      <Bar x={208} y={118} w={96} />
      <Bar x={208} y={131} w={70} />
      <Bar x={208} y={144} w={46} h={8} fill={C.mid} />
    </Art>
  );
}

function PipelineBoard() {
  const card = (x: number, y: number, h: number, hot = false) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="62" height={h} rx="8" fill={hot ? C.sky : C.mist} />
      <Bar x={x + 9} y={y + 9} w={hot ? 38 : 32} h={5} fill={hot ? "#fff" : C.light} />
      <circle cx={x + 51} cy={y + h - 9} r="4.5" fill={hot ? "#fff" : C.light} />
    </g>
  );
  return (
    <Art>
      <g filter={lift}>
        <rect x="56" y="30" width="248" height="140" rx="18" fill="#fff" />
      </g>
      {[72, 149, 226].map((x, i) => (
        <Bar key={x} x={x} y={47} w={[34, 44, 28][i]} h={7} fill={C.ink} />
      ))}
      {card(72, 64, 30)}
      {card(72, 100, 30)}
      {card(72, 136, 22)}
      {card(149, 64, 30, true)}
      {card(149, 100, 30)}
      {card(226, 64, 30)}
      <rect
        x="226"
        y="100"
        width="62"
        height="30"
        rx="8"
        fill="none"
        stroke={C.pale}
        strokeWidth="2"
        strokeDasharray="5 5"
      />
    </Art>
  );
}

function StockChart() {
  const points = "70,136 100,118 128,126 158,96 188,104 220,74 252,84 290,56";
  return (
    <Art>
      <g filter={lift}>
        <rect x="50" y="30" width="260" height="140" rx="18" fill="#fff" />
      </g>
      {[66, 100, 134].map((y) => (
        <path key={y} d={`M70 ${y} H290`} stroke={C.mist} strokeWidth="2" />
      ))}
      <path d={`M${points.replace(/ /g, " L")} L290 152 L70 152Z`} fill={C.sky} opacity="0.12" />
      <polyline
        points={points}
        fill="none"
        stroke={C.sky}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M70 142 C120 130 160 114 200 100 S260 78 290 72"
        fill="none"
        stroke={C.navy}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 7"
      />
      <circle cx="290" cy="56" r="6" fill="#fff" stroke={C.sky} strokeWidth="3.5" />
    </Art>
  );
}

function ShuttleRoute() {
  return (
    <Art>
      <path
        d="M40 150 C110 196 250 176 326 52"
        fill="none"
        stroke={C.light}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="2 10"
      />
      <path
        d="M40 150 C90 150 96 96 150 96 S220 132 262 100 S300 56 326 52"
        fill="none"
        stroke={C.mid}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="28" cy="126" r="4.5" fill={C.sky} />
      <circle cx="140" cy="72" r="4.5" fill={C.sky} />
      <circle cx="153" cy="70" r="4.5" fill={C.light} />
      <circle cx="274" cy="78" r="4.5" fill={C.sky} />
      {[
        [40, 150],
        [150, 96],
        [262, 100],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="8" fill="#fff" stroke={C.sky} strokeWidth="4" />
      ))}
      <circle cx="326" cy="52" r="9" fill={C.navy} />
      <circle cx="326" cy="52" r="3.5" fill="#fff" />
      <g transform="rotate(24 210 111)" filter={lift}>
        <rect x="186" y="96" width="48" height="30" rx="10" fill={C.navy} />
        <rect x="193" y="102" width="14" height="18" rx="4" fill={C.light} />
        <rect x="212" y="102" width="14" height="18" rx="4" fill={C.light} />
      </g>
    </Art>
  );
}

function HuffmanTree() {
  const leaves: [number, number, string, string][] = [
    [88, 150, "A", C.sky],
    [160, 150, "B", C.navy],
    [204, 150, "C", C.mid],
    [272, 150, "D", C.blue],
  ];
  return (
    <Art>
      <path
        d="M180 40 L124 94 M180 40 L236 94 M124 94 L88 150 M124 94 L160 150 M236 94 L204 150 M236 94 L272 150"
        fill="none"
        stroke={C.light}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {[
        [144, 60, "0"],
        [216, 60, "1"],
        [96, 118, "0"],
        [152, 118, "1"],
        [210, 118, "0"],
        [264, 118, "1"],
      ].map(([x, y, bit]) => (
        <text
          key={`${x}-${y}`}
          x={x}
          y={y}
          textAnchor="middle"
          fontSize="12"
          fontWeight="650"
          fill={C.muted}
        >
          {bit}
        </text>
      ))}
      {[
        [180, 40],
        [124, 94],
        [236, 94],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} filter={lift}>
          <circle cx={x} cy={y} r="15" fill="#fff" stroke={C.light} strokeWidth="3" />
        </g>
      ))}
      {leaves.map(([x, y, letter, fill]) => (
        <g key={letter}>
          <circle cx={x} cy={y} r="16" fill={fill} />
          <text
            x={x}
            y={y + 5}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#fff"
          >
            {letter}
          </text>
        </g>
      ))}
    </Art>
  );
}

function CloudStack() {
  const xs = [58, 139, 221, 302];
  const labels = ["Browser", "ALB", "EKS", "RDS"];
  return (
    <Art>
      <rect
        x="178"
        y="46"
        width="168"
        height="118"
        rx="18"
        fill="none"
        stroke={C.light}
        strokeWidth="2.5"
        strokeDasharray="5 7"
      />
      {xs.slice(0, 3).map((x) => (
        <g key={x}>
          <path
            d={`M${x + 30} 92 H${x + 49}`}
            stroke={C.sky}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d={`M${x + 46} 86 l7 6 l-7 6Z`} fill={C.sky} />
        </g>
      ))}
      {xs.map((x, i) => (
        <g key={x}>
          <g filter={lift}>
            <rect x={x - 27} y="65" width="54" height="54" rx="15" fill="#fff" />
          </g>
          <text
            x={x}
            y="142"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="650"
            fill={C.muted}
          >
            {labels[i]}
          </text>
        </g>
      ))}
      <g fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinejoin="round">
        <rect x="43" y="81" width="30" height="22" rx="5" />
        <path d="M43 88 H73" />
      </g>
      <g fill="none" stroke={C.sky} strokeWidth="2.6" strokeLinecap="round">
        <path d="M127 92 H137 M137 92 L151 82 M137 92 H151 M137 92 L151 102" />
      </g>
      <circle cx="127" cy="92" r="3.6" fill={C.sky} />
      <path
        d="M221 78 L233 85 V99 L221 106 L209 99 V85Z"
        fill="none"
        stroke={C.sky}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="221" cy="92" r="4" fill={C.sky} />
      <g fill="none" stroke={C.navy} strokeWidth="2.6">
        <path d="M290 84 a12 5 0 0 0 24 0 a12 5 0 0 0 -24 0 v16 a12 5 0 0 0 24 0 v-16" />
        <path d="M290 92 a12 5 0 0 0 24 0" />
      </g>
    </Art>
  );
}

function DentalChat() {
  return (
    <Art>
      <g filter={lift}>
        <rect x="100" y="14" width="160" height="172" rx="22" fill="#fff" />
      </g>
      <circle cx="128" cy="42" r="14" fill={C.sky} />
      <path d={TOOTH} transform="translate(128 42.5) scale(0.78)" fill="#fff" />
      <Bar x={150} y={34} w={60} h={8} fill={C.ink} />
      <circle cx="153" cy="52" r="3" fill={C.green} />
      <Bar x={160} y={49} w={30} h={5} />
      <path d="M100 66 H260" stroke={C.mist} strokeWidth="2" />
      <rect x="114" y="78" width="96" height="28" rx="14" fill={C.mist} />
      <Bar x={127} y={89} w={70} h={5} fill={C.light} />
      <rect x="150" y="114" width="96" height="28" rx="14" fill={C.sky} />
      <Bar x={163} y={125} w={70} h={5} fill="#fff" opacity={0.95} />
      <rect x="114" y="150" width="62" height="26" rx="13" fill={C.mist} />
      <circle cx="133" cy="163" r="3.2" fill={C.light} />
      <circle cx="145" cy="163" r="3.2" fill={C.mid} />
      <circle cx="157" cy="163" r="3.2" fill={C.light} />
    </Art>
  );
}

function LinkedNodes() {
  const xs = [34, 114, 194, 274];
  const fills = [C.sky, C.mid, C.navy, C.light];
  return (
    <Art>
      <text x="36" y="98" fontSize="11.5" fontWeight="650" fill={C.muted}>
        head
      </text>
      {xs.slice(0, 3).map((x) => (
        <g key={x}>
          <path
            d={`M${x + 44} 126 H${x + 70}`}
            stroke={C.sky}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d={`M${x + 68} 120 l8 6 l-8 6Z`} fill={C.sky} />
        </g>
      ))}
      {xs.map((x, i) => (
        <g key={x}>
          <g filter={lift}>
            <rect x={x} y="106" width="54" height="40" rx="11" fill="#fff" />
          </g>
          <path d={`M${x + 35} 112 V140`} stroke={C.mist} strokeWidth="2" />
          <rect x={x + 9} y="117" width="18" height="18" rx="5" fill={fills[i]} />
          <circle cx={x + 44.5} cy="126" r="4" fill={C.navy} />
        </g>
      ))}
      <rect
        x="154"
        y="36"
        width="54"
        height="40"
        rx="11"
        fill="#f2f8fe"
        stroke={C.sky}
        strokeWidth="2.5"
        strokeDasharray="5 5"
      />
      <rect x="163" y="47" width="18" height="18" rx="5" fill={C.gold} />
      <circle cx="198.5" cy="56" r="4" fill={C.sky} />
      <path
        d="M158 104 C150 86 152 74 160 68 M204 70 C214 78 220 90 220 102"
        fill="none"
        stroke={C.sky}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="3 6"
      />
    </Art>
  );
}

const drawings = {
  "ceg-robot": SprayRobot,
  "micron-mcm": ChemicalTrace,
  rooma: Storefront,
  "smart-watering": SmartWatering,
  badnotes: Notebook,
  "makan-where": FoodReview,
  "calorie-chat": CalorieRing,
  "hi-management": PipelineBoard,
  "stock-market-trends": StockChart,
  "shuttle-planner": ShuttleRoute,
  huffman: HuffmanTree,
  "nextlab-devops": CloudStack,
  teethq: DentalChat,
  "fast-linked-list": LinkedNodes,
} as const;

export type DrawingId = keyof typeof drawings;

export const isDrawing = (id: string): id is DrawingId => id in drawings;

// Four surface tones from the existing palette, so neighbours differ slightly.
const tones = ["tone-sky", "tone-mist", "tone-ice", "tone-haze"] as const;

export function drawingTone(id: DrawingId) {
  return tones[Object.keys(drawings).indexOf(id) % tones.length];
}

export function ProjectDrawing({ id }: { id: DrawingId }) {
  const Drawing = drawings[id];
  return <Drawing />;
}
