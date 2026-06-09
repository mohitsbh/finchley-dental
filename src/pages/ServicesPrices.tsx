// ServicesPrices.tsx
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Phone, Calendar, Quote, Mail, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { pricingData } from "@/data/pricing"
import { testimonials } from "@/data/content"
import { SEO } from "@/components/SEO"

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
}

export default function ServicesPrices() {
  const sidebarQuote = testimonials.find((t) => t.author.includes("Sharon"))

  return (
    <div className="bg-cream min-h-screen">
      <SEO title="Services & Prices" />
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 border border-white/20 rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 border border-white/10 rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div {...fadeUp}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Services &amp; Prices
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-heading max-w-3xl">
              We are as transparent as possible by quoting in advance and promise not to surprise you with unexpected costs.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <motion.div {...fadeUp}>
              <p className="text-lg text-gray-600 font-body mb-4">
                Typical treatments are below – and if you have any questions, please{" "}
                <Link to="/keep-in-touch" className="text-accent hover:text-accent-dark underline font-semibold transition-colors">
                  get in touch
                </Link>
                .
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="mb-10">
              <h2 className="text-2xl font-heading font-bold text-primary mb-2">Amazing technology = beautiful results</h2>
              <p className="text-gray-600 font-body">
                Fancy whiter teeth? – It's painless and easy with our custom made home whitening kits.{" "}
                Like us on Facebook to see our special offers!
              </p>
            </motion.div>

            <div className="space-y-8 mb-10">
              {pricingData.map((category, ci) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.1, duration: 0.5 }}
                  className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
                >
                  <div className="bg-primary px-6 py-4">
                    <h3 className="text-lg font-heading font-semibold text-white">{category.category}</h3>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {category.items.map((item, ii) => (
                      <div key={ii} className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 gap-2">
                        <span className="text-gray-700 font-body">{item.description}</span>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-primary font-heading font-bold text-lg">{item.price}</span>
                          {item.priceAlt && (
                            <span className="text-sm text-gray-400 font-body">{item.priceAlt}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div {...fadeUp} className="bg-accent/10 border border-accent/20 rounded-xl p-6 mb-6">
              <p className="text-gray-700 font-body leading-relaxed">
                <strong>Note:</strong> With our membership plan all examinations and hygiene appointments are covered and there's a 10% discount on any treatment. All X-rays are included.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="bg-red-50 border border-red-200 rounded-xl p-6 mb-10">
              <p className="text-red-700 font-body text-sm font-semibold">
                PLEASE NOTE THAT THERE MAY BE A CHARGE FOR MISSED APPOINTMENTS OR FAILURE TO GIVE 48 HOURS NOTICE TO CANCEL AN APPOINTMENT.
              </p>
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
            {sidebarQuote && (
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <Quote className="h-8 w-8 text-accent/30 mb-3" />
                <p className="text-gray-600 font-body italic leading-relaxed mb-4">
                  &ldquo;{sidebarQuote.text}&rdquo;
                </p>
                <p className="font-heading text-sm font-semibold text-primary">— {sidebarQuote.author}</p>
              </div>
            )}

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="font-heading text-lg font-semibold text-primary mb-3">Membership Plan</h3>
              <p className="text-sm text-gray-600 font-body leading-relaxed">
                Spread the cost of treatment with our membership plan. Includes examinations, hygiene appointments and 10% off all treatment.
              </p>
            </div>
          </motion.aside>
        </div>
      </section>
    </div>
  )
}
