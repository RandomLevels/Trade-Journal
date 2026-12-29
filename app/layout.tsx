import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORDERFLOW LAB | Trading Research Journal",
  description:
    "A mobile-first orderflow trading journal and performance research workspace.",
  applicationName: "ORDERFLOW LAB",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ORDERFLOW LAB",
  },
  formatDetection: {
    telephone: false,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#090e14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
