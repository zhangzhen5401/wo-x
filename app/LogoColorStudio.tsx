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
  family?: Family;
};

type Family = "蓝色系" | "蓝紫系" | "青绿色系" | "黄绿色系" | "红橙色系" | "粉紫色系" | "金属中性色" | "多彩组合";

const BASE_PRESETS: Preset[] = [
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

function refPreset(code: string, family: Family, name: string, stops: string[], kind: PresetKind = family === "金属中性色" ? "metal" : "gradient"): Preset {
  return { id: `ref-${code.toLowerCase()}`, source: `新增参考图 ${code[0]}`, code, name, kind, stops, recommendedBackground: "ink", family };
}

const REFERENCE_PRESETS: Preset[] = [
  refPreset("A01", "蓝紫系", "蓝紫电光", ["#3048F0", "#6030F0", "#1878F0"]),
  refPreset("A02", "红橙色系", "珊瑚日落", ["#F07848", "#FF9030", "#F04860"]),
  refPreset("A03", "青绿色系", "青蓝极光", ["#00F0D8", "#30F0F0", "#00C0C0"]),
  refPreset("A04", "多彩组合", "酸绿蓝黄", ["#A8D818", "#00A8F0", "#F0D800"]),
  refPreset("A05", "多彩组合", "玫粉蓝紫", ["#F03090", "#A848F0", "#0078F0"]),
  refPreset("A06", "红橙色系", "赤焰金黄", ["#F01830", "#FF9018", "#F0C000"]),
  refPreset("A07", "蓝紫系", "冰白蓝紫", ["#D8D8FF", "#4878F0", "#7848F0"]),
  refPreset("A08", "红橙色系", "杏橙暖金", ["#F07848", "#F0A848", "#FFD8A8"]),
  refPreset("A09", "青绿色系", "薄荷青绿", ["#D8F0D8", "#18C0A8", "#00C0A8"]),

  refPreset("C01", "蓝色系", "纯钴蓝", ["#0030C0", "#0048F0", "#0048FF"]),
  refPreset("C02", "蓝色系", "天青配白", ["#00C0F0", "#00C0FF", "#FFFFFF"]),
  refPreset("C03", "粉紫色系", "紫粉霓虹", ["#301848", "#D848F0", "#F048F0"]),
  refPreset("C04", "青绿色系", "高亮青蓝", ["#004848", "#00D8D8", "#00F0F0"]),
  refPreset("C05", "蓝紫系", "长春花配白", ["#4878FF", "#C0C0C0", "#FFFFFF"]),
  refPreset("C06", "粉紫色系", "粉晶配白", ["#FF90F0", "#F0F0F0", "#FFFFFF"]),
  refPreset("C07", "蓝紫系", "薰衣草紫", ["#7860A8", "#A890F0", "#C090FF"]),
  refPreset("C08", "蓝紫系", "宝蓝紫配白", ["#4878F0", "#C0C0C0", "#FFFFFF"]),
  refPreset("C09", "青绿色系", "水绿配白", ["#30C0C0", "#48D8C0", "#C0F0F0"]),
  refPreset("C10", "蓝色系", "冰蓝配白", ["#A8D8F0", "#C0F0FF", "#FFFFFF"]),
  refPreset("C11", "多彩组合", "蓝青玫粉", ["#3090FF", "#4890FF", "#FF78C0"]),
  refPreset("C12", "多彩组合", "天青紫霞", ["#18C0FF", "#7848C0", "#A860FF"]),
  refPreset("C13", "蓝色系", "雪白冰蓝", ["#F0F0FF", "#D8F0FF", "#90A8C0"]),
  refPreset("C14", "蓝紫系", "紫蓝柔光", ["#6078F0", "#A878F0", "#C078FF"]),
  refPreset("C15", "多彩组合", "青蓝紫渐变", ["#60D8FF", "#30A8FF", "#7848F0"]),

  refPreset("D01", "红橙色系", "烈焰橙红", ["#F04830", "#FF6030", "#FF7830"]),
  refPreset("D02", "红橙色系", "珊瑚橙黄", ["#FF6060", "#FF7848", "#FFC030"]),
  refPreset("D03", "红橙色系", "琥珀橙", ["#F09000", "#FFA800", "#F0A800"]),
  refPreset("D04", "粉紫色系", "红莓粉", ["#F04860", "#F06060", "#FF3060"]),
  refPreset("D05", "红橙色系", "金橘", ["#FFA818", "#FFA830", "#FF7830"]),
  refPreset("D06", "粉紫色系", "珊瑚粉", ["#F07878", "#FF78A8", "#F078A8"]),
  refPreset("D07", "红橙色系", "蜜桃金黄", ["#FF9060", "#FFC030", "#FFD8A8"]),
  refPreset("D08", "红橙色系", "正红玫色", ["#F01848", "#F03048", "#FF3048"]),
  refPreset("D09", "粉紫色系", "玫粉珊瑚", ["#F048A8", "#FF60C0", "#F07860"]),
  refPreset("D10", "红橙色系", "深琥珀", ["#C07800", "#F09000", "#FFA800"]),
  refPreset("D11", "粉紫色系", "玫粉橙霞", ["#F03090", "#F07860", "#F09030"]),
  refPreset("D12", "红橙色系", "朱红象牙", ["#F04830", "#FF4830", "#FFD8A8"]),
  refPreset("D13", "金属中性色", "哑光香槟金", ["#C0A860", "#D8A860", "#F0C078"]),
  refPreset("D14", "粉紫色系", "烟粉玫瑰", ["#C04860", "#D86078", "#F06078"]),
  refPreset("D15", "红橙色系", "橙红配白", ["#FF4830", "#FF6030", "#FFFFFF"]),
  refPreset("D16", "金属中性色", "金黄配白", ["#FFC018", "#F0F0F0", "#FFFFFF"]),
  refPreset("D17", "粉紫色系", "珊瑚粉配白", ["#F07878", "#FF9078", "#FFFFFF"]),
  refPreset("D18", "红橙色系", "正红配白", ["#F03030", "#F0F0F0", "#FFFFFF"]),
  refPreset("D19", "粉紫色系", "浅珊瑚配白", ["#F07878", "#FF9078", "#FFFFFF"]),
  refPreset("D20", "多彩组合", "金黄粉白", ["#FFC018", "#F060A0", "#FFFFFF"]),

  refPreset("E01", "黄绿色系", "酸性黄绿", ["#A8D818", "#C0D818", "#C0F018"]),
  refPreset("E02", "青绿色系", "浅薄荷", ["#78A890", "#90D8C0", "#A8F0D8"]),
  refPreset("E03", "青绿色系", "翡翠青", ["#00D8C0", "#18D8A8", "#30C0A8"]),
  refPreset("E04", "青绿色系", "深翡翠", ["#004830", "#00A878", "#18C078"]),
  refPreset("E05", "蓝色系", "晴空蓝", ["#48A8F0", "#60C0F0", "#78D8FF"]),
  refPreset("E06", "黄绿色系", "嫩叶黄绿", ["#A8D848", "#C0D848", "#D8F090"]),
  refPreset("E07", "金属中性色", "雾银", ["#909090", "#A8A8A8", "#C0C0C0"]),
  refPreset("E08", "金属中性色", "奶油香槟", ["#D8C090", "#F0D8A8", "#606048"]),
  refPreset("E09", "金属中性色", "裸粉香槟", ["#D8A890", "#F0C0A8", "#F0D8C0"]),
  refPreset("E10", "蓝紫系", "冰蓝薰衣草", ["#4890F0", "#787890", "#D8D8FF"]),
  refPreset("E11", "蓝紫系", "电紫蓝", ["#6060F0", "#6078F0", "#7860F0"]),
  refPreset("E12", "多彩组合", "玫粉橙霞", ["#F03090", "#F04878", "#FF8A38"]),
  refPreset("E13", "蓝色系", "灰蓝青", ["#4890A8", "#60A8D8", "#60C0F0"]),
  refPreset("E14", "金属中性色", "纯白银", ["#909090", "#F0F0F0", "#FFFFFF"]),
  refPreset("E15", "金属中性色", "深石墨", ["#303048", "#304848", "#486060"]),

  refPreset("F01", "蓝色系", "皇家蓝", ["#003078", "#0048C0", "#0060FF"]),
  refPreset("F02", "蓝紫系", "靛蓝紫", ["#303090", "#4848F0", "#6048F0"]),
  refPreset("F03", "蓝色系", "电光青蓝", ["#00C0D8", "#00D8F0", "#00F0FF"]),
  refPreset("F04", "青绿色系", "荧光青绿", ["#00F0C0", "#00F0D8", "#00F0F0"]),
  refPreset("F05", "蓝色系", "冰湖蓝", ["#78C0D8", "#90D8F0", "#90D8FF"]),
  refPreset("F06", "青绿色系", "浅薄荷青", ["#489078", "#78F0C0", "#78FFD8"]),
  refPreset("F07", "蓝紫系", "柔紫丁香", ["#9078C0", "#C090F0", "#C0A8FF"]),
  refPreset("F08", "蓝色系", "深电蓝", ["#0030A8", "#0048F0", "#0048FF"]),
  refPreset("F09", "青绿色系", "深海青", ["#00D8A8", "#00D8C0", "#18C0C0"]),
  refPreset("F10", "蓝紫系", "长春花蓝", ["#4860C0", "#6060D8", "#6078F0"]),
  refPreset("F11", "多彩组合", "天青紫光", ["#48D8FF", "#7878F0", "#9060F0"]),
  refPreset("F12", "多彩组合", "蓝粉对撞", ["#0078FF", "#F048A8", "#A83078"]),
  refPreset("F13", "蓝色系", "湖光青蓝", ["#00C0F0", "#00D8F0", "#00F0FF"]),
  refPreset("F14", "多彩组合", "青紫跃迁", ["#18D8F0", "#6030A8", "#9030F0"]),
  refPreset("F15", "多彩组合", "蓝紫玫粉", ["#4878F0", "#D860D8", "#F060C0"]),

  refPreset("G01", "金属中性色", "镜面银", ["#A8A8A8", "#D8D8D8", "#F0F0F0"]),
  refPreset("G02", "金属中性色", "枪灰钛", ["#303048", "#484860", "#607878"]),
  refPreset("G03", "金属中性色", "香槟金", ["#A89078", "#C0A890", "#D8C0A8"]),
  refPreset("G04", "金属中性色", "玫瑰金", ["#C09078", "#D8A890", "#D8A8A8"]),
  refPreset("G05", "金属中性色", "古铜橙", ["#A86048", "#C07848", "#C09060"]),
  refPreset("G06", "金属中性色", "象牙暖白", ["#D8D8C0", "#F0D8C0", "#F0F0D8"]),
  refPreset("G07", "金属中性色", "砂岩米金", ["#909078", "#A8A890", "#C0A890"]),
  refPreset("G08", "金属中性色", "冷钢蓝灰", ["#607878", "#789090", "#90A8A8"]),
  refPreset("G09", "金属中性色", "鼠尾草灰绿", ["#789078", "#90A890", "#A8A890"]),
  refPreset("G10", "金属中性色", "淡紫银", ["#C0C0C0", "#C0C0D8", "#D8C0D8"]),
  refPreset("G11", "金属中性色", "黑铬", ["#303030", "#606060", "#909090"]),
  refPreset("G12", "金属中性色", "海军蓝金", ["#303048", "#304860", "#C0A890"]),
  refPreset("G13", "金属中性色", "珠光白", ["#909090", "#D8D8F0", "#F0F0F0"]),
  refPreset("G14", "金属中性色", "灰粉玫瑰金", ["#786060", "#907878", "#C0A890"]),
  refPreset("G15", "金属中性色", "青钢渐变", ["#304848", "#6090A8", "#78C0C0"]),
];

const PRESETS = [...BASE_PRESETS, ...REFERENCE_PRESETS];
const FAMILY_ORDER: Family[] = ["蓝色系", "蓝紫系", "青绿色系", "黄绿色系", "红橙色系", "粉紫色系", "金属中性色", "多彩组合"];

function familyOf(preset: Preset): Family {
  if (preset.family) return preset.family;
  if (["light-03", "light-10", "light-12", "dark-03"].includes(preset.id)) return "蓝色系";
  if (["light-07", "dark-05", "dark-12"].includes(preset.id)) return "蓝紫系";
  if (["light-04", "dark-04"].includes(preset.id)) return "青绿色系";
  if (["dark-07"].includes(preset.id)) return "黄绿色系";
  if (["light-02", "dark-06"].includes(preset.id)) return "红橙色系";
  if (["light-08", "light-09", "dark-01", "dark-02", "dark-08", "dark-10", "dark-11", "dark-14", "dark-15", "light-01"].includes(preset.id)) return "金属中性色";
  return "多彩组合";
}

const SLOGAN_GROUPS = [
  { name: "个人中意", items: ["极印随行，美好发生", "随时随地，即刻极印", "以极质，印时光"] },
  { name: "创意生活", items: ["让创意触手可得", "每一张，都有意思", "灵感落地，就用极印", "让生活更出片", "随时随地玩创意", "小日常，大精彩", "灵感不设限", "灵感上线，快乐无限", "玩创意，选极印", "年轻人的创意搭子", "印你所爱，贴你所想", "想印就印，想贴就贴", "所想即印，所爱即贴", "更会玩，更出片", "好时光，自有极印收藏", "每一瞬热爱，都能即刻印出来", "爱意有迹可循，美好即刻可印", "随时随地，即刻极印", "一瞬光影，一印极美", "以极质，印时光", "方寸光影，尽在极印"] },
  { name: "情感温度", items: ["把爱留在看得见的地方", "让陪伴多一种方式", "小小一张，满满心意", "让想念触手可及", "把温暖留在身边", "把平凡日子变珍藏", "给生活加点料"] },
  { name: "极印品牌", items: ["极印，让创意有形", "极印，让美好发生", "极印一下，快乐无限", "极印一下，想象成真", "极印，让喜欢看得见", "极印随行，美好发生"] },
  { name: "照片打印", items: ["让照片重新有温度", "这一刻，值得打印", "让回忆真实可见", "随手拍，马上印", "拍下美好，立刻拥有", "把此刻变成永远", "每一张都有故事", "让喜欢看得见"] },
  { name: "创意贴纸", items: ["想怎么贴，就怎么切", "想法有形，创意成真", "灵感一动，创意成形", "让创意落地成形", "灵感，即刻成形", "从记录到创造"] },
  { name: "广告词", items: ["灵感来了，马上印", "拍得好，更要印得好", "创意不等待", "打印，从此更好玩", "让每个想法都有形", "让表达更简单", "让灵感随时发生", "有趣不该只在屏幕里", "把这一刻拿在手里", "小小贴纸，大大想象", "想印就印，想做就做"] },
] as const;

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
  const [activeFamily, setActiveFamily] = useState<Family>("蓝色系");
  const [activeSloganGroup, setActiveSloganGroup] = useState("个人中意");
  const [selectedSlogan, setSelectedSlogan] = useState("极印随行，美好发生");
  const selectedPreset = useMemo(() => PRESETS.find((preset) => preset.id === selectedId) ?? PRESETS[2], [selectedId]);
  const visiblePresets = useMemo(() => PRESETS.filter((preset) => familyOf(preset) === activeFamily), [activeFamily]);
  const visibleSlogans = useMemo(() => SLOGAN_GROUPS.find((group) => group.name === activeSloganGroup)?.items ?? SLOGAN_GROUPS[0].items, [activeSloganGroup]);
  const selectPreset = (preset: Preset) => { setSelectedId(preset.id); setBackground(preset.recommendedBackground); };
  const logo = (preset: Preset, className: string) => <span className={`${className}${preset.kind === "outline" ? " logo-art--outline" : ""}`} style={{ background: logoFill(preset) }} aria-hidden="true" />;
  const renderPaletteGroup = (presets: Preset[]) => <div className="palette-grid">{presets.map((preset) => <button className="palette-button" type="button" key={preset.id} aria-label={`在主 Logo 上预览${preset.name}配色`} aria-pressed={selectedId === preset.id} onClick={() => selectPreset(preset)}><div className="palette-thumbnail" data-background={preset.recommendedBackground}>{logo(preset, "palette-logo-art")}</div><div className="palette-label"><strong>{preset.name}</strong><span>{preset.code}</span></div></button>)}</div>;

  return <main className="studio-shell">
    <header className="studio-header"><div className="brand-lockup"><div className="brand-word" aria-hidden="true">极印</div><div className="brand-copy"><h1>Logo 与 Slogan 组合实验室</h1><p>在同一预览中组合 Logo 配色与品牌口号</p></div></div><div className="palette-total">{PRESETS.length} 组配色 · 62 条口号</div></header>
    <div className="customizer-layout">
      <div className="preview-column">
        <section className="preview-panel" aria-label="极印 Logo 与 Slogan 主预览">
          <div className="preview-toolbar"><div className="selected-meta" aria-live="polite"><span className="selected-eyebrow">当前组合</span><div className="selected-title"><strong>{selectedPreset.name}</strong><span>{selectedPreset.code} · {selectedSlogan}</span></div></div><div className="background-switcher" aria-label="预览背景">{([{ id: "paper", label: "浅色" }, { id: "ink", label: "深色" }, { id: "grid", label: "透明格" }] as const).map((item) => <button type="button" key={item.id} aria-pressed={background === item.id} onClick={() => setBackground(item.id)}>{item.label}</button>)}</div></div>
          <div className="logo-stage" data-background={background} role="img" aria-label={`极印主 Logo，${selectedPreset.name}配色，口号：${selectedSlogan}`}><div className="logo-preview-combo">{logo(selectedPreset, "main-logo-art")}<p className="preview-slogan" style={{ background: logoFill(selectedPreset) }}>{selectedSlogan}</p></div></div>
          <div className="preview-foot"><span>{selectedPreset.source} · {selectedPreset.code}</span><span>{activeSloganGroup}</span></div>
        </section>
      </div>

      <div className="selection-columns">
        <section className="selection-panel color-selection-panel" aria-labelledby="color-panel-title">
          <div className="selection-panel-head"><div><span>01</span><h2 id="color-panel-title">选择 Logo 配色</h2></div><b>{visiblePresets.length} 组</b></div>
          <div className="choice-tabs" aria-label="配色色系">{FAMILY_ORDER.map((family) => <button type="button" key={family} aria-pressed={activeFamily === family} onClick={() => setActiveFamily(family)}>{family}</button>)}</div>
          <div className="selection-scroll">{renderPaletteGroup(visiblePresets)}</div>
        </section>

        <section className="selection-panel slogan-selection-panel" aria-labelledby="slogan-panel-title">
          <div className="selection-panel-head"><div><span>02</span><h2 id="slogan-panel-title">选择 Slogan</h2></div><b>{visibleSlogans.length} 条</b></div>
          <div className="choice-tabs" aria-label="Slogan 分类">{SLOGAN_GROUPS.map((group) => <button type="button" key={group.name} aria-pressed={activeSloganGroup === group.name} onClick={() => setActiveSloganGroup(group.name)}>{group.name}</button>)}</div>
          <div className="selection-scroll slogan-list">{visibleSlogans.map((slogan, index) => <button type="button" key={`${activeSloganGroup}-${slogan}-${index}`} aria-pressed={selectedSlogan === slogan} onClick={() => setSelectedSlogan(slogan)}><span>{String(index + 1).padStart(2, "0")}</span><strong>{slogan}</strong></button>)}</div>
        </section>
      </div>
    </div>
  </main>;
}
