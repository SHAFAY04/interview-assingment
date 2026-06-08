'use client'

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { useThemeStore } from "@/components/common/store";
import { useEffect, useState } from "react";




export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    setMounted(true)
  }, [])
  const[mounted,setMounted]=useState(false)
  const { theme } = useThemeStore()


    return (
      <html className={mounted ? (theme === 'yellow-theme' ? 'yellow-theme' : 'blue-theme') : 'yellow-theme'}  lang="en">
        <body
        style={{ 
          opacity: mounted ? 1 : 0,
          transition: 'opacity 0.2s ease-in' 
        }}
          className={`bg-[var(--color-bg)] antialiased p-8`}
        >
          
          {children}
        </body>
      </html>
    );
  
  
}
