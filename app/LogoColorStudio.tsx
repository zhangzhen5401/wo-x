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

type SceneKind = "plain" | "apparel" | "soft" | "paper" | "hard" | "plastic" | "metal" | "wood" | "leather" | "space" | "screen";
type SceneGroup = { id: SceneKind; name: string; items: string[] };

const SCENE_GROUPS: SceneGroup[] = [
  { id: "apparel", name: "服饰", items: ["工服", "POLO 衫", "冲锋衣", "卫衣", "西装胸标", "球衣"] },
  { id: "soft", name: "软装周边", items: ["帆布包", "涤纶帆布袋", "抱枕", "窗帘", "桌旗", "地毯"] },
  { id: "paper", name: "纸质 / 纸制包装", items: ["VI 基础物料", "名片", "信纸", "信封", "档案袋", "笔记本", "便签", "文件夹", "宣传单页", "三折页", "画册", "海报", "吊旗", "门票", "邀请函", "牛皮纸礼盒", "彩盒", "手提纸袋", "产品吊牌", "不干胶贴纸"] },
  { id: "hard", name: "硬质涂层耗材", items: ["马克杯", "陶瓷盘", "茶具", "陶瓷摆件", "铝合金标牌", "不锈钢铭牌", "金属工牌", "铝制冰箱贴", "奖牌", "密度板拼图", "木质鼠标垫", "涂层石板画", "亚克力板材"] },
  { id: "plastic", name: "塑料 / 亚克力 / 硅胶", items: ["前台形象墙", "导视牌", "立牌", "工牌", "展示牌", "橱窗贴", "塑料水杯", "U 盘外壳", "鼠标", "手机壳", "钥匙扣", "收纳盒", "硅胶手环", "鼠标垫", "杯垫", "防水手机套"] },
  { id: "metal", name: "金属 / 五金 / 玻璃", items: ["不锈钢保温杯", "金属徽章", "胸针", "皮质金属铭牌", "门锁标牌", "玻璃杯", "玻璃花瓶", "橱窗玻璃贴膜", "玻璃隔断", "镜子印标"] },
  { id: "wood", name: "木质 / 竹木", items: ["木盒礼盒", "实木摆件", "竹木书签", "木质台历", "砧板", "展示木托"] },
  { id: "leather", name: "皮革 / 仿皮", items: ["皮质笔记本", "皮制工牌套", "钱包", "皮带", "沙发", "皮质礼盒内衬"] },
  { id: "space", name: "户外门头 & 空间", items: ["不锈钢发光字", "PVC 字", "亚克力灯箱", "门头招牌", "园区导视牌", "电梯标牌", "楼层指示牌", "停车场标识", "形象背景墙", "企业文化墙", "玻璃防撞条", "地贴", "涤纶背景布", "旗帜（道旗 / 刀旗 / 注水旗）", "绶带", "马甲"] },
  { id: "screen", name: "电子数码屏幕", items: ["官网", "小程序", "公众号封面", "PPT 模板", "H5 页面", "LED 大屏", "电视背景屏", "直播间屏幕", "电脑桌面壁纸", "短视频片头水印"] },
];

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
  const [sceneKind, setSceneKind] = useState<SceneKind>("plain");
  const [sceneName, setSceneName] = useState("纯色预览");
  const [activeSceneGroup, setActiveSceneGroup] = useState<SceneKind>("apparel");
  const selectedPreset = useMemo(() => PRESETS.find((preset) => preset.id === selectedId) ?? PRESETS[2], [selectedId]);
  const lightPresets = useMemo(() => PRESETS.filter((preset) => preset.source === "浅底方案"), []);
  const darkPresets = useMemo(() => PRESETS.filter((preset) => preset.source === "深底方案"), []);
  const selectPreset = (preset: Preset) => { setSelectedId(preset.id); setBackground(preset.recommendedBackground); };
  const logo = (preset: Preset, className: string) => <span className={`${className}${preset.kind === "outline" ? " logo-art--outline" : ""}`} style={{ background: logoFill(preset) }} aria-hidden="true" />;
  const renderPaletteGroup = (presets: Preset[]) => <div className="palette-grid">{presets.map((preset) => <button className="palette-button" type="button" key={preset.id} aria-label={`在主 Logo 上预览${preset.name}配色`} aria-pressed={selectedId === preset.id} onClick={() => selectPreset(preset)}><div className="palette-thumbnail" data-background={preset.recommendedBackground}>{logo(preset, "palette-logo-art")}</div><div className="palette-label"><strong>{preset.name}</strong><span>{preset.code}</span></div></button>)}</div>;

  const activeGroup = SCENE_GROUPS.find((group) => group.id === activeSceneGroup) ?? SCENE_GROUPS[0];

  return <main className="studio-shell">
    <header className="studio-header"><div className="brand-lockup"><div className="brand-word" aria-hidden="true">极印</div><div className="brand-copy"><h1>Logo 配色实验室</h1><p>点击下方任意方案，直接在主 Logo 上查看完整效果</p></div></div><div className="palette-total">27 组配色</div></header>
    <section className="preview-panel" aria-label="极印 Logo 主预览"><div className="preview-toolbar"><div className="selected-meta" aria-live="polite"><span className="selected-eyebrow">当前方案 · {sceneName}</span><div className="selected-title"><strong>{selectedPreset.name}</strong><span>{selectedPreset.source} {selectedPreset.code}</span></div></div><div className="background-switcher" aria-label="预览背景">{([{ id: "paper", label: "浅色" }, { id: "ink", label: "深色" }, { id: "grid", label: "透明格" }] as const).map((item) => <button type="button" key={item.id} aria-pressed={background === item.id} onClick={() => { setBackground(item.id); setSceneKind("plain"); setSceneName("纯色预览"); }}>{item.label}</button>)}</div></div><div className="scene-picker" aria-label="应用场景背景"><div className="scene-picker-title"><strong>应用场景背景</strong><span>选择物料，预览 Logo 落在真实材质中的视觉效果</span></div><div className="scene-group-tabs">{SCENE_GROUPS.map((group) => <button type="button" key={group.id} aria-pressed={activeSceneGroup === group.id} onClick={() => setActiveSceneGroup(group.id)}>{group.name}</button>)}</div><div className="scene-item-list"><button type="button" aria-pressed={sceneKind === "plain"} onClick={() => { setSceneKind("plain"); setSceneName("纯色预览"); }}>纯色预览</button>{activeGroup.items.map((item) => <button type="button" key={item} aria-pressed={sceneKind === activeGroup.id && sceneName === item} onClick={() => { setSceneKind(activeGroup.id); setSceneName(item); }}>{item}</button>)}</div></div><div className="logo-stage" data-background={sceneKind === "plain" ? background : "scene"} data-scene={sceneKind} role="img" aria-label={`极印 Logo，${selectedPreset.name}配色，${sceneName}应用场景`}><span className="scene-prop" aria-hidden="true" />{sceneKind !== "plain" && <span className="scene-item-badge">正在预览 · {sceneName}</span>}<span className="scene-caption">{sceneKind !== "plain" && sceneName}</span>{logo(selectedPreset, "main-logo-art")}</div></section>
    <section className="palette-section" aria-labelledby="light-palette-title"><div className="section-heading"><h2 id="light-palette-title">浅底配色</h2><p>对应第二张参考图 · 12 组</p></div>{renderPaletteGroup(lightPresets)}</section>
    <section className="palette-section" aria-labelledby="dark-palette-title"><div className="section-heading"><h2 id="dark-palette-title">深底配色</h2><p>对应第三张参考图 · 15 组</p></div>{renderPaletteGroup(darkPresets)}</section>
  </main>;
}
