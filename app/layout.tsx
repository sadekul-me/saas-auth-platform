import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My SaaS Platform",
  description: "Authentication + OTP + API Security Platform"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}