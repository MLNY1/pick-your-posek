import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pick Your Posek — Official Halachic Guidance",
  description: "Receive authoritative halachic guidance from leading rabbinic authorities across the spectrum of Jewish observance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
