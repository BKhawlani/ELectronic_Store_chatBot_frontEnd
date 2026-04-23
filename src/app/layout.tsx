import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:       "Pro4 Automation AI",
  description: "Intelligent automation chatbot powered by RAG",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ height: "100%" }}>
      <body style={{ height: "100%", margin: 0, backgroundColor: "#0A192F" }}>
        {children}
      </body>
    </html>
  );
}