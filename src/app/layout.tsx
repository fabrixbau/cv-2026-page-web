import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fabrixbau.github.io"),
  title: "Fabrizio Bautista | Backend Python Developer",
  description: "Backend Python Developer specializing in AWS, serverless architectures, APIs and financial integrations.",
  keywords: ["Backend Python Developer", "AWS", "Serverless", "REST APIs", "Fintech", "PostgreSQL", "Mexico City"],
  authors: [{ name: "José Fabrizio Bautista Jiménez" }],
  creator: "Fabrizio Bautista",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile", locale: "en_US", url: "/", siteName: "Fabrizio Bautista", title: "Fabrizio Bautista | Backend Python Developer", description: "Backend Python Developer specializing in AWS, serverless architectures, APIs and financial integrations.",
  },
  twitter: { card: "summary", title: "Fabrizio Bautista | Backend Python Developer", description: "Backend Python Developer specializing in AWS, serverless architectures, APIs and financial integrations." },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "dark", themeColor: "#080b10" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
