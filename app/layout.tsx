import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Kayroma Café | Cafés guerrerenses de especialidad",
  description: "Disfruta nuestros cafés del estado de Guerrero. Kayroma Café, Acapulco.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body><Header /><main>{children}</main><Footer /></body></html>;
}
