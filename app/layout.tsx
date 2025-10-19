import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRED. not everyone gets it.",
  description: "CRED is a members-only club that enables the trustworthy to make financial progress",
  keywords: ["CRED", "credit card", "rewards", "fintech", "financial progress"],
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
