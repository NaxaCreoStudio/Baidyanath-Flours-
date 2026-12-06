import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Baidyanath Flours — The Grain, Reimagined",
  description: "A cinematic brand experience for Baidyanath Flours. Discover Atta, Besan and Maida.",
  applicationName: "Baidyanath Flours",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Baidyanath Flours — The Grain, Reimagined",
    description: "From grain to greatness.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
