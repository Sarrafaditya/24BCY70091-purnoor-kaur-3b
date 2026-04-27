import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Library Management System",
  description: "Modern Library App",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-200 to-slate-300 min-h-screen">
        {children}
      </body>
    </html>
  )
}
