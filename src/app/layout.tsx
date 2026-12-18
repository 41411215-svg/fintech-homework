import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/components/course/ProgressProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "作業 · FinTech 金融科技知識互動教學網站",
    template: "%s | 作業 · FinTech 學院",
  },
  description:
    "以 Next.js、MDX 互動元件與 Supabase 打造的金融科技知識教學平台，涵蓋數位支付、開放銀行、區塊鏈穩定幣與 AI 風控。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-Hant"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <ProgressProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </ProgressProvider>
      </body>
    </html>
  );
}
