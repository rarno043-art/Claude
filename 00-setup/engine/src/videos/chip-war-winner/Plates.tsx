// chip-war-winner painted plates (rendered ONCE to PNG at 1.6x). Canvas 2400x1400; world x = px - 240, world y = py - 160.
import React from "react";
import { AbsoluteFill, random } from "remotion";
const OX = 240, OY = 160; const INK = "#130e14"; const r = (k: string) => random(k);
const W = (children: React.ReactNode) => <AbsoluteFill><svg width={2400} height={1400}><g transform={`translate(${OX},${OY})`}>{children}</g></svg></AbsoluteFill>;
const FULL = { x: -OX, y: -OY, width: 2400, height: 1400 };
const plasterDefs = (id: string, a = 0.14) => <filter id={id} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="5" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues={`0 ${a}`} /></feComponentTransfer><feComposite in2="SourceGraphic" operator="in" /></filter>;

// ---------- ARIZONA: desert dusk, Fab 1 (running), Fab 2 (under construction) ----------
export const CwPlateArizona: React.FC = () => W(<>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1b1446" /><stop offset="45%" stopColor="#6a2a6e" /><stop offset="75%" stopColor="#e2643c" /><stop offset="100%" stopColor="#ffb45a" /></linearGradient>
    <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#b8603a" /><stop offset="100%" stopColor="#4a1f24" /></linearGradient>
    <linearGradient id="fab" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f1ecf4" /><stop offset="100%" stopColor="#a7a0bf" /></linearGradient>
    <radialGradient id="sun"><stop offset="0%" stopColor="#fff1c4" /><stop offset="30%" stopColor="#ffd27a" stopOpacity="0.8" /><stop offset="100%" stopColor="#ff9a4a" stopOpacity="0" /></radialGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="9" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues="0 0.18" /></feComponentTransfer><feComposite in2="SourceGraphic" operator="in" /></filter>
    <filter id="b6"><feGaussianBlur stdDeviation="6" /></filter><filter id="b20"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
  <rect {...FULL} fill="url(#sky)" />
  {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={-200 + r(`as${i}`) * 2300} cy={-140 + r(`ay${i}`) * 300} r={0.7 + r(`ar${i}`) * 1.4} fill="#fff" opacity={0.25 + r(`ao${i}`) * 0.5} />)}
  <circle cx={1560} cy={560} r={260} fill="url(#sun)" /><circle cx={1560} cy={560} r={60} fill="#fff3cf" opacity={0.95} />
  {/* mesas */}
  <path d="M-240,600 L-60,600 L-20,520 L180,516 L220,600 L520,610 L560,560 L760,556 L800,612 L1300,620 L1340,540 L1560,534 L1600,612 L2160,620 L2160,1240 L-240,1240Z" fill="#5a2348" opacity={0.85} />
  <path d="M-240,660 Q300,630 700,650 T1500,655 T2160,650 L2160,1240 L-240,1240Z" fill="url(#sand)" />
  <rect x={-240} y={640} width={2400} height={600} fill="#fff" filter="url(#grain)" opacity={0.5} />
  {/* FAB 1 (running, lit) */}
  <g>
    <rect x={240} y={430} width={740} height={250} fill="url(#fab)" stroke={INK} strokeWidth={6} />
    <rect x={300} y={360} width={420} height={80} fill="#d9d3e6" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={330 + i * 95} y={330} width={60} height={34} fill="#b7b0c8" stroke={INK} strokeWidth={4} />)}
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={262 + i * 59} y={470} width={44} height={28} fill="#ffd98a" opacity={0.85} stroke={INK} strokeWidth={2} />)}
    {Array.from({ length: 12 }, (_, i) => <rect key={`b${i}`} x={262 + i * 59} y={530} width={44} height={28} fill={i % 3 ? "#ffd98a" : "#6d6a8a"} opacity={0.8} stroke={INK} strokeWidth={2} />)}
    <rect x={560} y={600} width={120} height={80} fill="#2b2442" stroke={INK} strokeWidth={5} /><rect x={572} y={612} width={96} height={56} fill="#ffe2a0" opacity={0.6} />
    <rect x={240} y={430} width={740} height={22} fill="#7a7396" />
    {[880, 930].map((x) => <g key={x}><rect x={x} y={300} width={26} height={130} fill="#cfc9dc" stroke={INK} strokeWidth={4} /><ellipse cx={x + 13} cy={292} rx={22} ry={8} fill="#fff" opacity={0.5} filter="url(#b6)" /></g>)}
    <rect x={240} y={680} width={740} height={14} fill="#000" opacity={0.35} filter="url(#b6)" />
  </g>
  {/* FAB 2 (construction: frame, scaffold, crane) */}
  <g>
    <rect x={1150} y={470} width={600} height={210} fill="#6d5a7a" opacity={0.55} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={1150 + i * 75} y1={470} x2={1150 + i * 75} y2={680} stroke="#2a1d33" strokeWidth={8} />)}
    {[470, 540, 610, 680].map((y) => <line key={y} x1={1150} y1={y} x2={1750} y2={y} stroke="#2a1d33" strokeWidth={8} />)}
    {Array.from({ length: 8 }, (_, i) => <line key={`x${i}`} x1={1150 + i * 75} y1={470 + (i % 2) * 70} x2={1225 + i * 75} y2={540 - (i % 2) * 70} stroke="#3d2c47" strokeWidth={4} />)}
    <path d="M1820,680 L1820,220 M1800,680 L1800,220" stroke="#f2b21f" strokeWidth={10} />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={1800} y1={240 + i * 38} x2={1820} y2={258 + i * 38} stroke="#f2b21f" strokeWidth={4} />)}
    <path d="M1590,220 L2060,220" stroke="#f2b21f" strokeWidth={14} /><path d="M1810,220 L1810,170 L1900,220" stroke="#f2b21f" strokeWidth={6} fill="none" />
    <line x1={1640} y1={220} x2={1640} y2={420} stroke="#2a1d33" strokeWidth={3} /><rect x={1615} y={420} width={50} height={30} fill="#f2b21f" stroke={INK} strokeWidth={4} />
    <circle cx={1810} cy={160} r={7} fill="#ff3b30" />
  </g>
  {/* cacti, road, rocks */}
  {[[120, 700, 1], [1050, 720, 0.8], [2000, 730, 1.1], [-120, 760, 1.3]].map(([x, y, k], i) => <g key={i} transform={`translate(${x},${y}) scale(${k})`}><path d="M0,0 L0,-140 Q0,-160 14,-160 Q28,-160 28,-140 L28,0Z M0,-80 L-30,-80 L-30,-120 Q-30,-132 -20,-132 Q-10,-132 -10,-120 L-10,-96 L0,-96 M28,-60 L56,-60 L56,-110 Q56,-122 46,-122 Q36,-122 36,-110 L36,-76 L28,-76" fill="#2d4a2a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>)}
  <path d="M640,1240 L860,700 L940,700 L1260,1240Z" fill="#2b1a26" /><path d="M900,720 L905,760 M912,820 L920,880 M930,960 L944,1060 M960,1140 L974,1240" stroke="#ffd27a" strokeWidth={8} />
  <ellipse cx={1560} cy={600} rx={700} ry={70} fill="#ffb45a" opacity={0.25} filter="url(#b20)" />
</>);

// ---------- ASML-style lithography hall: one giant machine, cool violet cleanroom ----------
export const CwPlateHall: React.FC = () => W(<>
  <defs>
    <linearGradient id="hwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1a1640" /><stop offset="100%" stopColor="#2c2560" /></linearGradient>
    <linearGradient id="hfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a3478" /><stop offset="100%" stopColor="#120f2a" /></linearGradient>
    <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f4f3fb" /><stop offset="100%" stopColor="#b9b6d4" /></linearGradient>
    <linearGradient id="panelS" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#9b97bd" /><stop offset="100%" stopColor="#6d6992" /></linearGradient>
    {plasterDefs("hpl", 0.1)}<filter id="hb8"><feGaussianBlur stdDeviation="8" /></filter><filter id="hb30"><feGaussianBlur stdDeviation="30" /></filter>
  </defs>
  <rect {...FULL} fill="url(#hwall)" /><rect {...FULL} fill="#fff" filter="url(#hpl)" />
  {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={-200 + i * 280} y={-160} width={14} height={800} fill="#0f0c26" opacity={0.6} /><rect x={-150 + i * 280} y={40} width={180} height={18} rx={9} fill="#e9e6ff" opacity={0.85} /><ellipse cx={-60 + i * 280} cy={60} rx={160} ry={40} fill="#c9c2ff" opacity={0.18} filter="url(#hb30)" /></g>)}
  <path d="M-240,700 L2160,700 L2160,1240 L-240,1240Z" fill="url(#hfloor)" />
  {Array.from({ length: 16 }, (_, i) => <line key={i} x1={960 + (i - 8) * 60} y1={700} x2={960 + (i - 8) * 260} y2={1240} stroke="#5a52a8" strokeWidth={2} opacity={0.5} />)}
  {[760, 840, 960, 1120].map((y) => <line key={y} x1={-240} y1={y} x2={2160} y2={y} stroke="#5a52a8" strokeWidth={2} opacity={0.4} />)}
  {/* the machine: body 520..1400 x 300..720 */}
  <g>
    <rect x={500} y={290} width={920} height={430} rx={18} fill="url(#panel)" stroke={INK} strokeWidth={7} />
    <path d="M1420,310 L1520,350 L1520,700 L1420,720Z" fill="url(#panelS)" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 5 }, (_, i) => <line key={i} x1={500 + (i + 1) * 153} y1={300} x2={500 + (i + 1) * 153} y2={712} stroke="#a29ec2" strokeWidth={4} />)}
    <rect x={560} y={360} width={260} height={150} rx={10} fill="#1d1a3c" stroke={INK} strokeWidth={5} />
    <rect x={1080} y={360} width={260} height={150} rx={10} fill="#1d1a3c" stroke={INK} strokeWidth={5} />
    <rect x={880} y={330} width={160} height={300} rx={10} fill="#141230" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <rect key={i} x={560 + i * 90} y={560} width={70} height={110} rx={6} fill="#dedbef" stroke={INK} strokeWidth={4} />)}
    {[0, 1, 2].map((i) => <rect key={`r${i}`} x={1110 + i * 90} y={560} width={70} height={110} rx={6} fill="#dedbef" stroke={INK} strokeWidth={4} />)}
    <path d="M520,260 Q520,230 560,230 L1360,230 Q1400,230 1400,260 L1400,290 L520,290Z" fill="#d8d4ea" stroke={INK} strokeWidth={6} />
    {[620, 760, 1160, 1300].map((x) => <path key={x} d={`M${x},230 L${x},120 Q${x},90 ${x + 40},90 L${x + 120},90`} stroke="#8a86ad" strokeWidth={16} fill="none" />)}
    <rect x={500} y={712} width={920} height={20} fill="#000" opacity={0.4} filter="url(#hb8)" />
    <text x={960} y={280} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#3a3560" letterSpacing={6}>EUV LITHOGRAPHY</text>
  </g>
  {/* floor reflection */}
  <rect x={500} y={740} width={920} height={160} fill="#e8e5ff" opacity={0.08} filter="url(#hb30)" />
  {/* side robots / carts */}
  <g transform="translate(160,600)"><rect x={0} y={0} width={180} height={110} rx={10} fill="#cfcbe6" stroke={INK} strokeWidth={5} /><rect x={20} y={20} width={60} height={40} fill="#47d7ff" opacity={0.6} /><circle cx={30} cy={118} r={14} fill="#2a2648" /><circle cx={150} cy={118} r={14} fill="#2a2648" /></g>
  <g transform="translate(1620,560)"><rect x={0} y={0} width={110} height={160} rx={10} fill="#cfcbe6" stroke={INK} strokeWidth={5} /><rect x={15} y={20} width={80} height={50} fill="#1d1a3c" /><rect x={24} y={30} width={60} height={8} fill="#76ff3a" /></g>
</>);

// ---------- Washington office at night (desk front + Capitol window) ----------
export const CwPlateOffice: React.FC = () => W(<>
  <defs>
    <linearGradient id="owall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2a1f1c" /><stop offset="100%" stopColor="#4a3328" /></linearGradient>
    <linearGradient id="onight" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0a1230" /><stop offset="100%" stopColor="#2a2f6a" /></linearGradient>
    <filter id="owood" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves="4" seed="12" /><feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 1.6 -0.5" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    <radialGradient id="olamp" cx="50%" cy="0%" r="90%"><stop offset="0%" stopColor="#ffcf7a" stopOpacity="0.5" /><stop offset="100%" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient>
    <filter id="ob8"><feGaussianBlur stdDeviation="8" /></filter><filter id="ob24"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
  <rect {...FULL} fill="url(#owall)" />
  {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-240 + i * 250} y={-160} width={230} height={900} fill="none" stroke="#1b1311" strokeWidth={6} opacity={0.6} />)}
  {/* window with Capitol dome */}
  <rect x={1180} y={60} width={620} height={480} fill="url(#onight)" stroke="#1b1311" strokeWidth={22} />
  <g transform="translate(1490,470)" fill="#e8e2f0" opacity={0.9}><rect x={-200} y={-40} width={400} height={60} /><rect x={-120} y={-110} width={240} height={70} /><path d="M-100,-110 Q-100,-230 0,-240 Q100,-230 100,-110Z" /><rect x={-8} y={-290} width={16} height={56} /><circle cx={0} cy={-296} r={10} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-108 + i * 26} y={-104} width={10} height={60} fill="#b8b2c8" />)}</g>
  <ellipse cx={1490} cy={250} rx={240} ry={160} fill="#9fb4ff" opacity={0.15} filter="url(#ob24)" />
  <line x1={1490} y1={60} x2={1490} y2={540} stroke="#1b1311" strokeWidth={12} /><line x1={1180} y1={300} x2={1800} y2={300} stroke="#1b1311" strokeWidth={12} />
  {/* bookcase left */}
  <g transform="translate(-40,40)"><rect x={0} y={0} width={420} height={620} fill="#3b2418" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((row) => <g key={row}><rect x={10} y={140 + row * 150} width={400} height={12} fill="#24150e" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={20 + i * 32} y={140 + row * 150 - 70 - r(`ob${row}${i}`) * 40} width={26} height={70 + r(`ob${row}${i}`) * 40} fill={["#7a2a2a", "#2a4a7a", "#7a6a2a", "#2a6a4a", "#5a2a6a"][(i + row) % 5]} stroke={INK} strokeWidth={2} />)}</g>)}</g>
  {/* flag pole (US flag drawn live in scene) */}
  <ellipse cx={980} cy={720} rx={60} ry={14} fill="#000" opacity={0.4} filter="url(#ob8)" />
  {/* desk */}
  <path d="M200,720 L1760,720 L1790,760 L170,760Z" fill="#6a3f24" stroke={INK} strokeWidth={6} />
  <path d="M200,720 L1760,720 L1790,760 L170,760Z" fill="#fff" filter="url(#owood)" opacity={0.8} />
  <rect x={170} y={760} width={1620} height={480} fill="#3a2214" stroke={INK} strokeWidth={6} />
  <rect x={170} y={760} width={1620} height={480} fill="#fff" filter="url(#owood)" opacity={0.3} />
  {[300, 860, 1420].map((x) => <rect key={x} x={x} y={820} width={360} height={200} rx={10} fill="none" stroke="#1a0e08" strokeWidth={5} />)}
  <g transform="translate(330,560)"><path d="M0,160 L80,160 L70,148 L10,148Z" fill="#2a2a33" stroke={INK} strokeWidth={4} /><path d="M40,148 L40,40" stroke="#c9a14a" strokeWidth={8} /><path d="M-10,40 L90,40 L70,-10 L10,-10Z" fill="#1f5a3a" stroke={INK} strokeWidth={5} /></g>
  <ellipse cx={370} cy={720} rx={260} ry={30} fill="url(#olamp)" />
  <rect x={1380} y={690} width={180} height={30} rx={4} fill="#f2efe6" stroke={INK} strokeWidth={4} /><rect x={1390} y={672} width={170} height={22} rx={3} fill="#e8e3d6" stroke={INK} strokeWidth={3} />
</>);

// ---------- keynote stage (screen area 520..1400 x 120..620 filled live) ----------
export const CwPlateStage: React.FC = () => W(<>
  <defs>
    <linearGradient id="sfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1d2a1c" /><stop offset="100%" stopColor="#070a07" /></linearGradient>
    <radialGradient id="sspot" cx="50%" cy="0%" r="100%"><stop offset="0%" stopColor="#d9ffd0" stopOpacity="0.4" /><stop offset="100%" stopColor="#d9ffd0" stopOpacity="0" /></radialGradient>
    <filter id="sb20"><feGaussianBlur stdDeviation="20" /></filter><filter id="sb6"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
  <rect {...FULL} fill="#050806" />
  {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-240 + i * 180} y={-160} width={8} height={900} fill="#0f1a10" />)}
  <rect x={500} y={100} width={920} height={540} rx={12} fill="#0b120b" stroke="#1c2b1c" strokeWidth={14} />
  <rect x={480} y={80} width={960} height={580} rx={18} fill="none" stroke="#76ff3a" strokeWidth={4} opacity={0.35} filter="url(#sb6)" />
  <path d="M-240,700 L2160,700 L2160,1240 L-240,1240Z" fill="url(#sfloor)" />
  <path d="M120,700 L1800,700 L1900,760 L20,760Z" fill="#141c13" stroke="#76ff3a" strokeWidth={3} opacity={0.9} />
  <rect x={20} y={760} width={1880} height={30} fill="#0a0f0a" /><rect x={20} y={758} width={1880} height={4} fill="#76ff3a" opacity={0.8} />
  <ellipse cx={960} cy={730} rx={420} ry={40} fill="#c9ffb8" opacity={0.18} filter="url(#sb20)" />
  <polygon points="860,-160 1060,-160 1360,740 560,740" fill="url(#sspot)" opacity={0.55} />
</>);
export const CwPlateCrowd: React.FC = () => W(<>
  <defs><filter id="cb"><feGaussianBlur stdDeviation="5" /></filter></defs>
  <g filter="url(#cb)">{Array.from({ length: 26 }, (_, i) => { const x = -200 + i * 92 + r(`cx${i}`) * 30, y = 1060 + r(`cy${i}`) * 50, k = 0.9 + r(`ck${i}`) * 0.35;
    return <g key={i} transform={`translate(${x},${y}) scale(${k})`}><ellipse cx={0} cy={0} rx={44} ry={50} fill="#020302" /><path d="M-90,180 Q-80,60 0,50 Q80,60 90,180Z" fill="#020302" />{r(`ph${i}`) > 0.82 && <rect x={30} y={-40} width={28} height={46} rx={4} fill="#c9f7ff" opacity={0.9} />}</g>; })}</g>
</>);

// ---------- border checkpoint at night ----------
export const CwPlateBorder: React.FC = () => W(<>
  <defs>
    <linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#060a1f" /><stop offset="100%" stopColor="#1d2350" /></linearGradient>
    <linearGradient id="bground" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#23263d" /><stop offset="100%" stopColor="#0b0c16" /></linearGradient>
    <radialGradient id="bl" cx="50%" cy="0%" r="100%"><stop offset="0%" stopColor="#ffe9b0" stopOpacity="0.55" /><stop offset="100%" stopColor="#ffe9b0" stopOpacity="0" /></radialGradient>
    <filter id="bb10"><feGaussianBlur stdDeviation="10" /></filter><filter id="bb4"><feGaussianBlur stdDeviation="4" /></filter>
  </defs>
  <rect {...FULL} fill="url(#bsky)" />
  {Array.from({ length: 40 }, (_, i) => { const x = -240 + i * 62, h = 120 + r(`bh${i}`) * 260; return <g key={i} filter="url(#bb4)"><rect x={x} y={520 - h} width={56} height={h + 40} fill="#11142e" />{Array.from({ length: 10 }, (_, j) => r(`bw${i}${j}`) > 0.55 ? <rect key={j} x={x + 8 + (j % 3) * 16} y={530 - h + Math.floor(j / 3) * 34} width={8} height={12} fill="#ffc266" opacity={0.6} /> : null)}</g>; })}
  <path d="M-240,560 L2160,560 L2160,1240 L-240,1240Z" fill="url(#bground)" />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-240 + i * 220} y={880} width={120} height={14} fill="#f2f2f2" opacity={0.5} />)}
  {/* canopy */}
  <path d="M100,250 L1820,250 L1860,300 L60,300Z" fill="#c9ccd9" stroke={INK} strokeWidth={6} /><rect x={60} y={300} width={1800} height={30} fill="#3b3f58" stroke={INK} strokeWidth={5} />
  {[200, 700, 1220, 1720].map((x) => <g key={x}><rect x={x} y={330} width={24} height={400} fill="#555a76" stroke={INK} strokeWidth={4} /><polygon points={`${x - 150},330 ${x + 174},330 ${x + 220},700 ${x - 196},700`} fill="url(#bl)" opacity={0.35} /></g>)}
  {[320, 830, 1350].map((x) => <rect key={x} x={x} y={300} width={220} height={8} fill="#fff3c8" />)}
  {/* booth */}
  <g transform="translate(260,430)"><rect x={0} y={0} width={300} height={300} fill="#e0e2ec" stroke={INK} strokeWidth={6} /><rect x={30} y={40} width={240} height={120} fill="#7fb8ff" opacity={0.6} stroke={INK} strokeWidth={4} /><rect x={-20} y={-20} width={340} height={30} fill="#3b3f58" stroke={INK} strokeWidth={5} /></g>
  {/* sign */}
  <g transform="translate(960,150)"><rect x={-300} y={-60} width={600} height={110} rx={10} fill="#1b2a52" stroke={INK} strokeWidth={6} /><text x={0} y={18} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#fff" letterSpacing={6}>CUSTOMS</text></g>
  {/* barrier post (arm drawn live) */}
  <rect x={1060} y={600} width={60} height={140} fill="#ffcf3a" stroke={INK} strokeWidth={5} /><rect x={1060} y={640} width={60} height={24} fill="#1a1a1a" />
</>);
