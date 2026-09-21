import type { Metadata } from "next";
import { Poppins, Fraunces } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "Santé — Departamentos en Santa Gertrudis Copó, Mérida | Desarrolladora Calume",
  description:
    "Santé: 64 departamentos de 1 y 2 recámaras en Santa Gertrudis Copó, Mérida, sobre Paseo Norte. Alberca, canal de nado, salón social y más. Un desarrollo de Desarrolladora Calume.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${poppins.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
