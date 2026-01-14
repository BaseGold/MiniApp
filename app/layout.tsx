import type { Metadata, Viewport } from "next";
import { Providers } from "@/lib/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "BaseGold - Gold Intelligence",
  description: "AI-powered gold predictions and VNXAU reflections for $BGOLD holders",
  openGraph: {
    title: "BaseGold",
    description: "The AI That Sees Gold's Future Before Wall Street Does",
    images: ["https://goldonbase.xyz/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0A0B0D",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
