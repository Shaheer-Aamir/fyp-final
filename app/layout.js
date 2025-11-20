"use client";
import "./globals.css";
import Header from "@/components/Header";
import NavbarOnly from "@/components/NavbarOnly";
import Footer from "@/components/Footer";
import { FaRegCopyright } from "react-icons/fa6";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

import {
  poppins,
  openSans,
  orbitron,
  inriaSans,
  pressStart,
  bungeeShade,
  bungeeInline,
  spaceGrotesk,
  exo,
  raleway,
} from "@/lib/fonts";

function RootLayoutContent({ children }) {
  const pathname = usePathname();

  // Only hide header on dashboard pages
  const hideHeader = pathname.startsWith("/dashboard");
  
  // Check if it's the home page
  const isHomePage = pathname === "/";

  return (
    <div className="flex flex-col">
      {/* Show header on all pages except dashboard */}
      {!hideHeader && (isHomePage ? <Header /> : <NavbarOnly />)}
      {children}
      {/* Show footer on all pages except dashboard */}
      {!hideHeader && (
        <>
          <div className="py-10 mt-10">
            <Footer />
          </div>
          <hr className="border-white/15" />
          <div className="flex flex-col text-white justify-center items-center gap-2 py-10">
            <p className="flex gap-2 items-center justify-center text-[16px] font-bold">
              <FaRegCopyright />
              Copyright Yummy AI. All Rights Reserved
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${openSans.variable} ${orbitron.variable} ${inriaSans.variable} ${pressStart.variable} ${bungeeShade.variable} ${bungeeInline.variable} ${spaceGrotesk.variable} ${exo.variable} ${raleway.variable}`}
      >
        <Suspense fallback={
          <div className="flex flex-col min-h-screen">
            <div className="animate-pulse bg-gray-200 dark:bg-gray-800 h-16"></div>
            <div className="flex-1 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF8A00]"></div>
            </div>
          </div>
        }>
          <RootLayoutContent>{children}</RootLayoutContent>
        </Suspense>
      </body>
    </html>
  );
}
