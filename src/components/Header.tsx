import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X, Phone, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"
import { business } from "@/data/content"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "/", label: "Welcome" },
  { href: "/the-practice", label: "The Practice" },
  { href: "/little-gestures", label: "Little Gestures" },
  { href: "/the-team", label: "The Team" },
  { href: "/services-prices", label: "Services" },
  { href: "/keep-in-touch", label: "Contact" },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[#0f2a3a]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
          : "bg-[#0f2a3a]/60 backdrop-blur-md"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <img
                src="https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/finchley-dental-logo.png"
                alt="Finchley Dental Lounge"
                className="h-11 w-11 rounded-full object-cover ring-2 ring-white/20 group-hover:ring-accent/60 transition-all duration-300"
              />
              <div className="absolute -inset-1 bg-gradient-to-br from-accent/40 to-transparent rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-heading font-semibold text-white tracking-wide">
                Finchley Dental Lounge
              </span>
              <p className="text-[11px] text-white/60 font-body tracking-wider uppercase">
                {business.areas}
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "relative px-3 py-2 text-sm font-body font-medium rounded-md transition-all duration-300",
                  location.pathname === link.href
                    ? "text-accent"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                )}
              >
                {link.label}
                {location.pathname === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-2 right-2 h-[2px] bg-accent rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${business.phone}`}
              className="flex items-center gap-2 text-white/80 hover:text-accent transition-colors duration-300 font-body text-sm font-medium"
            >
              <Phone className="h-4 w-4" />
              {business.phoneDisplay}
            </a>
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="booking" size="md" className="gap-2 font-heading tracking-wide">
                <Calendar className="h-4 w-4" />
                Book Consultation
              </Button>
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${business.phone}`}
              className="flex items-center justify-center h-10 w-10 rounded-full text-white/80 hover:text-accent hover:bg-white/10 transition-all duration-300"
            >
              <Phone className="h-5 w-5" />
            </a>
            <a
              href={business.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-white hover:bg-accent/90 transition-all duration-300 shadow-lg shadow-accent/25"
            >
              <Calendar className="h-5 w-5" />
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center justify-center h-10 w-10 rounded-full text-white/80 hover:text-accent hover:bg-white/10 transition-all duration-300"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/10"
          >
            <nav className="px-4 py-6 space-y-1 bg-[#0f2a3a]/95 backdrop-blur-xl">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block px-4 py-3 rounded-md text-sm font-body font-medium transition-all duration-200",
                    location.pathname === link.href
                      ? "text-accent bg-accent/10"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 space-y-3">
                <a
                  href={`tel:${business.phone}`}
                  className="flex items-center justify-center gap-2 w-full border border-white/20 text-white/80 hover:text-white hover:bg-white/10 px-6 py-3 rounded-md font-body text-sm font-medium transition-all duration-200"
                >
                  <Phone className="h-4 w-4" />
                  {business.phoneDisplay}
                </a>
                <a
                  href={business.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-accent text-white px-6 py-3 rounded-md font-heading text-sm font-medium tracking-wide shadow-lg shadow-accent/25 hover:bg-accent/90 transition-all duration-200"
                >
                  <Calendar className="h-4 w-4" />
                  Book Consultation
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
