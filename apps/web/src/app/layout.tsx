import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Obrika - Servicios para el hogar",
  description: "Marketplace chileno de servicios para el hogar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
