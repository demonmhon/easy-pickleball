import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai, Outfit } from "next/font/google";
import "@mantine/core/styles.css";
import "./globals.css";
import { ColorSchemeScript, MantineProvider, createTheme } from "@mantine/core";

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-ibm-thai",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Easy Pickleball | กติกาพิกเกิลบอลพื้นฐานเข้าใจง่ายใน 10 ขั้นตอน",
  description: "คู่มือหัดเล่นพิกเกิลบอลสำหรับมือใหม่ เรียนรู้กติกาพื้นฐาน เขตห้องครัว (The Kitchen) กฎการเด้งสองครั้ง (Two-Bounce) และวิธีนับคะแนนใน 10 ขั้นตอนพร้อมแบบทดสอบสนุกๆ",
};

const theme = createTheme({
  fontFamily: "var(--font-ibm-thai), sans-serif",
  fontFamilyMonospace: "Monaco, Courier, monospace",
  headings: {
    fontFamily: "var(--font-outfit), var(--font-ibm-thai), sans-serif",
  },
  primaryColor: "lime",
  defaultRadius: "md",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${ibmPlexSansThai.variable} ${outfit.variable}`}>
      <head>
        <ColorSchemeScript />
      </head>
      <body style={{ margin: 0, padding: 0 }}>
        <MantineProvider theme={theme} defaultColorScheme="light">
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
