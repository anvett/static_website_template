import "./globals.css";
import { Lato, Baloo_Chettan_2 } from "next/font/google";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import FloatingWhatsapp from "@/components/shared/FloatingWhatsapp";

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
  variable: "--font-lato",
});

const baloo = Baloo_Chettan_2({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-baloo",
});

/* ==========================================================
   METADATA SEO + OPEN GRAPH
   ========================================================== */
export const metadata = {
  metadataBase: new URL("https://osteosermed.com"),
  title: {
    default: "CO Diagnostic | Osteosermed",
    template: "%s | CO Diagnostic",
  },
  description:
    "CO Diagnostic pertenece a Osteosermed, empresa dedicada a la salud y seguridad ocupacional, y a la importación y exportación de equipos médicos. Ofrecemos servicios diagnósticos clínicos con tecnología avanzada y atención profesional.",
  keywords: [
    "CO Diagnostic",
    "Osteosermed",
    "diagnóstico clínico",
    "laboratorio médico",
    "salud ocupacional",
    "equipos médicos",
    "medicina preventiva",
    "servicios de salud",
  ],
  authors: [{ name: "Osteosermed", url: "https://osteosermed.com" }],
  creator: "Osteosermed",
  publisher: "Osteosermed",

  openGraph: {
    title: "CO Diagnostic | Osteosermed",
    description:
      "Servicios diagnósticos y de salud ocupacional respaldados por Osteosermed.",
    url: "https://osteosermed.com",
    siteName: "CO Diagnostic by Osteosermed",
    locale: "es_EC",
    type: "website",
    images: [
      {
        url: "https://osteosermed.com/assets/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CO Diagnostic by Osteosermed",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "CO Diagnostic | Osteosermed",
    description:
      "Servicios diagnósticos y de salud ocupacional respaldados por Osteosermed.",
    site: "@osteosermed",
    creator: "@osteosermed",
    images: ["https://osteosermed.com/assets/images/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

/* ==========================================================
   LAYOUT PRINCIPAL
   ========================================================== */
export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${lato.variable} ${baloo.variable}`}>
      <body className="bg-light text-dark font-body antialiased">
        <Navbar />
        <main className="flex flex-col w-full min-h-screen">{children}</main>
        <FloatingWhatsapp />
        <Footer />
      </body>
    </html>
  );
}
