import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://baidyanath-flours.example"),
  title: {
    default: "Baidyanath Flours | Everyday essentials, thoughtfully made",
    template: "%s | Baidyanath Flours",
  },
  description:
    "Discover the Baidyanath Flours range: Atta, Besan and Maida. Product information and enquiries.",
  applicationName: "Baidyanath Flours",
  openGraph: {
    title: "Baidyanath Flours",
    description: "Atta. Besan. Maida. Everyday essentials.",
    siteName: "Baidyanath Flours",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#17130f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
