import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Codeon | Desarrollo de software y apps móviles",
  description:
    "Agencia de desarrollo de software en Ciudad de México. Creamos plataformas web y aplicaciones móviles a la medida de tu negocio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${jakarta.variable} antialiased`}>
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
