import type { Metadata } from "next";
import { Bebas_Neue, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Bruno Damasco | Python, IA & Back-end Developer",
  description:
    "Portfólio de Bruno Damasco — Desenvolvedor focado em Python, FastAPI, Inteligência Artificial aplicada, sistemas auditáveis (DocAudit AI) e automação back-end.",
  keywords: [
    "Bruno Damasco",
    "Python Developer",
    "FastAPI",
    "Inteligência Artificial",
    "Back-end",
    "DocAudit AI",
    "OGASAI Engine",
    "FATEC Sorocaba",
  ],
  openGraph: {
    title: "Bruno Damasco | Python, IA & Back-end Developer",
    description:
      "APIs assíncronas em Python e FastAPI, pipelines de IA com LLMs e validação determinística.",
    type: "website",
    locale: "pt_BR",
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
      className={`${bebas.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-white text-black min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
