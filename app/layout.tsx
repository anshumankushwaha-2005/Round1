import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Legal Work Platform — Manage every part of your legal work",
  description:
    "Track matters, coordinate schedules, manage clients, centralize documents, and handle communication — all in one system.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans bg-[#f4f2fb] dark:bg-[#100a20] transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
