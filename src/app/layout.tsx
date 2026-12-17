import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Astropic Cloud | Enterprise AI Infrastructure & ModelOps",
  description: "The sovereign AI compute orchestration, model registry, inference serving, and fine-tuning platform for frontier researchers and enterprise engineering teams.",
  keywords: ["AI Cloud", "ModelOps", "Inference Serving", "GPU Orchestration", "Astropic Cloud", "Fine-Tuning"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#fbfbf9] text-[#0f172a] antialiased selection:bg-crimson-subtle selection:text-crimson">
        {children}
      </body>
    </html>
  );
}
