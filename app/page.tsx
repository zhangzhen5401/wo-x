import type { Metadata } from "next";
import LogoColorStudio from "./LogoColorStudio";

export const metadata: Metadata = {
  title: "极印 Logo 配色实验室",
  description: "在极印官方 Logo 上实时预览 27 组品牌配色与材质效果。",
};

export default function Home() {
  return <LogoColorStudio />;
}
