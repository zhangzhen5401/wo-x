"use client";

import { useMemo, useState } from "react";

type BackgroundMode = "paper" | "ink" | "grid";
type PresetKind =
  | "gradient"
  | "segmented"
  | "rainbow"
  | "metal"
  | "brushed"
  | "stripes"
  | "facets"
  | "dots"
  | "holo"
  | "segmented-dark"
  | "paper"
  | "outline";

type Preset = {
  id: string;
  source: "浅底方案" | "深底方案";
  code: string;
  name: string;
  kind: PresetKind;
  stops: string[];
  recommendedBackground: "paper" | "ink";
};

const PRESETS: Preset[] = [
  { id: "light-01", source: "浅底方案", code: "01", name: "石墨黑", kind: "gradient", stops: ["#111821", "#3e4a58", "#151c26"], recommendedBackground: "paper" },
  { id: "light-02", source: "浅底方案", code: "02", name: "朝霞珊瑚", kind: "gradient", stops: ["#ffb21a", "#ff7a3d", "#f51d70"], recommendedBackground: "paper" },
  { id: "light-03", source: "浅底方案", code: "03", name: "湛蓝青", kind: "gradient", stops: ["#1648f4", "#078df0", "#15d7d3"], recommendedBackground: "paper" },
  { id: "light-04", source: "浅底方案", code: "04", name: "新叶青", kind: "gradient", stops: ["#6cdd2d", "#3cbc6b", "#13a4a6"], recommendedBackground: "paper" },
  { id: "light-05", source: "浅底方案", code: "05", name: "赤蓝双拼", kind: "segmented", stops: ["#f31e1e", "#0f48bd"], recommendedBackground: "paper" },
  { id: "light-06", source: "浅底方案", code: "06", name: "四色跃动", kind: "rainbow", stops: ["#ff9b0c", "#ef258a", "#0aa6e5", "#22ad60"], recommendedBackground: "paper" },
  { id: "light-07", source: "浅底方案", code: "07", name: "紫电霓虹", kind: "gradient", stops: ["#3921e9", "#7a22ed", "#f017cf"], recommendedBackground: "paper" },
  { id: "light-08", source: "浅底方案", code: "08", name: "镜面银", kind: "metal", stops: ["#707880", "#f5f6f6", "#8d949a", "#e8eaec"], recommendedBackground: "paper" },
  { id: "light-09", source: "浅底方案", code: "09", name: "鎏金", kind: "brushed", stops: ["#8d5100", "#ffe285", "#a45f00", "#f4bf30"], recommendedBackground: "paper" },
  { id: "light-10", source: "浅底方案", code: "10", name: "竞速蓝纹", kind: "stripes", stops: ["#064cb8", "#0c65d5"], recommendedBackground: "paper" },
  { id: "light-11", source: "浅底方案", code: "11", name: "蓝青晶格", kind: "facets", stops: ["#1745c7", "#128fe1", "#11d6cf", "#7141e8"], recommendedBackground: "paper" },
  { id: "light-12", source: "浅底方案", code: "12", name: "蓝色网点", kind: "dots", stops: ["#0759c9"], recommendedBackground: "paper" },
  { id: "dark-01", source: "深底方案", code: "01", name: "珍珠白", kind: "metal", stops: ["#bfc2c8", "#ffffff", "#d4d6da", "#ffffff"], recommendedBackground: "ink" },
  { id: "dark-02", source: "深底方案", code: "02", name: "黑钛", kind: "metal", stops: ["#07090c", "#636a73", "#15181d", "#39404a"], recommendedBackground: "ink" },
  { id: "dark-03", source: "深底方案", code: "03", name: "电光蓝", kind: "gradient", stops: ["#0875ff", "#0646e9", "#0cb7ff"], recommendedBackground: "ink" },
  { id: "dark-04", source: "深底方案", code: "04", name: "霓虹青", kind: "gradient", stops: ["#0af0d5", "#02c6ba", "#0bf0e5"], recommendedBackground: "ink" },
  { id: "dark-05", source: "深底方案", code: "05", name: "紫玫渐变", kind: "gradient", stops: ["#6f38ea", "#bb43d9", "#ff5b9e"], recommendedBackground: "ink" },
  { id: "dark-06", source: "深底方案", code: "06", name: "熔岩橙", kind: "gradient", stops: ["#ff9b16", "#ff5c10", "#ff2020"], recommendedBackground: "ink" },
  { id: "dark-07", source: "深底方案", code: "07", name: "酸性绿", kind: "gradient", stops: ["#c0f01c", "#74dc22", "#35c845"], recommendedBackground: "ink" },
  { id: "dark-08", source: "深底方案", code: "08", name: "拉丝金", kind: "brushed", stops: ["#a36a0c", "#ffe79b", "#b57310", "#f7c968"], recommendedBackground: "ink" },
  { id: "dark-09", source: "深底方案", code: "09", name: "幻彩珠光", kind: "holo", stops: ["#8ff4ff", "#ffd2ee", "#e8f4ff", "#c7a8ff", "#9cf5eb"], recommendedBackground: "ink" },
  { id: "dark-10", source: "深底方案", code: "10", name: "白色网点", kind: "dots", stops: ["#ffffff"], recommendedBackground: "ink" },
  { id: "dark-11", source: "深底方案", code: "11", name: "冰川蓝银", kind: "metal", stops: ["#4db6dc", "#e0fbff", "#65a4cc", "#d9f8ff"], recommendedBackground: "ink" },
  { id: "dark-12", source: "深底方案", code: "12", name: "钴蓝切面", kind: "facets", stops: ["#112f9f", "#0e58ef", "#235cff", "#0a35bb"], recommendedBackground: "ink" },
  { id: "dark-13", source: "深底方案", code: "13", name: "珊瑚三色", kind: "segmented-dark", stops: ["#ff6571", "#ffc332", "#21bcb9"], recommendedBackground: "ink" },
  { id: "dark-14", source: "深底方案", code: "14", name: "雪纸白", kind: "paper", stops: ["#bfc1c4", "#ffffff", "#d7d8da"], recommendedBackground: "ink" },
  { id: "dark-15", source: "深底方案", code: "15", name: "深海蓝光", kind: "outline", stops: ["#07101d", "#122c50", "#07111e"], recommendedBackground: "ink" },
];

function logoFill(preset: Preset) {
  const gradient = `linear-gradient(135deg, ${preset.stops.join(", ")})`;
  if (preset.kind === "stripes") return `repeating-linear-gradient(0deg, ${preset.stops[0]} 0 3px, transparent 3px 6px)`;
  if (preset.kind === "dots") return `radial-gradient(circle, ${preset.stops[0]} 0 2.2px, transparent 2.5px) 0 0 / 8px 8px`;
  if (preset.kind === "facets") return `linear-gradient(35deg, ${preset.stops[0]} 0 18%, transparent 18% 42%, ${preset.stops[1]} 42% 58%, transparent 58% 78%, ${preset.stops[2]} 78%), ${gradient}`;
  if (preset.kind === "segmented") return "linear-gradient(90deg, #f31e1e 0 31%, #0f48bd 34% 49%, #f31e1e 52% 70%, #0f48bd 73%)";
  if (preset.kind === "rainbow") return "linear-gradient(90deg, #ff9b0c 0 20%, #ef258a 23% 34%, #0aa6e5 37% 49%, #ff9b0c 52% 60%, #ef258a 63% 72%, #0aa6e5 75% 86%, #22ad60 89%)";
  if (preset.kind === "segmented-dark") return "linear-gradient(90deg, #ff6571 0 23%, #ffc332 26% 34%, #21bcb9 37% 49%, #ffad28 52% 62%, #21bcb9 65% 80%, #ff6571 83%)";
  if (preset.kind === "brushed" || preset.kind === "paper") return `repeating-linear-gradient(0deg, rgba(255,255,255,.3) 0 1px, rgba(80,55,14,.16) 1px 3px), ${gradient}`;
  if (preset.kind === "holo") return `linear-gradient(115deg, transparent 0 35%, rgba(255,255,255,.9) 46% 54%, transparent 66%), ${gradient}`;
  return gradient;
}

export default function LogoColorStudio() {
  const [selectedId, setSelectedId] = useState("light-03");
  const [background, setBackground] = useState<BackgroundMode>("paper");
  const selectedPreset = useMemo(() => PRESETS.find((preset) => preset.id === selectedId) ?? PRESETS[2], [selectedId]);
  const lightPresets = useMemo(() => PRESETS.filter((preset) => preset.source === "浅底方案"), []);
  const darkPresets = useMemo(() => PRESETS.filter((preset) => preset.source === "深底方案"), []);
  const selectPreset = (preset: Preset) => { setSelectedId(preset.id); setBackground(preset.recommendedBackground); };
  const logo = (preset: Preset, className: string) => <span className={`${className}${preset.kind === "outline" ? " logo-art--outline" : ""}`} style={{ background: logoFill(preset) }} aria-hidden="true" />;
  const renderPaletteGroup = (presets: Preset[]) => <div className="palette-grid">{presets.map((preset) => <button className="palette-button" type="button" key={preset.id} aria-label={`在主 Logo 上预览${preset.name}配色`} aria-pressed={selectedId === preset.id} onClick={() => selectPreset(preset)}><div className="palette-thumbnail" data-background={preset.recommendedBackground}>{logo(preset, "palette-logo-art")}</div><div className="palette-label"><strong>{preset.name}</strong><span>{preset.code}</span></div></button>)}</div>;

  return <main className="studio-shell">
    <header className="studio-header"><div className="brand-lockup"><div className="brand-word" aria-hidden="true">极印</div><div className="brand-copy"><h1>Logo 配色实验室</h1><p>点击下方任意方案，直接在主 Logo 上查看完整效果</p></div></div><div className="palette-total">27 组配色</div></header>
    <section className="preview-panel" aria-label="极印 Logo 主预览"><div className="preview-toolbar"><div className="selected-meta" aria-live="polite"><span className="selected-eyebrow">当前方案</span><div className="selected-title"><strong>{selectedPreset.name}</strong><span>{selectedPreset.source} {selectedPreset.code}</span></div></div><div className="background-switcher" aria-label="预览背景">{([{ id: "paper", label: "浅色" }, { id: "ink", label: "深色" }, { id: "grid", label: "透明格" }] as const).map((item) => <button type="button" key={item.id} aria-pressed={background === item.id} onClick={() => setBackground(item.id)}>{item.label}</button>)}</div></div><div className="logo-stage" data-background={background} role="img" aria-label={`极印主 Logo，${selectedPreset.name}配色`}>{logo(selectedPreset, "main-logo-art")}</div></section>
    <section className="palette-section" aria-labelledby="light-palette-title"><div className="section-heading"><h2 id="light-palette-title">浅底配色</h2><p>对应第二张参考图 · 12 组</p></div>{renderPaletteGroup(lightPresets)}</section>
    <section className="palette-section" aria-labelledby="dark-palette-title"><div className="section-heading"><h2 id="dark-palette-title">深底配色</h2><p>对应第三张参考图 · 15 组</p></div>{renderPaletteGroup(darkPresets)}</section>
  </main>;
}
