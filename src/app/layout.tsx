import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "G'est Media Command Center",
  description: "Pixel Agent Dashboard with Social Media",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
