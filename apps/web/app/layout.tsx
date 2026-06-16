import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AEOS Founder Workspace",
  description:
    "AEOS product scaffold for event management, CRM, community and AI automation.",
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

