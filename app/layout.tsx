import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VYRA — Create a Character",
  description: "VYRA virtual character styling studio",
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
