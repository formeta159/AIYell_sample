import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// 본문용 산세리프 (한글)
const sans = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

// 제목용 세리프 (한글) — '예술의 가치' 무드
const serif = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://terrarium.example.com"),
  title: {
    default: "초록빛 — 테라리움 전문 C2C 마켓플레이스",
    template: "%s | 초록빛",
  },
  description:
    "내가 키운 초록빛 예술의 가치를 알아보는 곳. 식물 상태 검증과 파손 보장 특송으로 실패 없는 완성형 테라리움을 거래하세요.",
  keywords: ["테라리움", "식물", "데스크테리어", "C2C", "마켓플레이스", "식집사"],
  openGraph: {
    title: "초록빛 — 테라리움 전문 C2C 마켓플레이스",
    description:
      "식물 상태 검증 + 안전 결제(에스크로) + 파손 보장 특송. 실패 없는 완성형 테라리움 마켓.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={`${sans.variable} ${serif.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
