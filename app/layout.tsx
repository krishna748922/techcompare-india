import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechCompare India — Compare Tech, Choose Better",
  description: "Explore laptops, smartphones and electronics. Compare specifications and make smarter technology buying decisions.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
