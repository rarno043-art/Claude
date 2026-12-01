// Night map plates for chip-war-winner (rendered once to JPEG). "Fight night" palette: violet-navy ocean,
// three contenders tinted (USA blue, CHINA red, TAIWAN gold), Netherlands violet. World = lon -15..300 (Europe → Asia → Americas).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import WORLD from "../../../public/chip-war-winner/world.json";
import ASIA from "../../../public/chip-war-winner/asia.json";
import { axy, wxy } from "./common";

type City = [string, number, number, number];
const CW: City[] = [
  ["Amsterdam", 4.9, 52.37, 2], ["Eindhoven", 5.47, 51.44, 1.2], ["London", -0.13, 51.5, 3], ["Paris", 2.35, 48.86, 3], ["Berlin", 13.4, 52.52, 2.2], ["Madrid", -3.7, 40.42, 2.2], ["Rome", 12.5, 41.9, 2], ["Moscow", 37.6, 55.75, 3], ["Istanbul", 28.98, 41.0, 2.6], ["Cairo", 31.24, 30.04, 2.8], ["Dubai", 55.3, 25.2, 2], ["Riyadh", 46.7, 24.7, 1.8],
  ["Delhi", 77.1, 28.7, 3.2], ["Mumbai", 72.88, 19.08, 3], ["Kolkata", 88.36, 22.57, 2.4], ["Bengaluru", 77.59, 12.97, 2.2], ["Dhaka", 90.41, 23.81, 2.6], ["Bangkok", 100.5, 13.76, 2.6], ["Singapore", 103.82, 1.35, 2.2], ["Jakarta", 106.85, -6.21, 3], ["Manila", 120.98, 14.6, 2.6], ["Hanoi", 105.85, 21.03, 1.8],
  ["Beijing", 116.4, 39.9, 3.4], ["Shanghai", 121.47, 31.23, 3.6], ["Shenzhen", 114.06, 22.54, 3.2], ["Guangzhou", 113.26, 23.13, 3], ["Chengdu", 104.07, 30.67, 2.4], ["Wuhan", 114.3, 30.59, 2.2], ["Xi'an", 108.94, 34.34, 2], ["Chongqing", 106.55, 29.56, 2.2],
  ["Taipei", 121.56, 25.03, 2.4], ["Hsinchu", 120.97, 24.8, 1.4], ["Tainan", 120.27, 23.0, 1.3], ["Seoul", 126.98, 37.57, 3.2], ["Tokyo", 139.69, 35.69, 3.6], ["Osaka", 135.5, 34.69, 2.6], ["Sydney", 151.21, -33.87, 2.2], ["Melbourne", 144.96, -37.81, 2],
  ["Los Angeles", -118.24, 34.05, 3.4], ["San Jose", -121.89, 37.34, 2.2], ["San Francisco", -122.42, 37.77, 2.4], ["Seattle", -122.33, 47.61, 2], ["Phoenix", -112.07, 33.45, 2.4], ["Las Vegas", -115.14, 36.17, 1.6], ["Denver", -104.99, 39.74, 1.8], ["Dallas", -96.8, 32.78, 2.4], ["Houston", -95.37, 29.76, 2.4],
  ["Chicago", -87.63, 41.88, 2.8], ["New York", -74.0, 40.71, 3.6], ["Washington", -77.04, 38.9, 2.4], ["Atlanta", -84.39, 33.75, 2.2], ["Miami", -80.19, 25.76, 2.2], ["Toronto", -79.38, 43.65, 2.4], ["Mexico City", -99.13, 19.43, 3.4], ["Vancouver", -123.12, 49.28, 1.6],
];
const CA: City[] = [
  ["Beijing", 116.4, 39.9, 3.4], ["Tianjin", 117.2, 39.13, 2.4], ["Shanghai", 121.47, 31.23, 3.8], ["Nanjing", 118.8, 32.06, 2.2], ["Hangzhou", 120.15, 30.27, 2.4], ["Wuhan", 114.3, 30.59, 2.4], ["Chengdu", 104.07, 30.67, 2.6], ["Chongqing", 106.55, 29.56, 2.6], ["Xi'an", 108.94, 34.34, 2.2],
  ["Guangzhou", 113.26, 23.13, 3.2], ["Shenzhen", 114.06, 22.54, 3.4], ["Hong Kong", 114.17, 22.32, 2.6], ["Xiamen", 118.09, 24.48, 1.6], ["Fuzhou", 119.3, 26.08, 1.6], ["Qingdao", 120.38, 36.07, 2], ["Shenyang", 123.43, 41.8, 1.8], ["Zhengzhou", 113.63, 34.75, 2.2], ["Changsha", 112.94, 28.23, 2], ["Kunming", 102.83, 24.88, 1.6],
  ["Taipei", 121.56, 25.03, 2.6], ["Hsinchu", 120.97, 24.8, 1.6], ["Taichung", 120.68, 24.15, 1.8], ["Tainan", 120.27, 23.0, 1.6], ["Kaohsiung", 120.3, 22.63, 1.9], ["Seoul", 126.98, 37.57, 3.2], ["Busan", 129.07, 35.18, 1.8], ["Tokyo", 139.69, 35.69, 3.6], ["Osaka", 135.5, 34.69, 2.6], ["Fukuoka", 130.4, 33.59, 1.4],
  ["Manila", 120.98, 14.6, 2.6], ["Hanoi", 105.85, 21.03, 2], ["Pyongyang", 125.75, 39.02, 0.8],
];
type Lab = [string, number, number, number, string];
const LW: Lab[] = [["CHINA", 103, 34.5, 120, "rgba(255,140,120,0.4)"], ["UNITED STATES", -99, 39.5, 110, "rgba(150,185,255,0.38)"], ["EUROPE", 15, 47, 80, "rgba(200,180,255,0.24)"], ["PACIFIC OCEAN", 190, 8, 120, "rgba(170,190,255,0.18)"], ["RUSSIA", 100, 63, 90, "rgba(180,190,255,0.18)"], ["INDIA", 78, 22, 70, "rgba(180,190,255,0.18)"], ["AFRICA", 20, 8, 90, "rgba(180,190,255,0.14)"], ["AUSTRALIA", 134, -25, 80, "rgba(180,190,255,0.16)"]];
const LA: Lab[] = [["CHINA", 108, 33, 150, "rgba(255,140,120,0.36)"], ["TAIWAN", 124.6, 23.6, 60, "rgba(255,214,120,0.6)"], ["JAPAN", 138, 37.5, 70, "rgba(180,190,255,0.28)"], ["SOUTH KOREA", 128, 36.3, 34, "rgba(180,190,255,0.3)"], ["PACIFIC OCEAN", 139, 26, 80, "rgba(170,190,255,0.18)"], ["SOUTH CHINA SEA", 115, 18.5, 46, "rgba(170,190,255,0.2)"], ["EAST CHINA SEA", 125, 29.5, 40, "rgba(170,190,255,0.2)"]];

const Plate: React.FC<{ data: any; xy: (lon: number, lat: number) => [number, number]; cities: City[]; labels: Lab[]; px: number; netherlands?: boolean }> = ({ data, xy, cities, labels, px, netherlands }) => {
  const W = data.w as number, H = data.h as number; const shapes = data.shapes as Record<string, string>; const all = Object.values(shapes).join(" "); const k = px; // stroke scale
  const tint = (n: string, fill: string, glow: string) => shapes[n] ? <g key={n}><path d={shapes[n]} fill={fill} fillRule="evenodd" /></g> : null;
  const edge = (n: string, glow: string, w: number) => shapes[n] ? <g key={`e${n}`}><path d={shapes[n]} fill="none" stroke={glow} strokeWidth={w * 4 * k} opacity={0.45} filter="url(#g8)" /><path d={shapes[n]} fill="none" stroke={glow} strokeWidth={w * k} opacity={0.9} /></g> : null;
  return <AbsoluteFill style={{ background: "#05071a" }}>
    <svg width={W} height={H}>
      <defs>
        <radialGradient id="oc" cx="50%" cy="40%" r="80%"><stop offset="0%" stopColor="#1a1d55" /><stop offset="55%" stopColor="#0c0f33" /><stop offset="100%" stopColor="#04051a" /></radialGradient>
        <filter id="wave" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={`${0.012 / k} ${0.03 / k}`} numOctaves="4" seed="17" /><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.45  0 0 0 0 0.95  0 0 0 0.15 0" /></filter>
        <filter id="terrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={0.02 / k} numOctaves="5" seed="31" /><feDiffuseLighting lightingColor="#9a96d8" surfaceScale="3.2"><feDistantLight azimuth="235" elevation="38" /></feDiffuseLighting><feComposite in2="SourceGraphic" operator="in" /></filter>
        <filter id="g8" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={8 * k} /></filter><filter id="g20" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation={20 * k} /></filter><filter id="g3" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation={2.5 * k} /></filter>
        <clipPath id="land"><path d={all} fillRule="evenodd" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#oc)" />
      <rect width={W} height={H} filter="url(#wave)" />
      {[60, 36, 18].map((w, i) => <path key={w} d={all} fill="none" stroke="#5a5cd0" strokeWidth={w * k} opacity={0.06 + i * 0.045} strokeLinejoin="round" />)}
      {Array.from({ length: Math.ceil(W / (240 * k)) + 1 }, (_, i) => <line key={`v${i}`} x1={i * 240 * k} y1={0} x2={i * 240 * k} y2={H} stroke="rgba(150,150,255,0.055)" strokeWidth={2 * k} />)}
      {Array.from({ length: Math.ceil(H / (240 * k)) + 1 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 240 * k} x2={W} y2={i * 240 * k} stroke="rgba(150,150,255,0.055)" strokeWidth={2 * k} />)}
      <path d={all} fill="#22285a" fillRule="evenodd" />
      {tint("China", "#5e2230", "")}{tint("United States", "#1f3c78", "")}{tint("Taiwan", "#7a5a12", "")}{netherlands && tint("Netherlands", "#4a2f80", "")}
      <g clipPath="url(#land)"><rect width={W} height={H} fill="#fff" filter="url(#terrain)" opacity={0.5} /><rect width={W} height={H} fill="#0a0c30" opacity={0.18} /></g>
      {Object.entries(shapes).map(([n, d]) => <path key={n} d={d} fill="none" stroke="rgba(170,170,255,0.3)" strokeWidth={1.6 * k} />)}
      <path d={all} fill="none" stroke="#7a7cff" strokeWidth={6 * k} opacity={0.4} filter="url(#g8)" /><path d={all} fill="none" stroke="#aab0ff" strokeWidth={1.8 * k} opacity={0.7} />
      {edge("China", "#ff6a5a", 2.4)}{edge("United States", "#6fa0ff", 2.4)}{edge("Taiwan", "#ffd36a", 2.8)}{netherlands && edge("Netherlands", "#b89bff", 2.4)}
      <g>{cities.map(([n, lon, lat, sz]) => { const [x, y] = xy(lon, lat); const r = sz * 14 * k; return <g key={n}>
        <circle cx={x} cy={y} r={r * 1.15} fill="#ffb347" opacity={0.17} filter="url(#g20)" />
        {Array.from({ length: Math.round(sz * 14) }, (_, i) => { const a = random(n + i) * 6.28, d = Math.pow(random(n + "d" + i), 1.6) * r; return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d * 0.8} r={(0.8 + random(n + "r" + i) * 1.6) * k} fill={random(n + "c" + i) > 0.8 ? "#fff3d0" : "#ffc266"} opacity={0.85} />; })}
        <circle cx={x} cy={y} r={(2.5 + sz * 0.6) * k} fill="#fff5dc" filter="url(#g3)" /></g>; })}</g>
      {labels.map(([t, lon, lat, sz, c]) => { const [x, y] = xy(lon, lat); return <text key={t} x={x} y={y} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={sz} letterSpacing={sz * 0.3} fill={c}>{t}</text>; })}
    </svg>
  </AbsoluteFill>;
};
export const CwMapWorld: React.FC = () => <Plate data={WORLD} xy={wxy} cities={CW} labels={LW} px={1.4} netherlands />;
export const CwMapAsia: React.FC = () => <Plate data={ASIA} xy={axy} cities={CA} labels={LA} px={1} />;
