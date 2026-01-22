import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "검정고시 튜터 - 자동 학습 추적 및 평가 시스템",
  description: "한국교육과정평가원 기출문제 기반 검정고시 자동 학습 추적, 채점, 진단, 평가 프로그램",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
