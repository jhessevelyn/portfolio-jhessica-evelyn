import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Jhessica Evelyn | Desenvolvedora Backend/Full-Stack & IA Generativa",
  description:
    "Experiência em projetos freelancer e autônomos desde 2019. Trabalho com backend, full-stack e IA Generativa — de APIs em Python a assistentes com RAG e respostas com fontes citadas.",
  openGraph: {
    title: "Jhessica Evelyn | Desenvolvedora Backend/Full-Stack & IA Generativa",
    description:
      "Desenvolvedora Backend/Full-Stack | Python · FastAPI · React | IA Generativa — RAG, LangChain, OpenAI",
    type: "website",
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
      className={`${inter.variable} ${jetbrainsMono.variable} ${playfair.variable}`}
    >
      <body className="font-sans bg-background text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
