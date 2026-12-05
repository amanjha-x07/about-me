
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aman Jha | AI & ML Developer",
  description:
    "Personal portfolio of Aman Jha — AI & ML student, aspiring AI Engineer, and technology enthusiast.",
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
