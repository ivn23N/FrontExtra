import type { Metadata } from "next";
import "./globals.css";
import "./layout.css";

export const metadata: Metadata = {
  title: "Final_Front",
  description: "descripción del proyecto final de front",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body><div className="MainContainer">
      <div className="TitleContainer">
        <h1>Examen finals RicK y Morty</h1>
      </div>
      {children}
    </div></body>
    </html>
  );
}
