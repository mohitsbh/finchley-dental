// KeepInTouch.tsx
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Phone, Calendar, Quote, Mail, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { business, directions, testimonials } from "@/data/content"
import { SEO } from "@/components/SEO"

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
}

export default function KeepInTouch() {
  const sidebarQuote = testimonials.find((t) => t.author.includes("Ros Munday"))

  return (
    <div className="bg-cream min-h-screen">
      <SEO title="Keep in touch" />
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 border border-white/20 rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 border border-white/10 rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div {...fadeUp}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Keep in touch
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-heading max-w-3xl">
              To book an appointment, give us feedback or ask us a question, call Francesca on{" "}
              <a href={`tel:${business.phone}`} className="text-accent hover:text-accent-light underline">
                {business.phone}
              </a>
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <motion.div {...fadeUp} className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
              <h2 className="text-2xl font-heading font-bold text-primary mb-6">Contact Details</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-body">Phone</p>
                    <a href={`tel:${business.phone}`} className="text-primary font-semibold font-body hover:text-accent transition-colors">
                      {business.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-body">Email</p>
                    <a href={`mailto:${business.email}`} className="text-primary font-semibold font-body hover:text-accent transition-colors">
                      {business.email}
                    </a>
                    <p className="text-xs text-gray-400 font-body">For emergencies</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-body">Address</p>
                    <p className="text-primary font-semibold font-body">{business.address}</p>
                    <a
                      href={business.googleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent text-sm font-semibold underline hover:text-accent-dark transition-colors"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-heading font-bold text-primary">Opening Hours</h2>
              </div>
              <div className="space-y-3 mb-4">
                {business.openingHours.map((oh) => (
                  <div key={oh.day} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                    <span className="font-body text-gray-700">{oh.day}</span>
                    <span className={cn("font-body font-semibold", oh.hours === "CLOSED" ? "text-red-400" : "text-primary")}>
                      {oh.hours}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 font-body italic">{business.openingNote}</p>
            </motion.div>

            <motion.div {...fadeUp} className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
              <h2 className="text-2xl font-heading font-bold text-primary mb-6">Directions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-heading font-semibold text-primary mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    By Car
                  </h3>
                  <ul className="space-y-1 ml-4">
                    {directions.car.map((d, i) => (
                      <li key={i} className="text-gray-600 font-body text-sm flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-primary mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    By Tube
                  </h3>
                  <ul className="space-y-1 ml-4">
                    {directions.tube.map((d, i) => (
                      <li key={i} className="text-gray-600 font-body text-sm flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-primary mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    By Bus
                  </h3>
                  <ul className="space-y-1 ml-4">
                    {directions.bus.map((d, i) => (
                      <li key={i} className="text-gray-600 font-body text-sm flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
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
              <h3 className="font-heading text-lg font-semibold text-primary mb-3">Areas We Serve</h3>
              <p className="text-sm text-gray-600 font-body leading-relaxed">
                We welcome patients from {business.areas} and surrounding areas.
              </p>
            </div>

            <Link to="/keep-in-touch">
              <Button variant="secondary" size="lg" className="w-full">
                Contact Finchley Dental Lounge
              </Button>
            </Link>
          </motion.aside>
        </div>
      </section>
    </div>
  )
}
