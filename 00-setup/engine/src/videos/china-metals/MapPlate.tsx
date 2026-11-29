// Night map plate for china-metals (rendered once to JPEG). Pacific-centred: lon 60..300, lat 74..-61, 16 px/deg.
// China tinted warm (story focus: the metals), USA cool. Fewer labels than the example, different emphasis.
import React from "react";
import { AbsoluteFill, random } from "remotion";
import WORLD from "../../../public/china-metals/world.json";
export const mxy = (lon: number, lat: number): [number, number] => { const l = lon < 60 ? lon + 360 : lon; return [(l - 60) * 16, (74 - lat) * 16]; };
const CITIES: [string, number, number, number][] = [
  ["Beijing", 116.4, 39.9, 3.2], ["Shanghai", 121.47, 31.23, 3.5], ["Shenzhen", 114.06, 22.54, 3], ["Guangzhou", 113.26, 23.13, 3], ["Chengdu", 104.07, 30.67, 2.2], ["Wuhan", 114.3, 30.59, 2],
  ["Baotou", 109.84, 40.66, 1.3], ["Ganzhou", 114.93, 25.83, 1.2], ["Xi'an", 108.94, 34.34, 1.8], ["Tianjin", 117.2, 39.13, 2], ["Chongqing", 106.55, 29.56, 2], ["Shenyang", 123.43, 41.8, 1.5], ["Harbin", 126.53, 45.8, 1.3],
  ["Seoul", 126.98, 37.57, 3], ["Busan", 129.07, 35.18, 1.8], ["Tokyo", 139.69, 35.69, 3.5], ["Osaka", 135.5, 34.69, 2.5], ["Nagoya", 136.9, 35.18, 1.6], ["Fukuoka", 130.4, 33.59, 1.3], ["Taipei", 121.56, 25.03, 2.2],
  ["Manila", 120.98, 14.6, 2.6], ["Hanoi", 105.85, 21.03, 1.8], ["Bangkok", 100.5, 13.76, 2.6], ["Singapore", 103.82, 1.35, 2.2], ["Kuantan", 103.33, 3.82, 0.8], ["Jakarta", 106.85, -6.21, 3], ["Delhi", 77.1, 28.7, 3.2], ["Mumbai", 72.88, 19.08, 3], ["Dhaka", 90.41, 23.81, 2.6],
  ["Sydney", 151.21, -33.87, 2.2], ["Melbourne", 144.96, -37.81, 2], ["Perth", 115.86, -31.95, 1.2],
  ["Los Angeles", -118.24, 34.05, 3.4], ["San Francisco", -122.42, 37.77, 2.4], ["Seattle", -122.33, 47.61, 2], ["Las Vegas", -115.14, 36.17, 1.6], ["Phoenix", -112.07, 33.45, 2], ["Denver", -104.99, 39.74, 1.8],
  ["Dallas", -96.8, 32.78, 2.4], ["Houston", -95.37, 29.76, 2.4], ["Chicago", -87.63, 41.88, 2.8], ["Detroit", -83.05, 42.33, 1.8], ["New York", -74.0, 40.71, 3.6], ["Washington", -77.04, 38.9, 2.2], ["Atlanta", -84.39, 33.75, 2.2], ["Miami", -80.19, 25.76, 2.2],
  ["Toronto", -79.38, 43.65, 2.4], ["Mexico City", -99.13, 19.43, 3.4], ["Vancouver", -123.12, 49.28, 1.6],
];
const LABELS: [string, number, number, number, string][] = [["CHINA", 103, 34, 70, "rgba(255,206,120,0.42)"], ["UNITED STATES", -99, 39.5, 64, "rgba(170,205,255,0.34)"], ["JAPAN", 141, 39.5, 30, "rgba(170,200,255,0.3)"], ["PACIFIC OCEAN", 190, 8, 70, "rgba(170,200,255,0.2)"], ["RUSSIA", 115, 62, 54, "rgba(170,200,255,0.22)"], ["AUSTRALIA", 134, -25, 54, "rgba(170,200,255,0.22)"], ["INDIA", 78, 22, 46, "rgba(170,200,255,0.22)"]];
export const CmMapPlate: React.FC = () => {
  const shapes = WORLD.shapes as Record<string, string>; const all = Object.values(shapes).join(" ");
  return <AbsoluteFill style={{ background: "#020a1c" }}>
    <svg width={3840} height={2160}>
      <defs>
        <radialGradient id="oc" cx="45%" cy="42%" r="78%"><stop offset="0%" stopColor="#0c2a55" /><stop offset="60%" stopColor="#061736" /><stop offset="100%" stopColor="#020918" /></radialGradient>
        <filter id="wave" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.01 0.028" numOctaves="4" seed="7" /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.55  0 0 0 0 0.9  0 0 0 0.16 0" /></filter>
        <filter id="terrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="5" seed="23" /><feDiffuseLighting lightingColor="#7d94c4" surfaceScale="3.2"><feDistantLight azimuth="235" elevation="38" /></feDiffuseLighting><feComposite in2="SourceGraphic" operator="in" /></filter>
        <filter id="g8" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="8" /></filter><filter id="g20" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="22" /></filter><filter id="g3" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.5" /></filter>
        <clipPath id="land"><path d={all} fillRule="evenodd" /></clipPath>
      </defs>
      <rect width={3840} height={2160} fill="url(#oc)" />
      <rect width={3840} height={2160} filter="url(#wave)" />
      {[60, 36, 18].map((w, i) => <path key={w} d={all} fill="none" stroke="#2f6fb0" strokeWidth={w} opacity={0.07 + i * 0.05} strokeLinejoin="round" />)}
      {Array.from({ length: 16 }, (_, i) => <line key={`v${i}`} x1={i * 240} y1={0} x2={i * 240} y2={2160} stroke="rgba(120,170,255,0.06)" strokeWidth={2} />)}
      {Array.from({ length: 10 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 240} x2={3840} y2={i * 240} stroke="rgba(120,170,255,0.06)" strokeWidth={2} />)}
      <path d={all} fill="#1c355f" fillRule="evenodd" />
      <path d={shapes["China"]} fill="#5a3f1c" fillRule="evenodd" />
      <path d={shapes["United States"]} fill="#203f70" fillRule="evenodd" />
      <g clipPath="url(#land)"><rect width={3840} height={2160} fill="#fff" filter="url(#terrain)" opacity={0.5} /><rect width={3840} height={2160} fill="#0a1a36" opacity={0.18} /></g>
      {Object.entries(shapes).map(([n, d]) => <path key={n} d={d} fill="none" stroke="rgba(150,190,255,0.32)" strokeWidth={1.6} />)}
      <path d={all} fill="none" stroke="#5fb4ff" strokeWidth={6} opacity={0.45} filter="url(#g8)" /><path d={all} fill="none" stroke="#8fd0ff" strokeWidth={1.8} opacity={0.75} />
      <path d={shapes["China"]} fill="none" stroke="#ffc23d" strokeWidth={10} opacity={0.5} filter="url(#g8)" /><path d={shapes["China"]} fill="none" stroke="#ffd98a" strokeWidth={2.4} opacity={0.85} />
      <g>{CITIES.map(([n, lon, lat, sz]) => { const [x, y] = mxy(lon, lat); return <g key={n}>
        <circle cx={x} cy={y} r={sz * 16} fill="#ffb347" opacity={0.17} filter="url(#g20)" />
        {Array.from({ length: Math.round(sz * 14) }, (_, i) => { const a = random(n + i) * 6.28, d = Math.pow(random(n + "d" + i), 1.6) * sz * 14; return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d * 0.8} r={0.8 + random(n + "r" + i) * 1.6} fill={random(n + "c" + i) > 0.8 ? "#fff3d0" : "#ffc266"} opacity={0.85} />; })}
        <circle cx={x} cy={y} r={2.5 + sz * 0.6} fill="#fff5dc" filter="url(#g3)" /></g>; })}</g>
      {LABELS.map(([t, lon, lat, sz, c]) => { const [x, y] = mxy(lon, lat); return <text key={t} x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={sz} letterSpacing={sz * 0.35} fill={c}>{t}</text>; })}
    </svg>
  </AbsoluteFill>;
};
