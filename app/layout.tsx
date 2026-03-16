import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "看小说记单词 - 沉浸式英语学习",
  description: "通过阅读中英混排小说，轻松记忆雅思/考研英语单词",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
