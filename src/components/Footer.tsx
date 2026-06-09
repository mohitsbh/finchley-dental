import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { business } from "@/data/content"

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
}

const links = [
  { to: "/", label: "Welcome" },
  { to: "/the-practice", label: "The Practice" },
  { to: "/little-gestures", label: "Little Gestures" },
  { to: "/the-team", label: "The Team" },
  { to: "/services-prices", label: "Services & Prices" },
  { to: "/keep-in-touch", label: "Contact" },
]

export default function Footer() {
  return (
    <footer className="bg-[#0f2a3a] text-white">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/finchley-dental-logo.png"
                alt={business.name}
                className="h-14 w-14 rounded-full bg-white/20"
              />
              <div>
                <h3 className="font-heading text-xl font-semibold">{business.name}</h3>
                <p className="text-sm" style={{ color: "#c4956a" }}>Private Dental Care</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Premium dental care in the heart of Finchley, London. We transform attitudes towards dentistry.
            </p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-heading text-lg font-semibold mb-4" style={{ color: "#c4956a" }}>Quick Links</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/70 hover:text-[#c4956a] text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-heading text-lg font-semibold mb-4" style={{ color: "#c4956a" }}>Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/80">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "#c4956a" }} />
                <span>{business.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${business.phone}`}
                  className="flex items-center gap-3 text-sm text-white/80 hover:text-[#c4956a] transition-colors duration-300"
                >
                  <Phone className="h-4 w-4 shrink-0" style={{ color: "#c4956a" }} />
                  <span>{business.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="flex items-center gap-3 text-sm text-white/80 hover:text-[#c4956a] transition-colors duration-300"
                >
                  <Mail className="h-4 w-4 shrink-0" style={{ color: "#c4956a" }} />
                  <span>{business.email}</span>
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h4 className="font-heading text-lg font-semibold mb-4" style={{ color: "#c4956a" }}>
              <Clock className="h-4 w-4 inline mr-2 -mt-0.5" />
              Opening Hours
            </h4>
            <table className="w-full text-sm">
              <tbody>
                {business.openingHours.map((oh) => (
                  <tr key={oh.day} className="border-b border-white/5 last:border-0">
                    <td className="py-1.5 text-white/70">{oh.day}</td>
                    <td className="py-1.5 text-right font-medium" style={{ color: oh.hours === "CLOSED" ? "#c4956a" : undefined }}>
                      {oh.hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-white/50 mt-3 leading-relaxed">{business.openingNote}</p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="border-t border-white/10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            &copy; 2017 {business.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/50">
            <Link to="/terms-of-use" className="hover:text-[#c4956a] transition-colors duration-300">Terms of Use</Link>
            <a
              href="https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2019/01/Data_protection_privacy_notice_patients_v2.pdf"
              className="hover:text-[#c4956a] transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2019/01/FDL_Complaints_Policy.pdf"
              className="hover:text-[#c4956a] transition-colors duration-300"
            >
              Complaints Policy
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}

