import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sisirey Social Studio",
  description: "Plan and publish thoughtful Instagram content for your web studio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
