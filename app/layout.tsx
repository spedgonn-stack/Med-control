import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MEDCONTROL AI - Gestão Médica Inteligente",
  description: "Sistema de gestão de clínicas, plantões e finanças para médicos",
  keywords: "médico, clínica, plantão, gestão médica, finanças",
  authors: [{ name: "MEDCONTROL" }],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: "#008056",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "MEDCONTROL AI",
  },
  openGraph: {
    title: "MEDCONTROL AI - Gestão Médica Inteligente",
    description: "Sistema de gestão de clínicas, plantões e finanças para médicos",
    type: "website",
    url: "https://medcontrol.com",
    siteName: "MEDCONTROL AI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50">
        {children}
      </body>
    </html>
  );
}