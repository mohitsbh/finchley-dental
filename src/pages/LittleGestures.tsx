// LittleGestures.tsx
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Phone, Calendar, Quote, Mail, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { littleGestures, testimonials } from "@/data/content"
import { SEO } from "@/components/SEO"

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
}

export default function LittleGestures() {
  const quote = testimonials.find((t) => t.author.includes("Simon"))

  return (
    <div className="bg-cream min-h-screen">
      <SEO title="Little Gestures" />
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 border border-white/20 rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 border border-white/10 rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div {...fadeUp}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Little Gestures
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-heading max-w-3xl">
              We know for some a visit to the dentist can be daunting and we do everything to ensure that this isn't so.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <motion.div {...fadeUp}>
              <p className="text-lg text-gray-600 font-body mb-10">
                Here are just a few examples – and please keep sending in your ideas!
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="space-y-4 mb-12">
              {littleGestures.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center text-sm font-bold font-heading">
                    {i + 1}
                  </span>
                  <span className="text-gray-700 font-body">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div {...fadeUp} className="mb-12">
              <p className="text-lg text-gray-700 font-body">
                Have your own idea?{" "}
                <a
                  href="mailto:info@finchleydentallounge.co.uk"
                  className="text-accent hover:text-accent-dark underline font-semibold transition-colors"
                >
                  send it to Rob!
                </a>
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="flex flex-col sm:flex-row gap-4">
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
            {quote && (
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <Quote className="h-8 w-8 text-accent/30 mb-3" />
                <p className="text-gray-600 font-body italic leading-relaxed mb-4">
                  &ldquo;{quote.text}&rdquo;
                </p>
                <p className="font-heading text-sm font-semibold text-primary">— {quote.author}</p>
              </div>
            )}

            <div className="space-y-4">
              <img
                src="https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/img_glasses.jpg"
                alt="Practice lounge"
                className="rounded-xl shadow-md w-full object-cover h-48"
              />
              <img
                src="https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/img_waitingroom.jpg"
                alt="Waiting room"
                className="rounded-xl shadow-md w-full object-cover h-48"
              />
            </div>
          </motion.aside>
        </div>
      </section>
    </div>
  )
}
