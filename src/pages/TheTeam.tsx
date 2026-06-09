// TheTeam.tsx
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Phone, Calendar, Quote, Mail, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { team } from "@/data/content"
import { SEO } from "@/components/SEO"

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
}

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

export default function TheTeam() {
  const rob = team.find((m) => m.name.includes("Robert"))

  return (
    <div className="bg-cream min-h-screen">
      <SEO title="The Team" />
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 border border-white/20 rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 border border-white/10 rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div {...fadeUp}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              The Team
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-heading max-w-4xl">
              Here is a little about us. When you visit, we hope you will share something about you&hellip;
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-16">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-48 sm:min-w-48 h-64 sm:h-auto bg-gray-100">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <h2 className="text-2xl font-heading font-bold text-primary mb-1">
                      {member.name}
                    </h2>
                    <p className="text-accent font-semibold text-sm font-body mb-2">
                      {member.role}
                    </p>
                    <p className="text-gray-500 text-sm font-body mb-4">
                      {member.gdc}
                    </p>
                    <p className="text-gray-700 font-body leading-relaxed mb-4">
                      {member.bio}
                    </p>
                    {member.details && member.details.length > 0 && (
                      <ul className="space-y-2">
                        {member.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600 font-body">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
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

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 space-y-4">
              <h3 className="font-heading text-lg font-semibold text-primary">GDC Registration</h3>
              <p className="text-sm text-gray-600 font-body">
                All our dentists and hygienists are registered with the General Dental Council.
              </p>
              <a
                href="http://www.gdc-uk.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-dark text-sm font-semibold underline transition-colors"
              >
                www.gdc-uk.org
              </a>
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
