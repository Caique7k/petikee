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
  title: "Petikee Pet Shop | Cuidado para o seu pet em Guaíra",
  description:
    "Conheça a prévia demonstrativa da Petikee Pet Shop e consulte pelo WhatsApp as opções para a rotina do seu pet em Guaíra.",
  icons: {
    icon: [{ url: "/images/petikee/brand/petikee-logo.jpg", type: "image/jpeg" }],
    shortcut: ["/images/petikee/brand/petikee-logo.jpg"],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
