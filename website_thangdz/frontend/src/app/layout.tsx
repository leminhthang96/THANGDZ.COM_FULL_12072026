// frontend/src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "Lê Minh Thắng (ThangDz) | Developer, AI Automation & AI Agent",
  description: "Trang thông tin cá nhân của Lê Minh Thắng (ThangDz): lập trình viên Python, C#, Next.js; AI Automation với n8n và AI Agent. Dự án, kinh nghiệm, chứng chỉ và bài viết.",
  keywords: ["Lê Minh Thắng", "ThangDz", "Developer", "AI Automation", "AI Agent", "n8n", "Claude", "Next.js", "Python", "Portfolio"],
  authors: [{ name: "Lê Minh Thắng" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-16 sm:pt-[4.5rem]">
          {children}
        </main>
        <ChatBot />
        <Footer />
      </body>
    </html>
  );
}
