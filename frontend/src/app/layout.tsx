
import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import Navbar from "@/components/nav-bar";
import ModalProvider from "@/providers/modal-provider";
import { Toaster } from "react-hot-toast";
const font = Urbanist({
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Store",
  description: "E-commerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={font.className}
      suppressHydrationWarning
    >
      <body className="bg-[#FAF7F2]" >
        <ModalProvider />
        <Toaster position="top-center" />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}