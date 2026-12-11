import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { DemoProvider } from "@/lib/demo-store"
import { getPublicConfig } from "@/lib/server/config"

const geist = localFont({
  src: "../../public/media/forge/geist.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Forge Supply — Built for the working world",
  description: "Industrial components, tooling and workshop essentials. Shop as an individual or in your business workspace.",
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} forge-theme`}>
        <DemoProvider config={getPublicConfig()}>{children}</DemoProvider>
      </body>
    </html>
  )
}
