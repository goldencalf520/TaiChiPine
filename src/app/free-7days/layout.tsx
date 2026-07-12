import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "松身七日 · 免费",
  description:
    "7 天 × 20 分钟，从感受呼吸到释放肩颈。Day 1 无需注册，直接开始跟练。",
};

export default function Free7DaysLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
