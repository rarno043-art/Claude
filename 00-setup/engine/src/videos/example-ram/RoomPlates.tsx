// Gamer-room background plates. Rendered ONCE to high-res transparent PNGs (heavy detail is free at video time).
// Plate canvas = 2400x1400; world x = px - 240, world y = py - 160 (margin for parallax/camera).
import React from "react";
import { AbsoluteFill, random } from "remotion";
const OX = 240, OY = 160;
const W = (children: React.ReactNode) => <AbsoluteFill><svg width={2400} height={1400}><g transform={`translate(${OX},${OY})`}>{children}</g></svg></AbsoluteFill>;
const INK = "#130e14";
const r = (k: string) => random(k);

// ---------- far: night city through the window ----------
export const PlateCity: React.FC = () => W(<>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#060a24" /><stop offset="55%" stopColor="#1d1650" /><stop offset="85%" stopColor="#4b2160" /><stop offset="100%" stopColor="#8a3a5c" /></linearGradient>
    <radialGradient id="moon"><stop offset="0%" stopColor="#fff7e0" /><stop offset="35%" stopColor="#ffe9b0" stopOpacity="0.6" /><stop offset="100%" stopColor="#ffe9b0" stopOpacity="0" /></radialGradient>
    <filter id="haze"><feGaussianBlur stdDeviation="14" /></filter><filter id="bk"><feGaussianBlur stdDeviation="7" /></filter><filter id="soft"><feGaussianBlur stdDeviation="1.2" /></filter>
  </defs>
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#sky)" />
  {Array.from({ length: 140 }, (_, i) => <circle key={i} cx={-200 + r(`st${i}`) * 1400} cy={-140 + r(`sy${i}`) * 420} r={0.6 + r(`sr${i}`) * 1.4} fill="#fff" opacity={0.3 + r(`so${i}`) * 0.6} />)}
  <circle cx={600} cy={190} r={150} fill="url(#moon)" /><circle cx={600} cy={190} r={34} fill="#fff4d6" />
  {[0, 1, 2].map((layer) => { const base = [470, 520, 580][layer], col = ["#211f4d", "#17163a", "#0d0c24"][layer], n = [26, 18, 12][layer];
    return <g key={layer} filter={layer === 0 ? "url(#soft)" : undefined}>{Array.from({ length: n }, (_, i) => { const w = [40, 60, 90][layer] + r(`bw${layer}${i}`) * [40, 70, 90][layer]; const x = -260 + i * (1500 / n) + r(`bx${layer}${i}`) * 30; const h = [120, 180, 240][layer] + r(`bh${layer}${i}`) * [200, 260, 300][layer]; const top = base - h;
      const cols = Math.max(2, Math.floor(w / [10, 13, 17][layer])), rows = Math.floor(h / [12, 16, 22][layer]);
      return <g key={i}><rect x={x} y={top} width={w} height={h + 400} fill={col} />
        {r(`ant${layer}${i}`) > 0.7 && <><line x1={x + w / 2} y1={top} x2={x + w / 2} y2={top - 40} stroke={col} strokeWidth={4} /><circle cx={x + w / 2} cy={top - 42} r={4} fill="#ff3b3b" /></>}
        {Array.from({ length: cols * rows }, (_, j) => { const cx = j % cols, cy = Math.floor(j / cols); const on = r(`w${layer}${i}${j}`) > [0.55, 0.62, 0.7][layer]; if (!on) return null;
          const c = r(`wc${layer}${i}${j}`) > 0.75 ? "#9fd8ff" : r(`wc2${layer}${i}${j}`) > 0.5 ? "#ffd27a" : "#ffb35c";
          return <rect key={j} x={x + 4 + cx * (w - 8) / cols} y={top + 8 + cy * [12, 16, 22][layer]} width={(w - 8) / cols * 0.55} height={[6, 8, 11][layer]} fill={c} opacity={[0.45, 0.7, 0.85][layer]} />; })}
      </g>; })}</g>; })}
  <g filter="url(#bk)">{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-160 + r(`bo${i}`) * 1300} cy={520 + r(`boy${i}`) * 260} r={8 + r(`bor${i}`) * 18} fill={["#ffb347", "#ff6fae", "#7fd3ff", "#ffe08a", "#ff5a5a"][i % 5]} opacity={0.5} />)}</g>
  <rect x={-OX} y={560} width={2400} height={300} fill="#ff6a8a" opacity={0.12} filter="url(#haze)" />
  <g fontFamily="Montserrat" fontWeight={900}><text x={140} y={360} fontSize={34} fill="#ff4fa3" opacity={0.9} style={{ filter: "drop-shadow(0 0 10px #ff4fa3)" }}>HOTEL</text><text x={980} y={420} fontSize={26} fill="#47d7ff" style={{ filter: "drop-shadow(0 0 8px #47d7ff)" }}>24/7</text></g>
</>);

// ---------- wall with window opening, shelf, acoustic panels ----------
export const PlateWall: React.FC = () => W(<>
  <defs>
    <filter id="plaster" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="4" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues="0 0.16" /></feComponentTransfer><feComposite in2="SourceGraphic" operator="in" /></filter>
    <radialGradient id="wallg" cx="62%" cy="38%" r="75%"><stop offset="0%" stopColor="#3d2c6e" /><stop offset="55%" stopColor="#21184a" /><stop offset="100%" stopColor="#0d0920" /></radialGradient>
    <mask id="win"><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" /><rect x={128} y={128} width={584} height={484} rx={4} fill="#000" /></mask>
    <linearGradient id="frame" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#3b2d55" /><stop offset="100%" stopColor="#140f22" /></linearGradient>
    <linearGradient id="curt" x1="0" y1="0" x2="1" y2="0">{Array.from({ length: 9 }, (_, i) => <stop key={i} offset={`${i * 12.5}%`} stopColor={i % 2 ? "#5a2148" : "#3a1230"} />)}</linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fff" stopOpacity="0.12" /><stop offset="40%" stopColor="#fff" stopOpacity="0" /><stop offset="60%" stopColor="#fff" stopOpacity="0.06" /><stop offset="70%" stopColor="#fff" stopOpacity="0" /></linearGradient>
    <filter id="bl6"><feGaussianBlur stdDeviation="6" /></filter><filter id="bl20"><feGaussianBlur stdDeviation="22" /></filter>
  </defs>
  <g mask="url(#win)">
    <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#wallg)" />
    <rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" filter="url(#plaster)" />
    {/* acoustic hex panels with LED backlight */}
    <g transform="translate(1480,60)">{Array.from({ length: 9 }, (_, i) => { const cx = (i % 3) * 120 + (Math.floor(i / 3) % 2) * 60, cy = Math.floor(i / 3) * 104; const c = ["#47d7ff", "#ff4fa3", "#9b6bff"][i % 3];
      const hex = (s: number) => Array.from({ length: 6 }, (_, j) => `${cx + Math.cos(j * Math.PI / 3) * s},${cy + Math.sin(j * Math.PI / 3) * s}`).join(" ");
      return <g key={i}><polygon points={hex(64)} fill={c} opacity={0.55} filter="url(#bl20)" /><polygon points={hex(56)} fill="#1b1430" stroke="#2c2248" strokeWidth={3} /><polygon points={hex(44)} fill="#231a3d" /></g>; })}</g>
    {/* shelf with books and props */}
    <g transform="translate(905,0)">
      <rect x={0} y={178} width={520} height={16} rx={3} fill="#3a2a1c" stroke={INK} strokeWidth={3} /><rect x={0} y={192} width={520} height={10} fill="#000" opacity={0.35} filter="url(#bl6)" />
      {Array.from({ length: 13 }, (_, i) => { const w = 16 + r(`bk${i}`) * 14, h = 60 + r(`bkh${i}`) * 44; const x = 14 + i * 26; const c = ["#c0392b", "#2e86de", "#f1c40f", "#16a085", "#8e44ad", "#e67e22", "#ecf0f1"][i % 7];
        return <g key={i} transform={i === 9 ? `rotate(-14 ${x} 178)` : undefined}><rect x={x} y={178 - h} width={w} height={h} fill={c} stroke={INK} strokeWidth={2.5} /><rect x={x + 3} y={178 - h + 10} width={w - 6} height={4} fill="#fff" opacity={0.5} /><rect x={x} y={178 - h} width={w * 0.3} height={h} fill="#fff" opacity={0.15} /></g>; })}
      <g transform="translate(400,120)"><path d="M0,58 L-6,10 L34,10 L28,58Z" fill="#c9773d" stroke={INK} strokeWidth={3} /><path d="M14,10 Q-6,-30 10,-50 Q16,-20 14,10 M14,10 Q30,-26 22,-44 Q18,-14 14,10" fill="#3fae5a" stroke={INK} strokeWidth={3} /></g>
      <g transform="translate(470,110)"><path d="M0,68 L36,68 L30,52 L6,52Z" fill="#d8a640" stroke={INK} strokeWidth={3} /><path d="M8,52 Q-4,20 18,0 Q40,20 28,52Z" fill="#ffd25a" stroke={INK} strokeWidth={3} /><circle cx={18} cy={24} r={6} fill="#fff" opacity={0.6} /></g>
    </g>
    {/* framed poster */}
    <g transform="translate(905,230)"><rect width={0} height={0} /></g>
    {/* window frame, sill, curtains */}
    <rect x={110} y={110} width={620} height={520} rx={8} fill="none" stroke="url(#frame)" strokeWidth={36} />
    <line x1={420} y1={120} x2={420} y2={620} stroke="url(#frame)" strokeWidth={18} />
    <rect x={92} y={628} width={656} height={28} rx={5} fill="#2c2142" stroke={INK} strokeWidth={4} /><rect x={92} y={652} width={656} height={14} fill="#000" opacity={0.4} filter="url(#bl6)" />
    <g transform="translate(640,560)"><path d="M0,68 L-8,14 L48,14 L40,68Z" fill="#e0e0e0" stroke={INK} strokeWidth={3} /><path d="M20,14 Q-20,-40 -8,-70 Q14,-30 20,14 M20,14 Q16,-60 34,-84 Q40,-40 20,14 M20,14 Q50,-30 64,-50 Q50,-10 20,14" fill="#2f9e55" stroke={INK} strokeWidth={3} /></g>
    <path d="M40,70 Q120,360 60,700 L-80,700 L-80,70Z" fill="url(#curt)" stroke={INK} strokeWidth={4} />
    <path d="M800,70 Q720,360 790,700 L900,700 L900,70Z" fill="url(#curt)" stroke={INK} strokeWidth={4} />
    <rect x={20} y={60} width={900} height={18} rx={9} fill="#2a2038" stroke={INK} strokeWidth={3} />
    {/* corner AO + baseboard */}
    <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#ao)" />
  </g>
  <rect x={128} y={128} width={584} height={484} fill="url(#glass)" />
  <path d="M128,128 L300,128 L128,330Z" fill="#fff" opacity={0.05} />
  <defs><radialGradient id="ao" cx="50%" cy="45%" r="70%"><stop offset="60%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.55" /></radialGradient></defs>
</>);

// ---------- gaming chair (behind the character) ----------
export const PlateChair: React.FC = () => W(<>
  <defs><linearGradient id="ch" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#14101e" /><stop offset="45%" stopColor="#2c2640" /><stop offset="100%" stopColor="#0f0c18" /></linearGradient></defs>
  <path d="M405,410 Q400,330 470,318 L650,318 Q720,330 715,410 L705,780 L415,780Z" fill="url(#ch)" stroke={INK} strokeWidth={6} />
  <path d="M440,350 Q560,326 680,350 L676,420 Q560,398 444,420Z" fill="#1c1729" stroke={INK} strokeWidth={4} />
  <path d="M425,420 L438,770 M695,420 L682,770" stroke="#ff4fa3" strokeWidth={8} opacity={0.85} />
  <path d="M470,330 Q560,315 650,330" stroke="#ff4fa3" strokeWidth={5} fill="none" opacity={0.8} />
  {Array.from({ length: 10 }, (_, i) => <line key={i} x1={455} y1={440 + i * 32} x2={665} y2={440 + i * 32} stroke="#3a3354" strokeWidth={2} strokeDasharray="6 6" />)}
  <text x={560} y={378} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill="#ff4fa3" opacity={0.85}>GG</text>
</>);

// ---------- desk, monitor bezel, PC case, lamp, props ----------
export const PlateDesk: React.FC = () => W(<>
  <defs>
    <filter id="wood" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.09" numOctaves="4" seed="9" /><feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 1.6 -0.5" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    <linearGradient id="dtop" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5a3826" /><stop offset="100%" stopColor="#7a4d32" /></linearGradient>
    <linearGradient id="dfront" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a2218" /><stop offset="100%" stopColor="#140b07" /></linearGradient>
    <radialGradient id="mglow" cx="50%" cy="0%" r="70%"><stop offset="0%" stopColor="#47d7ff" stopOpacity="0.45" /><stop offset="100%" stopColor="#47d7ff" stopOpacity="0" /></radialGradient>
    <radialGradient id="lglow" cx="50%" cy="0%" r="80%"><stop offset="0%" stopColor="#ffcf7a" stopOpacity="0.55" /><stop offset="100%" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient>
    <linearGradient id="bez" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#24242e" /><stop offset="100%" stopColor="#0b0b10" /></linearGradient>
    <linearGradient id="case" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#1c1c26" /><stop offset="100%" stopColor="#09090e" /></linearGradient>
    <filter id="b4"><feGaussianBlur stdDeviation="4" /></filter><filter id="b12"><feGaussianBlur stdDeviation="12" /></filter>
  </defs>
  {/* lamp (left) */}
  <g transform="translate(232,0)"><path d="M0,712 L60,712 L52,700 L8,700Z" fill="#2a2a33" stroke={INK} strokeWidth={4} /><path d="M30,700 L48,560 L120,500" stroke="#2a2a33" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M100,470 L170,500 L150,540 L80,512Z" fill="#33333e" stroke={INK} strokeWidth={4} /><ellipse cx={128} cy={530} rx={34} ry={10} fill="#ffe3a8" filter="url(#b4)" /></g>
  {/* monitor arm + bezel with transparent screen */}
  <rect x={1232} y={680} width={36} height={44} fill="#1a1a22" stroke={INK} strokeWidth={4} /><path d="M1150,724 Q1250,712 1350,724 L1340,738 L1160,738Z" fill="#1a1a22" stroke={INK} strokeWidth={4} />
  <path fillRule="evenodd" d="M888,250 h724 a18,18 0 0 1 18,18 v409 a18,18 0 0 1 -18,18 h-724 a18,18 0 0 1 -18,-18 v-409 a18,18 0 0 1 18,-18Z M890,268 v405 h720 v-405Z" fill="url(#bez)" stroke={INK} strokeWidth={6} />
  <rect x={1218} y={679} width={64} height={6} rx={3} fill="#47d7ff" opacity={0.9} />
  {/* desk top + front */}
  <path d="M230,700 L1990,700 L2010,732 L210,732Z" fill="url(#dtop)" stroke={INK} strokeWidth={5} />
  <path d="M230,700 L1990,700 L2010,732 L210,732Z" fill="#fff" filter="url(#wood)" opacity={0.9} />
  <rect x={210} y={732} width={1800} height={360} fill="url(#dfront)" stroke={INK} strokeWidth={5} />
  <rect x={210} y={732} width={1800} height={8} fill="#a06a45" opacity={0.7} />
  <rect x={210} y={736} width={1800} height={360} fill="#fff" filter="url(#wood)" opacity={0.35} />
  {[420, 1020, 1620].map((x) => <g key={x}><rect x={x} y={780} width={360} height={150} rx={8} fill="none" stroke="#0a0604" strokeWidth={4} /><rect x={x + 150} y={846} width={60} height={10} rx={5} fill="#6b4630" /></g>)}
  <rect x={210} y={742} width={1800} height={5} fill="#9b6bff" opacity={0.9} /><rect x={210} y={742} width={1800} height={40} fill="#9b6bff" opacity={0.25} filter="url(#b12)" />
  <ellipse cx={1250} cy={712} rx={520} ry={26} fill="url(#mglow)" />
  <ellipse cx={430} cy={712} rx={200} ry={22} fill="url(#lglow)" />
  {/* desk mat, mouse, mug, headphones, phone */}
  <path d="M860,704 L1360,704 L1368,728 L852,728Z" fill="#16131f" stroke={INK} strokeWidth={3} /><path d="M870,706 L1350,706" stroke="#9b6bff" strokeWidth={2} opacity={0.7} />
  
  <g transform="translate(395,640)"><rect x={0} y={0} width={56} height={66} rx={8} fill="#f4f4f4" stroke={INK} strokeWidth={4} /><path d="M56,14 Q80,16 78,36 Q76,52 56,50" stroke={INK} strokeWidth={6} fill="none" /><rect x={6} y={6} width={44} height={8} fill="#5b45e8" opacity={0.8} /><text x={28} y={44} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={16} fill="#5b45e8">GG</text></g>
  <g transform="translate(1520,600)"><path d="M10,100 L10,30 Q50,-20 90,30 L90,100" stroke="#24242e" strokeWidth={12} fill="none" /><rect x={0} y={60} width={26} height={44} rx={10} fill="#2c2c38" stroke={INK} strokeWidth={4} /><rect x={74} y={60} width={26} height={44} rx={10} fill="#2c2c38" stroke={INK} strokeWidth={4} /><circle cx={13} cy={82} r={5} fill="#ff4fa3" /></g>
  <rect x={1450} y={700} width={90} height={14} rx={4} fill="#0e0e14" stroke={INK} strokeWidth={3} transform="rotate(-6 1495 707)" /><path d="M600,706 L760,706 L766,728 L594,728Z" fill="#16131f" stroke={INK} strokeWidth={3} />
  {/* PC case (glass) */}
  <rect x={1650} y={350} width={262} height={372} rx={14} fill="url(#case)" stroke={INK} strokeWidth={6} />
  <rect x={1664} y={366} width={234} height={340} rx={8} fill="#10101c" />
  <rect x={1676} y={380} width={150} height={310} fill="#151826" stroke="#232a40" strokeWidth={2} />
  {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${1680 + (i * 7) % 140},${390 + i * 13} h${20 + (i * 13) % 40} v${(i % 3) * 8}`} stroke="#2a3654" strokeWidth={2} fill="none" />)}
  <rect x={1678} y={600} width={150} height={30} rx={4} fill="#1d1d28" stroke={INK} strokeWidth={3} /><rect x={1680} y={630} width={146} height={6} fill="#76ff3a" opacity={0.6} />
  <circle cx={1760} cy={460} r={0} />
  <rect x={1676} y={572} width={150} height={20} rx={4} fill="#232331" stroke={INK} strokeWidth={2} />
  <path d="M1668,370 L1730,370 L1668,520Z" fill="#fff" opacity={0.06} /><path d="M1760,370 L1790,370 L1700,700 L1670,700Z" fill="#fff" opacity={0.05} />
  <rect x={1650} y={722} width={262} height={10} fill="#000" opacity={0.5} filter="url(#b4)" />
</>);

// ---------- foreground (out of focus) ----------
export const PlateFg: React.FC = () => W(<>
  <defs><filter id="fgb"><feGaussianBlur stdDeviation="9" /></filter></defs>
  <g filter="url(#fgb)">
    <path d="M-120,1180 Q-80,880 30,800 Q10,920 70,1180Z M-20,1180 Q40,860 170,770 Q110,900 120,1180Z M60,1180 Q160,930 280,900 Q190,1000 200,1180Z" fill="#163a22" />
    <path d="M-40,1000 Q20,900 120,880" stroke="#2a6a3c" strokeWidth={10} fill="none" />
  </g>
</>);
