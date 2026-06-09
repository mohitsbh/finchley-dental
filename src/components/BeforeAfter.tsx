import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

const images = [
  { src: "https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/02_photo_01_2.png", alt: "Modern surgery", label: "Our Modern Surgery" },
  { src: "https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/02_photo_02_2.png", alt: "Dental technology", label: "State-of-the-Art Technology" },
  { src: "https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/img_arcade.jpg", alt: "Patient comfort area", label: "Patient Comfort Area" },
  { src: "https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/img_waitingroom.jpg", alt: "Waiting lounge", label: "Relaxing Lounge" },
  { src: "https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/img_glasses.jpg", alt: "Refreshments", label: "Refreshments on Arrival" },
]

function SectionHeading({ tag, title, description }: { tag: string; title: string; description?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      className="text-center mb-16 md:mb-20"
    >
      <span className="text-accent tracking-[0.25em] uppercase text-xs md:text-sm font-body font-medium">{tag}</span>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-primary mt-3 text-balance">{title}</h2>
      <div className="w-14 h-0.5 bg-accent/60 mx-auto mt-5 rounded-full" />
      {description && (
        <p className="text-muted font-body text-base md:text-lg mt-5 max-w-2xl mx-auto leading-relaxed">{description}</p>
      )}
    </motion.div>
  )
}

export default function BeforeAfter() {
  const [[current, direction], setPage] = useState([0, 0])

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir < 0 ? 300 : -300, opacity: 0 }),
  }

  const paginate = (dir: number) =>
    setPage(([c]) => [(c + dir + images.length) % images.length, dir])

  const goTo = (i: number) =>
    setPage(([c]) => [i, i > c ? 1 : -1])

  return (
    <section className="py-20 md:py-28 bg-warm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading tag="Our Practice" title="Tour Our Dental Lounge" description="Step into a space designed for your comfort. From our garden-view surgery to our relaxing lounge, every detail is crafted to help you feel at ease." />

        <div className="relative max-w-4xl mx-auto px-4 md:px-0">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden premium-shadow-lg bg-white card-hover">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.img
                key={current}
                src={images[current].src}
                alt={images[current].alt}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>

          <button
            onClick={() => paginate(-1)}
            className="absolute left-1 md:left-0 top-1/2 -translate-y-1/2 -translate-x-1 md:-translate-x-4 w-11 h-11 rounded-full bg-white premium-shadow flex items-center justify-center hover:bg-accent hover:text-white transition-colors duration-200 group"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5 text-primary group-hover:text-white transition-colors duration-200" />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-1 md:right-0 top-1/2 -translate-y-1/2 translate-x-1 md:translate-x-4 w-11 h-11 rounded-full bg-white premium-shadow flex items-center justify-center hover:bg-accent hover:text-white transition-colors duration-200 group"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5 text-primary group-hover:text-white transition-colors duration-200" />
          </button>

          <p className="text-center text-primary font-heading font-semibold text-lg mt-6">
            {images[current].label}
          </p>

          <div className="flex justify-center gap-3 mt-5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-9 bg-accent" : "w-2.5 bg-primary/20 hover:bg-primary/40"
                }`}
                aria-label={`View image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
