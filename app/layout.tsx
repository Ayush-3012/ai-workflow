import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-Workflow",
  description: "Automate your work with AI-Workflow, a powerful tool for creating and managing AI-driven workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
