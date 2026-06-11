import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahlon Obama | Physiotherapist — Karen, Nairobi",
  description: "Evidence-based physiotherapy and rehabilitation in Karen, Nairobi. Mahlon Obama helps you recover from pain, sports injuries, surgery, and more.",
  keywords: "physiotherapist Karen Nairobi, Mahlon Obama, physical therapy Kenya, sports injury rehab, pain management Nairobi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
