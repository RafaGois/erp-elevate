import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./proposta-casamento.css";

const fontSerif = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-wd-serif",
  display: "swap",
});

const fontSans = Jost({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-wd-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Casamentos | Elevate",
  description:
    "Uma seleção delicada de filmes de casamento produzidos pela Elevate — cada história filmada com luz, sensibilidade e cuidado.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f8f5f0",
};

export default function PropostaCasamentoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${fontSerif.variable} ${fontSans.variable}`}>{children}</div>
  );
}
