import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "@/components/Layout"
import ScrollToTop from "@/components/ScrollToTop"
import { LocalBusinessSchema } from "@/components/SEO"
import Home from "@/pages/Home"
import ThePractice from "@/pages/ThePractice"
import LittleGestures from "@/pages/LittleGestures"
import TheTeam from "@/pages/TheTeam"
import ServicesPrices from "@/pages/ServicesPrices"
import KeepInTouch from "@/pages/KeepInTouch"
import TermsOfUse from "@/pages/TermsOfUse"

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <LocalBusinessSchema />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/the-practice" element={<ThePractice />} />
          <Route path="/little-gestures" element={<LittleGestures />} />
          <Route path="/the-team" element={<TheTeam />} />
          <Route path="/services-prices" element={<ServicesPrices />} />
          <Route path="/keep-in-touch" element={<KeepInTouch />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
