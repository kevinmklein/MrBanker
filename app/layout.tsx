import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mr. Banker — AI Business Evaluator",
  description: "Get a disciplined, AI-powered evaluation of your business idea. Scored 1–100 by Mr. Banker.",
  openGraph: {
    title: "Mr. Banker — AI Business Evaluator",
    description: "Is your idea bankable? Find out in under 3 minutes.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
