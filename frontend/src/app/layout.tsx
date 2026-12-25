import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kadr-ik.ru"),

  title: "KADR-IK — современные школьные фотографии",
  description:
    "Профессиональные фотосессии для школ и детских садов. Создаём яркие образы, цифровые фотографии и фотокниги.",

  openGraph: {
    title: "KADR-IK — современные школьные фотографии",
    description:
      "Фотосессии для школ и детских садов. Яркие образы и профессиональная обработка фотографий.",
    url: "https://kadr-ik.ru",
    siteName: "KADR-IK",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "KADR-IK — школьные фотографии",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "KADR-IK — современные школьные фотографии",
    description: "Профессиональные фотосессии для школ и детских садов.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <body className="h-full flex flex-col">{children}</body>
    </html>
  );
}
