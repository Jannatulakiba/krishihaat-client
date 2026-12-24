import type { Metadata } from "next";
import { Bricolage_Grotesque, Hind_Siliguri } from "next/font/google";
import { Toaster } from "sonner";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display" });
const body = Hind_Siliguri({ subsets: ["latin", "bengali"], weight: ["400", "500", "600"], variable: "--f-body" });

export const metadata: Metadata = { title: "KrishiHaat", description: "Pre-order the harvest straight from the farm." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="haat" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <MotionProvider>{children}</MotionProvider>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
