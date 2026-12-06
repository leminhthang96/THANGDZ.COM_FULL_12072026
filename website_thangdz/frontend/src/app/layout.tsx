// frontend/src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "Lê Minh Thắng (ThangDz) | Chuyên gia AI, Chatbot & Web App",
  description: "Chuyên gia tư vấn và triển khai giải pháp AI, Chatbot thông minh, Web App & tự động hóa quy trình cho doanh nghiệp, tổ chức và cá nhân. Liên hệ tư vấn miễn phí ngay!",
  keywords: ["AI", "Chatbot", "Web App", "Tự động hóa", "Chuyển đổi số", "GPT-4o", "Claude", "n8n", "ThangDz", "Lê Minh Thắng", "Giải pháp AI", "AI cho doanh nghiệp"],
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
