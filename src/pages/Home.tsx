import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import {
  Star, Shield, Sparkles, Heart, Phone, Calendar, ChevronRight, MapPin,
  Quote, Award, Clock, CheckCircle, Wifi, Gamepad2, Tv, Coffee,
  ArrowRight, ExternalLink, Instagram, Facebook,
} from "lucide-react"
import { business, team, googleReviews, testimonials, awards, practiceValues, littleGestures } from "@/data/content"
import { pricingData } from "@/data/pricing"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SEO } from "@/components/SEO"
import { BookingButton, CallButton } from "@/components/BookingButton"
import BeforeAfter from "@/components/BeforeAfter"

function StarRating({ rating = 5, size = "sm" }: { rating?: number; size?: "sm" | "md" }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cn("fill-current text-accent", size === "sm" ? "w-4 h-4" : "w-5 h-5")} />
      ))}
    </div>
  )
}

function SectionHeading({ tag, title, description }: { tag: string; title: string; description?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      className="text-center mb-16 md:mb-20"
    >
      <span className="text-accent tracking-[0.25em] uppercase text-xs md:text-sm font-body font-medium">
        {tag}
      </span>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-primary mt-3 text-balance">
        {title}
      </h2>
      <div className="w-14 h-0.5 bg-accent/60 mx-auto mt-5 rounded-full" />
      {description && (
        <p className="text-muted font-body text-base md:text-lg mt-5 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  )
}

function FadeUp({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.175, 0.885, 0.32, 1.05] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const comfortIcons = [Coffee, Wifi, Gamepad2, Tv, Heart, Clock]

export default function Home() {
  const [reviewIndex, setReviewIndex] = useState(0)

  const nextReview = useCallback(() => {
    setReviewIndex((prev) => (prev + 1) % googleReviews.length)
  }, [])
  const prevReview = useCallback(() => {
    setReviewIndex((prev) => (prev - 1 + googleReviews.length) % googleReviews.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(nextReview, 5500)
    return () => clearInterval(timer)
  }, [nextReview])

  return (
    <div className="overflow-hidden">
      <SEO />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <iframe
            src="https://player.vimeo.com/video/46883974?autoplay=1&loop=1&muted=1&background=1&dnt=1"
            className="absolute top-1/2 left-1/2 w-[177.78vh] h-[56.25vw] min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            allow="autoplay; fullscreen"
            title="Finchley Dental Lounge"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/90" />
        </div>

        <div className="relative z-10 text-center px-5 max-w-5xl mx-auto py-32 md:py-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.175, 0.885, 0.32, 1.05] }}
          >
            <span className="text-accent tracking-[0.35em] uppercase text-xs md:text-sm font-body font-medium">
              Welcome to
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-heading text-white mt-4 leading-[0.95] tracking-tight">
              Finchley Dental
              <br />
              <span className="text-accent">Lounge</span>
            </h1>

            <div className="space-y-1.5 mt-8 max-w-2xl mx-auto">
              {business.heroTaglines.map((line, i) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.12, duration: 0.5 }}
                  className="text-base sm:text-lg md:text-xl text-white/75 font-body leading-relaxed"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
            >
              <BookingButton variant="booking" size="lg" />
              <CallButton size="lg" className="border-white/25 text-white/90 hover:bg-white hover:text-primary" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-14 text-white/60 text-xs md:text-sm font-body"
            >
              {[
                { icon: Star, label: `${business.googleRating} Google Rating`, extra: "(7 reviews)" },
                { icon: Award, label: "Award Shortlisted" },
                { icon: Shield, label: "CQC Registered" },
                { icon: Clock, label: "Mon–Fri 9–5" },
              ].map(({ icon: Icon, label, extra }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-accent" />
                  <span>{label}</span>
                  {extra && <span className="text-white/40 hidden sm:inline">{extra}</span>}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="float"
          >
            <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
              <div className="w-1 h-2 rounded-full bg-white/50" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── COMFORT / LITTLE GESTURES ─── */}
      <section className="py-20 md:py-28 bg-cream relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            tag="Your Comfort Matters"
            title="Little Gestures, Big Difference"
            description="We know a trip to the dentist can feel daunting. That's why we've filled our practice with thoughtful touches to help you relax."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {littleGestures.map((item, i) => {
              const Icon = comfortIcons[i] || Heart
              return (
                <FadeUp key={item} delay={i * 0.04}>
                  <div className="group flex items-start gap-4 bg-white p-5 md:p-6 rounded-xl premium-shadow card-hover border border-transparent hover:border-accent/20">
                    <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                    </div>
                    <p className="text-charcoal/75 font-body text-sm md:text-base leading-relaxed pt-2.5">{item}</p>
                  </div>
                </FadeUp>
              )
            })}
          </div>
          <FadeUp delay={0.25}>
            <div className="text-center mt-10">
              <Link to="/little-gestures" className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:gap-3 transition-all">
                Discover all our little gestures <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── ABOUT THE PRACTICE ─── */}
      <section className="py-20 md:py-28 bg-white relative">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            tag="Our Philosophy"
            title="Dentistry With a Human Touch"
            description="At Finchley Dental Lounge, we know how daunting a visit to the dentist can be. We do everything to ensure that this isn't so."
          />
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {practiceValues.map((value, i) => (
              <FadeUp key={value.title} delay={i * 0.1}>
                <div className="group relative bg-warm rounded-2xl p-7 md:p-8 premium-shadow card-hover border border-primary/5 hover:border-accent/20 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/5 to-transparent rounded-bl-full" />
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                      {i === 0 && <Shield className="w-7 h-7 text-accent" />}
                      {i === 1 && <Sparkles className="w-7 h-7 text-accent" />}
                      {i === 2 && <Heart className="w-7 h-7 text-accent" />}
                    </div>
                    <h3 className="text-xl md:text-2xl font-heading text-primary mb-4">{value.title}</h3>
                    <ul className="space-y-2.5">
                      {value.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-charcoal/65 font-body text-sm leading-relaxed">
                          <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.3}>
            <div className="text-center mt-10">
              <Link to="/the-practice" className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:gap-3 transition-all">
                Read more about our practice <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="py-20 md:py-28 bg-cream relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            tag="Treatments"
            title="Quality Care, Clear Prices"
            description="We are as transparent as possible by quoting in advance and promise not to surprise you with unexpected costs."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pricingData.map((cat, i) => (
              <FadeUp key={cat.category} delay={i * 0.05}>
                <Link
                  to="/services-prices"
                  className="group block bg-white p-6 rounded-xl premium-shadow card-hover border border-primary/5 hover:border-accent/20"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-accent font-heading font-bold text-sm">{cat.category.charAt(0)}</span>
                  </div>
                  <h3 className="text-base font-heading text-primary mb-1.5 group-hover:text-accent transition-colors line-clamp-2">
                    {cat.category}
                  </h3>
                  <p className="text-muted text-xs font-body">from {cat.items[0]?.price || "competitive rates"}</p>
                  <span className="inline-flex items-center gap-1 text-accent text-xs font-medium mt-3 group-hover:gap-2 transition-all">
                    View prices <ChevronRight className="w-3 h-3" />
                  </span>
                </Link>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.25}>
            <div className="text-center mt-10">
              <Link to="/services-prices">
                <Button variant="primary" size="lg" className="gap-2 rounded-xl">
                  View Full Price List <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── BEFORE & AFTER ─── */}
      <BeforeAfter />

      {/* ─── TEAM ─── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            tag="Meet Your Team"
            title="Gentle Hands, Caring Hearts"
            description="Behind every smile is a team that truly cares. Get to know the people who will look after you."
          />
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 max-w-4xl mx-auto">
            {team.slice(0, 2).map((member, i) => (
              <FadeUp key={member.name} delay={i * 0.1}>
                <div className="group text-center">
                  <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[3/4] premium-shadow-lg">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-heading text-primary">{member.name}</h3>
                  <p className="text-accent font-body text-sm font-medium mt-1">{member.role}</p>
                  <p className="text-muted text-xs font-body mt-1">{member.gdc}</p>
                  <p className="text-charcoal/65 font-body text-sm leading-relaxed mt-4 line-clamp-3">{member.bio}</p>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.2}>
            <div className="text-center mt-12">
              <Link to="/the-team">
                <Button variant="primary" size="lg" className="gap-2 rounded-xl">
                  Meet The Full Team <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── GOOGLE REVIEWS ─── */}
      <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.035] shimmer"
          style={{ backgroundImage: "radial-gradient(circle at 24px 24px, #c4956a 1px, transparent 1px)", backgroundSize: "48px 48px" }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-accent tracking-[0.25em] uppercase text-xs md:text-sm font-body font-medium">What Patients Say</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-white mt-3">Real Reviews From Real Patients</h2>
            <div className="w-14 h-0.5 bg-accent/60 mx-auto mt-5 rounded-full" />
            <div className="flex items-center justify-center gap-3 mt-6">
              <StarRating size="md" />
              <span className="text-white/70 font-body text-base">
                {business.googleRating} <span className="text-white/40">· {business.googleReviewCount} Google reviews</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-7 md:p-10 lg:p-12 border border-white/10 premium-shadow-lg">
              <Quote className="w-10 h-10 md:w-12 md:h-12 text-accent/20 absolute top-5 left-5 md:top-7 md:left-7" />

              <div className="flex flex-col items-center text-center min-h-[180px] md:min-h-[160px] relative z-10">
                <StarRating rating={googleReviews[reviewIndex].rating} size="md" />
                <AnimatePresence mode="wait">
                  <motion.p
                    key={reviewIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="text-white/85 font-body text-base md:text-lg leading-relaxed mt-6 max-w-2xl italic"
                  >
                    &ldquo;{googleReviews[reviewIndex].text}&rdquo;
                  </motion.p>
                </AnimatePresence>
                <motion.p
                  key={reviewIndex + "-name"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-accent font-heading font-semibold mt-6 text-base md:text-lg"
                >
                  {googleReviews[reviewIndex].name}
                </motion.p>
                <span className="text-white/30 text-xs mt-1">Verified Google Review</span>
              </div>

              <div className="flex items-center justify-center gap-4 mt-8">
                <button onClick={prevReview} className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-accent hover:text-accent transition-colors text-white/30" aria-label="Previous">
                  <ChevronRight className="w-4 h-4 rotate-180" />
                </button>
                <div className="flex gap-2">
                  {googleReviews.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setReviewIndex(i)}
                      className={cn(
                        "rounded-full transition-all duration-400",
                        i === reviewIndex ? "w-8 h-2 bg-accent" : "w-2 h-2 bg-white/15 hover:bg-white/30"
                      )}
                      aria-label={`Review ${i + 1}`}
                    />
                  ))}
                </div>
                <button onClick={nextReview} className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-accent hover:text-accent transition-colors text-white/30" aria-label="Next">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              {testimonials.map((item) => (
                <motion.div
                  key={item.author}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-5 md:p-6 border border-white/5 hover:border-white/10 transition-colors"
                >
                  <Quote className="w-5 h-5 text-accent/30 mb-2" />
                  <p className="text-white/75 text-sm font-body italic leading-relaxed">&ldquo;{item.text}&rdquo;</p>
                  <p className="text-accent font-heading text-xs font-semibold mt-3">— {item.author}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── AWARDS ─── */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading tag="Recognition" title="Accreditation & Awards" />
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {awards.map((award, i) => (
              <FadeUp key={award.title} delay={i * 0.1}>
                <div className="bg-white p-7 md:p-8 rounded-xl premium-shadow card-hover border border-primary/5 hover:border-accent/20 text-center">
                  {award.image && (
                    <img src={award.image} alt={award.title} className="h-14 mx-auto mb-4 object-contain" />
                  )}
                  <h3 className="text-lg md:text-xl font-heading text-primary mb-2">{award.title}</h3>
                  <p className="text-muted font-body text-sm leading-relaxed">{award.description}</p>
                  {award.link && (
                    <a href={award.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent font-medium text-sm mt-4 hover:underline group">
                      Read the report <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT CTA ─── */}
      <section className="py-20 md:py-28 bg-warm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <FadeUp>
            <span className="text-accent tracking-[0.25em] uppercase text-xs md:text-sm font-body font-medium">Get In Touch</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-primary mt-3 text-balance">
              Ready to Experience Dentistry That Puts You First?
            </h2>
            <div className="w-14 h-0.5 bg-accent/60 mx-auto mt-5 rounded-full" />
            <p className="text-muted font-body text-base md:text-lg mt-5 max-w-xl mx-auto leading-relaxed">
              Whether you're due a check-up, looking for a new dentist, or need urgent care —
              we're here for you. No judgment, just genuine care.
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-10">
              <div className="flex items-center gap-2.5 text-charcoal/65 font-body text-sm">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span>{business.address}</span>
              </div>
              <div className="hidden sm:block w-px h-5 bg-primary/10" />
              <a href={`tel:${business.phone}`} className="flex items-center gap-2.5 text-charcoal/65 font-body text-sm hover:text-accent transition-colors">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>{business.phone}</span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <BookingButton variant="booking" size="lg" />
              <CallButton size="lg" />
            </div>

            <FadeUp delay={0.2}>
              <div className="mt-8 flex items-center justify-center gap-6">
                <a href={business.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent font-medium text-sm hover:underline">
                  <MapPin className="w-3.5 h-3.5" />
                  Find us on Google Maps
                </a>
                <a href={`mailto:${business.email}`} className="inline-flex items-center gap-1.5 text-accent font-medium text-sm hover:underline">
                  <ExternalLink className="w-3.5 h-3.5" />
                  {business.email}
                </a>
              </div>
            </FadeUp>
          </FadeUp>
        </div>
      </section>

      {/* ─── VIDEO TOUR ─── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            tag="Take A Look Around"
            title="Tour The Practice"
            description="See for yourself why patients love visiting Finchley Dental Lounge."
          />
          <FadeUp delay={0.1}>
            <div className="aspect-video rounded-2xl overflow-hidden premium-shadow-lg border border-primary/5">
              <iframe
                src="https://player.vimeo.com/video/46883974?dnt=1&title=0&byline=0&portrait=0"
                className="w-full h-full"
                allow="autoplay; fullscreen"
                title="Finchley Dental Lounge Practice Tour"
              />
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  )
}
