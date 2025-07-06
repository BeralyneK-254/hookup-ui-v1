import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import { AuthProvider } from "@/contexts/AuthContext"
import { LocationProvider } from "@/contexts/LocationContext"
import { ChatProvider } from "@/contexts/ChatContext"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "HookUp System",
  description: "Location-based matchmaking and booking platform",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <LocationProvider>
            <ChatProvider>{children}</ChatProvider>
          </LocationProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
