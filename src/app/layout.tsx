import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./auth.css";

export const metadata: Metadata = {
  title: { default: "Baidyanath Flours | Everyday essentials", template: "%s | Baidyanath Flours" },
  description: "Explore the Baidyanath Flours range and manage your customer account and enquiries.",
  applicationName: "Baidyanath Flours",
  openGraph: { title: "Baidyanath Flours", description: "Atta. Besan. Maida. Everyday essentials.", siteName: "Baidyanath Flours", type: "website" }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#17130f" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
