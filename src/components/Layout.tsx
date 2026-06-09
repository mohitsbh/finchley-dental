import type { ReactNode } from "react"
import Header from "./Header"
import Footer from "./Footer"
import MobileStickyBar from "./MobileStickyBar"
import Chatbot from "./Chatbot"

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20 pb-20 lg:pb-0">{children}</main>
      <Footer />
      <MobileStickyBar />
      <Chatbot />
    </div>
  )
}
