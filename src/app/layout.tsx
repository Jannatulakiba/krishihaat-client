import type { Metadata } from "next";
import { Fraunces, Hind_Siliguri } from "next/font/google";
import { Toaster } from "sonner";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--f-display",
});
const body = Hind_Siliguri({
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--f-body",
});

export const metadata: Metadata = {
  title: "KrishiHaat",
  description: "Pre-order the harvest straight from the farm.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="haat" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen overflow-x-clip bg-base-100 font-sans text-base-content antialiased">
        <MotionProvider>{children}</MotionProvider>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
