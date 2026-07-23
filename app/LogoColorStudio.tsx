"use client";

import { useEffect, useMemo, useRef, useState } from "react";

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

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function createLogoMask(image: HTMLImageElement) {
  const scan = document.createElement("canvas");
  scan.width = image.naturalWidth;
  scan.height = image.naturalHeight;
  const scanContext = scan.getContext("2d", { willReadFrequently: true });
  if (!scanContext) return null;

  scanContext.drawImage(image, 0, 0);
  const source = scanContext.getImageData(0, 0, scan.width, scan.height);
  const pixels = source.data;
  let minX = scan.width;
  let minY = scan.height;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < scan.height; y += 2) {
    for (let x = 0; x < scan.width; x += 2) {
      const index = (y * scan.width + x) * 4;
      const luminance =
        pixels[index] * 0.2126 +
        pixels[index + 1] * 0.7152 +
        pixels[index + 2] * 0.0722;
      if (luminance < 235) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
    }
  }

  const padding = 4;
  const crop = {
    x: clamp(minX - padding, 0, scan.width),
    y: clamp(minY - padding, 0, scan.height),
    width: clamp(maxX - minX + padding * 2, 1, scan.width),
    height: clamp(maxY - minY + padding * 2, 1, scan.height),
  };
  const mask = document.createElement("canvas");
  mask.width = crop.width;
  mask.height = crop.height;
  const context = mask.getContext("2d", { willReadFrequently: true });
  if (!context) return null;

  context.drawImage(
    scan,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    crop.width,
    crop.height,
  );
  const maskData = context.getImageData(0, 0, crop.width, crop.height);
  const maskPixels = maskData.data;
  for (let index = 0; index < maskPixels.length; index += 4) {
    const luminance =
      maskPixels[index] * 0.2126 +
      maskPixels[index + 1] * 0.7152 +
      maskPixels[index + 2] * 0.0722;
    const alpha = clamp((248 - luminance) * 1.28, 0, 255);
    maskPixels[index] = 255;
    maskPixels[index + 1] = 255;
    maskPixels[index + 2] = 255;
    maskPixels[index + 3] = alpha;
  }
  context.putImageData(maskData, 0, 0);
  return mask;
}

function makeGradient(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  stops: string[],
) {
  const gradient = context.createLinearGradient(0, 0, width, height);
  if (stops.length === 1) {
    gradient.addColorStop(0, stops[0]);
    gradient.addColorStop(1, stops[0]);
  } else {
    stops.forEach((color, index) => {
      gradient.addColorStop(index / (stops.length - 1), color);
    });
  }
  return gradient;
}

function makeHardGradient(
  context: CanvasRenderingContext2D,
  width: number,
  entries: Array<[number, string]>,
) {
  const gradient = context.createLinearGradient(0, 0, width, 0);
  entries.forEach(([position, color]) => gradient.addColorStop(position, color));
  return gradient;
}

function paintPreset(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  preset: Preset,
) {
  context.clearRect(0, 0, width, height);

  if (preset.kind === "stripes") {
    const stripeHeight = Math.max(4, Math.round(height / 25));
    context.fillStyle = makeGradient(context, width, height, preset.stops);
    for (let y = 0; y < height; y += stripeHeight * 2) {
      context.fillRect(0, y, width, stripeHeight);
    }
    return;
  }

  if (preset.kind === "dots") {
    const gap = Math.max(7, Math.round(height / 17));
    const radius = Math.max(1.5, gap * 0.24);
    context.fillStyle = preset.stops[0];
    for (let y = gap / 2; y < height; y += gap) {
      for (let x = gap / 2; x < width; x += gap) {
        context.beginPath();
        context.arc(
          x + ((Math.floor(y / gap) % 2) * gap * 0.4),
          y,
          radius,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
    }
    return;
  }

  if (preset.kind === "facets") {
    const columns = 16;
    const rows = 7;
    const cellWidth = width / columns;
    const cellHeight = height / rows;
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const colorA =
          preset.stops[(row * 3 + column * 5) % preset.stops.length];
        const colorB =
          preset.stops[(row * 7 + column * 2 + 1) % preset.stops.length];
        const x = column * cellWidth;
        const y = row * cellHeight;
        context.fillStyle = colorA;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + cellWidth, y);
        context.lineTo(x, y + cellHeight);
        context.closePath();
        context.fill();
        context.fillStyle = colorB;
        context.beginPath();
        context.moveTo(x + cellWidth, y);
        context.lineTo(x + cellWidth, y + cellHeight);
        context.lineTo(x, y + cellHeight);
        context.closePath();
        context.fill();
      }
    }
    return;
  }

  if (preset.kind === "segmented") {
    context.fillStyle = makeHardGradient(context, width, [
      [0, "#f31e1e"],
      [0.31, "#f31e1e"],
      [0.34, "#0f48bd"],
      [0.49, "#0f48bd"],
      [0.52, "#f31e1e"],
      [0.7, "#f31e1e"],
      [0.73, "#0f48bd"],
      [1, "#0f48bd"],
    ]);
  } else if (preset.kind === "rainbow") {
    context.fillStyle = makeHardGradient(context, width, [
      [0, "#ff9b0c"],
      [0.2, "#ff9b0c"],
      [0.23, "#ef258a"],
      [0.34, "#ef258a"],
      [0.37, "#0aa6e5"],
      [0.49, "#0aa6e5"],
      [0.52, "#ff9b0c"],
      [0.6, "#ff9b0c"],
      [0.63, "#ef258a"],
      [0.72, "#ef258a"],
      [0.75, "#0aa6e5"],
      [0.86, "#0aa6e5"],
      [0.89, "#22ad60"],
      [1, "#22ad60"],
    ]);
  } else if (preset.kind === "segmented-dark") {
    context.fillStyle = makeHardGradient(context, width, [
      [0, "#ff6571"],
      [0.23, "#ff6571"],
      [0.26, "#ffc332"],
      [0.34, "#ffc332"],
      [0.37, "#21bcb9"],
      [0.49, "#21bcb9"],
      [0.52, "#ffad28"],
      [0.62, "#ffad28"],
      [0.65, "#21bcb9"],
      [0.8, "#21bcb9"],
      [0.83, "#ff6571"],
      [1, "#ff6571"],
    ]);
  } else {
    context.fillStyle = makeGradient(context, width, height, preset.stops);
  }
  context.fillRect(0, 0, width, height);

  if (preset.kind === "brushed" || preset.kind === "paper") {
    context.save();
    context.globalAlpha = preset.kind === "paper" ? 0.18 : 0.22;
    for (let y = 0; y < height; y += 3) {
      context.fillStyle = y % 9 === 0 ? "#ffffff" : "#5d4618";
      context.fillRect(0, y, width, 1);
    }
    context.restore();
  }

  if (preset.kind === "holo") {
    context.save();
    context.globalAlpha = 0.28;
    const sheen = context.createLinearGradient(0, height, width, 0);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(0.46, "#ffffff");
    sheen.addColorStop(0.53, "#ffffff");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = sheen;
    context.fillRect(0, 0, width, height);
    context.restore();
  }
}

function drawLogo(
  canvas: HTMLCanvasElement,
  mask: HTMLCanvasElement,
  preset: Preset,
) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const ratio = mask.width / mask.height;
  const maxWidth = canvas.width * 0.9;
  const maxHeight = canvas.height * 0.62;
  let drawWidth = maxWidth;
  let drawHeight = drawWidth / ratio;
  if (drawHeight > maxHeight) {
    drawHeight = maxHeight;
    drawWidth = drawHeight * ratio;
  }
  const x = (canvas.width - drawWidth) / 2;
  const y = (canvas.height - drawHeight) / 2;

  const paint = document.createElement("canvas");
  paint.width = Math.max(1, Math.round(drawWidth));
  paint.height = Math.max(1, Math.round(drawHeight));
  const paintContext = paint.getContext("2d");
  if (!paintContext) return;
  paintPreset(paintContext, paint.width, paint.height, preset);
  paintContext.globalCompositeOperation = "destination-in";
  paintContext.drawImage(mask, 0, 0, paint.width, paint.height);
  paintContext.globalCompositeOperation = "source-over";

  context.clearRect(0, 0, canvas.width, canvas.height);
  if (preset.kind === "outline") {
    context.save();
    context.globalAlpha = 0.85;
    context.filter = `blur(${Math.max(4, canvas.height / 34)}px)`;
    context.shadowColor = "#2685ff";
    context.shadowBlur = Math.max(9, canvas.height / 15);
    context.drawImage(paint, x, y, drawWidth, drawHeight);
    context.restore();
    context.save();
    context.shadowColor = "#1f79ef";
    context.shadowBlur = Math.max(4, canvas.height / 35);
    context.drawImage(paint, x, y, drawWidth, drawHeight);
    context.restore();
  } else {
    context.drawImage(paint, x, y, drawWidth, drawHeight);
  }
}

export default function LogoColorStudio() {
  const mainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const thumbnailRefs = useRef<Record<string, HTMLCanvasElement | null>>({});
  const maskRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);
  const [selectedId, setSelectedId] = useState("light-03");
  const [background, setBackground] = useState<BackgroundMode>("paper");

  const selectedPreset = useMemo(
    () => PRESETS.find((preset) => preset.id === selectedId) ?? PRESETS[2],
    [selectedId],
  );
  const lightPresets = useMemo(
    () => PRESETS.filter((preset) => preset.source === "浅底方案"),
    [],
  );
  const darkPresets = useMemo(
    () => PRESETS.filter((preset) => preset.source === "深底方案"),
    [],
  );

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const mask = createLogoMask(image);
      if (!mask) return;
      maskRef.current = mask;
      setReady(true);
    };
    image.src = "/jiyin-logo-source.png";
  }, []);

  useEffect(() => {
    const mask = maskRef.current;
    if (!ready || !mask) return;
    const mainCanvas = mainCanvasRef.current;
    if (mainCanvas) drawLogo(mainCanvas, mask, selectedPreset);
    PRESETS.forEach((preset) => {
      const thumbnail = thumbnailRefs.current[preset.id];
      if (thumbnail) drawLogo(thumbnail, mask, preset);
    });
  }, [ready, selectedPreset]);

  function selectPreset(preset: Preset) {
    setSelectedId(preset.id);
    setBackground(preset.recommendedBackground);
  }

  function renderPaletteGroup(presets: Preset[]) {
    return (
      <div className="palette-grid">
        {presets.map((preset) => {
          const selected = selectedId === preset.id;
          return (
            <button
              className="palette-button"
              type="button"
              key={preset.id}
              aria-label={`在主 Logo 上预览${preset.name}配色`}
              aria-pressed={selected}
              onClick={() => selectPreset(preset)}
            >
              <div
                className="palette-thumbnail"
                data-background={preset.recommendedBackground}
              >
                <canvas
                  ref={(node) => {
                    thumbnailRefs.current[preset.id] = node;
                  }}
                  width="320"
                  height="90"
                  aria-hidden="true"
                />
              </div>
              <div className="palette-label">
                <strong>{preset.name}</strong>
                <span>{preset.code}</span>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <main className="studio-shell">
      <header className="studio-header">
        <div className="brand-lockup">
          <div className="brand-word" aria-hidden="true">
            极印
          </div>
          <div className="brand-copy">
            <h1>Logo 配色实验室</h1>
            <p>点击下方任意方案，直接在主 Logo 上查看完整效果</p>
          </div>
        </div>
        <div className="palette-total">27 组配色</div>
      </header>

      <section className="preview-panel" aria-label="极印 Logo 主预览">
        <div className="preview-toolbar">
          <div className="selected-meta" aria-live="polite">
            <span className="selected-eyebrow">当前方案</span>
            <div className="selected-title">
              <strong>{selectedPreset.name}</strong>
              <span>
                {selectedPreset.source} {selectedPreset.code}
              </span>
            </div>
          </div>
          <div className="background-switcher" aria-label="预览背景">
            {[
              { id: "paper" as const, label: "浅色" },
              { id: "ink" as const, label: "深色" },
              { id: "grid" as const, label: "透明格" },
            ].map((item) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={background === item.id}
                onClick={() => setBackground(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="logo-stage" data-background={background}>
          <canvas
            ref={mainCanvasRef}
            className="main-logo-canvas"
            width="1440"
            height="400"
            role="img"
            aria-label={`极印主 Logo，${selectedPreset.name}配色`}
          />
          {!ready && <div className="logo-loader">正在载入品牌 Logo…</div>}
        </div>
      </section>

      <section className="palette-section" aria-labelledby="light-palette-title">
        <div className="section-heading">
          <h2 id="light-palette-title">浅底配色</h2>
          <p>对应第二张参考图 · 12 组</p>
        </div>
        {renderPaletteGroup(lightPresets)}
      </section>

      <section className="palette-section" aria-labelledby="dark-palette-title">
        <div className="section-heading">
          <h2 id="dark-palette-title">深底配色</h2>
          <p>对应第三张参考图 · 15 组</p>
        </div>
        {renderPaletteGroup(darkPresets)}
      </section>
    </main>
  );
}
