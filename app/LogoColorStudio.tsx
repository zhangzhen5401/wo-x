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
  source: string;
  code: string;
  name: string;
  kind: PresetKind;
  stops: string[];
  recommendedBackground: "paper" | "ink";
  family?: "蓝紫系" | "青绿系" | "暖色系" | "金属中性色" | "多彩拼色";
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
  { id: "ref-bp-01", source: "7月24日参考", code: "B01", name: "深钴蓝", kind: "gradient", stops: ["#075eff", "#0039bc", "#124bf3"], recommendedBackground: "ink", family: "蓝紫系" },
  { id: "ref-bp-02", source: "7月24日参考", code: "B02", name: "靛青电光", kind: "gradient", stops: ["#5b48ff", "#3034d9", "#8467ff"], recommendedBackground: "ink", family: "蓝紫系" },
  { id: "ref-bp-03", source: "7月24日参考", code: "B03", name: "蓝紫幻影", kind: "gradient", stops: ["#27a8ff", "#596fff", "#8f3fec"], recommendedBackground: "ink", family: "蓝紫系" },
  { id: "ref-bp-04", source: "7月24日参考", code: "B04", name: "紫罗兰霓光", kind: "gradient", stops: ["#935bf9", "#5746e9", "#d748ef"], recommendedBackground: "ink", family: "蓝紫系" },
  { id: "ref-bp-05", source: "7月24日参考", code: "B05", name: "冰蓝薰衣草", kind: "gradient", stops: ["#bcecff", "#75b8ff", "#b391ff"], recommendedBackground: "ink", family: "蓝紫系" },
  { id: "ref-bp-06", source: "7月24日参考", code: "B06", name: "蓝紫流光", kind: "holo", stops: ["#00d7ff", "#4a91ff", "#985af8", "#36d5ff"], recommendedBackground: "ink", family: "蓝紫系" },
  { id: "ref-bp-07", source: "7月24日参考", code: "B07", name: "极夜蓝紫", kind: "metal", stops: ["#112059", "#4c5bb9", "#11172f", "#796ff7"], recommendedBackground: "ink", family: "蓝紫系" },
  { id: "ref-bp-08", source: "7月24日参考", code: "B08", name: "冷白蓝紫", kind: "gradient", stops: ["#f5f7ff", "#bedcff", "#7d6ef4"], recommendedBackground: "ink", family: "蓝紫系" },
  { id: "ref-tg-01", source: "7月24日参考", code: "G01", name: "极光青", kind: "gradient", stops: ["#55f1df", "#00cbbf", "#08e3f2"], recommendedBackground: "ink", family: "青绿系" },
  { id: "ref-tg-02", source: "7月24日参考", code: "G02", name: "青蓝冰晶", kind: "gradient", stops: ["#b4fff7", "#32d4e9", "#208aff"], recommendedBackground: "ink", family: "青绿系" },
  { id: "ref-tg-03", source: "7月24日参考", code: "G03", name: "海盐薄荷", kind: "gradient", stops: ["#baf7dc", "#5ddab5", "#d9fff0"], recommendedBackground: "ink", family: "青绿系" },
  { id: "ref-tg-04", source: "7月24日参考", code: "G04", name: "海岛翠绿", kind: "gradient", stops: ["#14d8a5", "#07b894", "#46e58c"], recommendedBackground: "ink", family: "青绿系" },
  { id: "ref-tg-05", source: "7月24日参考", code: "G05", name: "柠檬青绿", kind: "gradient", stops: ["#d8f227", "#8ee333", "#d9ff60"], recommendedBackground: "ink", family: "青绿系" },
  { id: "ref-tg-06", source: "7月24日参考", code: "G06", name: "青绿深海", kind: "gradient", stops: ["#0cb6ad", "#18e0c7", "#006b70"], recommendedBackground: "ink", family: "青绿系" },
  { id: "ref-tg-07", source: "7月24日参考", code: "G07", name: "冰川青蓝", kind: "metal", stops: ["#85f5ee", "#d6ffff", "#44b5df", "#53dbe8"], recommendedBackground: "ink", family: "青绿系" },
  { id: "ref-warm-01", source: "7月24日参考", code: "W01", name: "炽焰橙红", kind: "gradient", stops: ["#ff3b2f", "#ff7140", "#ffbd23"], recommendedBackground: "ink", family: "暖色系" },
  { id: "ref-warm-02", source: "7月24日参考", code: "W02", name: "蜜桃金", kind: "gradient", stops: ["#ff6179", "#ffad4d", "#ffd925"], recommendedBackground: "ink", family: "暖色系" },
  { id: "ref-warm-03", source: "7月24日参考", code: "W03", name: "日落橘", kind: "gradient", stops: ["#ffba20", "#ff713d", "#ff4b42"], recommendedBackground: "ink", family: "暖色系" },
  { id: "ref-warm-04", source: "7月24日参考", code: "W04", name: "玫红珊瑚", kind: "gradient", stops: ["#ff586b", "#fa2c7a", "#ff5aaa"], recommendedBackground: "ink", family: "暖色系" },
  { id: "ref-warm-05", source: "7月24日参考", code: "W05", name: "热粉橙", kind: "gradient", stops: ["#ff32b1", "#ff7659", "#ffc135"], recommendedBackground: "ink", family: "暖色系" },
  { id: "ref-warm-06", source: "7月24日参考", code: "W06", name: "琥珀金橙", kind: "gradient", stops: ["#ffae12", "#ff6d1a", "#ffb62b"], recommendedBackground: "ink", family: "暖色系" },
  { id: "ref-warm-07", source: "7月24日参考", code: "W07", name: "暖白珊瑚", kind: "metal", stops: ["#ff7363", "#ffe5d6", "#ff907e", "#fff3e8"], recommendedBackground: "ink", family: "暖色系" },
  { id: "ref-warm-08", source: "7月24日参考", code: "W08", name: "红金锋芒", kind: "segmented-dark", stops: ["#ff303b", "#ffb215", "#ff5f33"], recommendedBackground: "ink", family: "暖色系" },
  { id: "ref-metal-01", source: "7月24日参考", code: "M01", name: "高光白银", kind: "metal", stops: ["#aeb4bc", "#ffffff", "#d8dce2", "#ffffff"], recommendedBackground: "ink", family: "金属中性色" },
  { id: "ref-metal-02", source: "7月24日参考", code: "M02", name: "黑铬钛", kind: "metal", stops: ["#171c25", "#737b87", "#141820", "#3f4651"], recommendedBackground: "ink", family: "金属中性色" },
  { id: "ref-metal-03", source: "7月24日参考", code: "M03", name: "香槟金", kind: "metal", stops: ["#c59d57", "#fff0bd", "#cfaa66", "#f2d18b"], recommendedBackground: "ink", family: "金属中性色" },
  { id: "ref-metal-04", source: "7月24日参考", code: "M04", name: "铂金灰", kind: "metal", stops: ["#87909a", "#e4e8ed", "#9da5ae", "#f7f7f7"], recommendedBackground: "ink", family: "金属中性色" },
  { id: "ref-metal-05", source: "7月24日参考", code: "M05", name: "玫瑰金", kind: "metal", stops: ["#b87562", "#ffe2d8", "#c98b77", "#f7c0b2"], recommendedBackground: "ink", family: "金属中性色" },
  { id: "ref-metal-06", source: "7月24日参考", code: "M06", name: "暖象牙白", kind: "metal", stops: ["#d5c9b4", "#fff9e9", "#ead8bc", "#fdf0d6"], recommendedBackground: "ink", family: "金属中性色" },
  { id: "ref-metal-07", source: "7月24日参考", code: "M07", name: "珠光幻银", kind: "holo", stops: ["#d5fcff", "#f1ddff", "#ffffff", "#c6e2ff"], recommendedBackground: "ink", family: "金属中性色" },
  { id: "ref-mix-01", source: "7月24日参考", code: "X01", name: "蓝粉跃迁", kind: "gradient", stops: ["#12c5ff", "#7766ff", "#f741bb"], recommendedBackground: "ink", family: "多彩拼色" },
  { id: "ref-mix-02", source: "7月24日参考", code: "X02", name: "青粉紫光", kind: "gradient", stops: ["#11e5d0", "#4f87ff", "#ff43a8"], recommendedBackground: "ink", family: "多彩拼色" },
  { id: "ref-mix-03", source: "7月24日参考", code: "X03", name: "黄蓝对撞", kind: "segmented", stops: ["#c9f217", "#12a6eb"], recommendedBackground: "ink", family: "多彩拼色" },
  { id: "ref-mix-04", source: "7月24日参考", code: "X04", name: "赤黄对撞", kind: "segmented-dark", stops: ["#ff273e", "#ffcf1c", "#ff6b1d"], recommendedBackground: "ink", family: "多彩拼色" },
];

const FAMILY_ORDER = ["蓝紫系", "青绿系", "暖色系", "金属中性色", "多彩拼色"] as const;

function familyOf(preset: Preset): (typeof FAMILY_ORDER)[number] {
  if (preset.family) return preset.family;
  if (["light-02", "light-05", "dark-06", "dark-13"].includes(preset.id)) return "暖色系";
  if (["light-04", "dark-04", "dark-07"].includes(preset.id)) return "青绿系";
  if (["light-08", "light-09", "dark-01", "dark-02", "dark-08", "dark-10", "dark-11", "dark-14", "dark-15"].includes(preset.id)) return "金属中性色";
  if (["light-06", "light-11", "dark-09", "light-05", "dark-13"].includes(preset.id)) return "多彩拼色";
  return "蓝紫系";
}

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
  const familyGroups = useMemo(() => FAMILY_ORDER.map((family) => ({ family, presets: PRESETS.filter((preset) => familyOf(preset) === family) })), []);
  const selectPreset = (preset: Preset) => { setSelectedId(preset.id); setBackground(preset.recommendedBackground); };
  const logo = (preset: Preset, className: string) => <span className={`${className}${preset.kind === "outline" ? " logo-art--outline" : ""}`} style={{ background: logoFill(preset) }} aria-hidden="true" />;
  const renderPaletteGroup = (presets: Preset[]) => <div className="palette-grid">{presets.map((preset) => <button className="palette-button" type="button" key={preset.id} aria-label={`在主 Logo 上预览${preset.name}配色`} aria-pressed={selectedId === preset.id} onClick={() => selectPreset(preset)}><div className="palette-thumbnail" data-background={preset.recommendedBackground}>{logo(preset, "palette-logo-art")}</div><div className="palette-label"><strong>{preset.name}</strong><span>{preset.code}</span></div></button>)}</div>;

  return <main className="studio-shell">
    <header className="studio-header"><div className="brand-lockup"><div className="brand-word" aria-hidden="true">极印</div><div className="brand-copy"><h1>Logo 配色实验室</h1><p>按色系浏览全部配色，点击任意方案即可在主 Logo 上预览</p></div></div><div className="palette-total">{PRESETS.length} 组配色</div></header>
    <section className="preview-panel" aria-label="极印 Logo 主预览"><div className="preview-toolbar"><div className="selected-meta" aria-live="polite"><span className="selected-eyebrow">当前方案</span><div className="selected-title"><strong>{selectedPreset.name}</strong><span>{selectedPreset.source} {selectedPreset.code}</span></div></div><div className="background-switcher" aria-label="预览背景">{([{ id: "paper", label: "浅色" }, { id: "ink", label: "深色" }, { id: "grid", label: "透明格" }] as const).map((item) => <button type="button" key={item.id} aria-pressed={background === item.id} onClick={() => setBackground(item.id)}>{item.label}</button>)}</div></div><div className="logo-stage" data-background={background} role="img" aria-label={`极印主 Logo，${selectedPreset.name}配色`}>{logo(selectedPreset, "main-logo-art")}</div></section>
    {familyGroups.map(({ family, presets }) => <section className="palette-section" aria-labelledby={`${family}-palette-title`} key={family}><div className="section-heading"><h2 id={`${family}-palette-title`}>{family}</h2><p>{presets.length} 组 · 包含原有方案与 7 月 24 日新增参考</p></div>{renderPaletteGroup(presets)}</section>)}
  </main>;
}
