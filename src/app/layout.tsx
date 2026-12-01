import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Temple of Knowledge Academy",
  description:
    "Learn today, be better tomorrow! Develop your English language skills with Temple of Knowledge Academy.",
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
