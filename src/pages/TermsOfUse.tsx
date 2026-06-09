// TermsOfUse.tsx
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SEO } from "@/components/SEO"
import { team } from "@/data/content"

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
}

export default function TermsOfUse() {
  const rob = team.find((m) => m.name.includes("Robert"))
  return (
    <div className="bg-cream min-h-screen">
      <SEO title="Terms of Use" />
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 border border-white/20 rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 border border-white/10 rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div {...fadeUp}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Terms of Use
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <motion.div {...fadeUp} className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
              <h2 className="text-2xl font-heading font-bold text-primary mb-4">Copyright Notice</h2>
              <p className="text-gray-700 font-body leading-relaxed mb-6">
                This website and its content is copyright of Finchley Dental Lounge - &copy; Finchley Dental Lounge 2010. All rights reserved.
              </p>
              <p className="text-gray-700 font-body leading-relaxed mb-6">
                Any redistribution or reproduction of part or all of the contents in any form is prohibited other than the following:
              </p>
              <ul className="space-y-3 text-gray-700 font-body leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  you may print or download to a local hard disk extracts for your personal and non-commercial use only
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  you may copy the content to individual third parties for their personal use, but only if you acknowledge the website as the source of the material
                </li>
              </ul>
            </motion.div>

            <motion.div {...fadeUp}>
              <Link to="/keep-in-touch">
                <Button variant="secondary" size="lg">
                  Contact Finchley Dental Lounge
                </Button>
              </Link>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {rob && (
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <Quote className="h-8 w-8 text-accent/30 mb-3" />
                <p className="text-gray-600 font-body italic leading-relaxed mb-4">
                  &ldquo;{rob.quote}&rdquo;
                </p>
                <p className="font-heading text-sm font-semibold text-primary">— {rob.name}</p>
              </div>
            )}

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="font-heading text-lg font-semibold text-primary mb-3">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-accent hover:text-accent-dark text-sm font-semibold transition-colors">
                    Welcome
                  </Link>
                </li>
                <li>
                  <Link to="/the-practice" className="text-accent hover:text-accent-dark text-sm font-semibold transition-colors">
                    The Practice
                  </Link>
                </li>
                <li>
                  <Link to="/little-gestures" className="text-accent hover:text-accent-dark text-sm font-semibold transition-colors">
                    Little Gestures
                  </Link>
                </li>
                <li>
                  <Link to="/the-team" className="text-accent hover:text-accent-dark text-sm font-semibold transition-colors">
                    The Team
                  </Link>
                </li>
                <li>
                  <Link to="/services-prices" className="text-accent hover:text-accent-dark text-sm font-semibold transition-colors">
                    Services &amp; Prices
                  </Link>
                </li>
                <li>
                  <Link to="/keep-in-touch" className="text-accent hover:text-accent-dark text-sm font-semibold transition-colors">
                    Keep in touch
                  </Link>
                </li>
              </ul>
            </div>
          </motion.aside>
        </div>
      </section>
    </div>
  )
}
