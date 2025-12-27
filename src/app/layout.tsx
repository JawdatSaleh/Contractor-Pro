import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ContractorPro - نظام إدارة المقاولات",
  description: "نظام متكامل لإدارة المقاولات والمشاريع الإنشائية",
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
