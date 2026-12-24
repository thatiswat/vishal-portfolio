
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vishal S | Product & Project Management Portfolio",
  description:
    "Portfolio of Vishal S — Product Management, Technical Project Management, business analysis and technology projects.",
  metadataBase: new URL("https://ispeak.in"),
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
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
