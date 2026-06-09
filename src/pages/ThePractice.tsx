import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Quote } from "lucide-react"
import { practiceValues, testimonials, business } from "@/data/content"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SEO } from "@/components/SEO"

const practiceSections = [
  {
    title: "Prevention over cure",
    img: "https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/02_photo_01_2.png",
    items: [
      "Listening.",
      "Whatever the reason for your visit, you can be sure that we'll be thorough in our investigation to avoid future discomfort or cost.",
      "We'll always share tips on how to keep your teeth gleaming – so don't be scared to ask for advice.",
    ],
  },
  {
    title: "Keeping up to date with innovations and equipment",
    img: "https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/02_photo_02_2.png",
    items: [
      "Continual investment in the latest technology to ensure painless, comfortable and effective treatment.",
      "Free WIFI",
      "External team training and conferences throughout the year.",
      "Beautiful equipment = stunning results.",
    ],
  },
  {
    title: "Little gestures",
    img: "https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/img_arcade.jpg",
    items: [
      "Let us get you a drink from the kitchen.",
      "If you want to take your mind off the treatment, watch a comedy on our TV screen or borrow our iPod (Rob apologises in advance for his taste in music…)",
      "Surgery designed to offer a garden view.",
      "Ideas box – if you have any ideas for making Finchley Dental Lounge a better place to be, let us know!",
    ],
  },
]

export default function ThePractice() {
  return (
    <div>
      <SEO title="The Practice" />
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 border border-white/20 rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 border border-white/10 rounded-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6"
          >
            The Practice
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-white/80 font-heading italic mb-4 max-w-4xl mx-auto"
          >
            It's our mission to make your experience as pleasant as possible.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/70 max-w-3xl mx-auto leading-relaxed font-body"
          >
            We do whatever we can to provide painless and predictable treatment in a comfortable, friendly environment.
            By getting to know you and taking our time, everything we do at Finchley Dental Lounge has your needs at heart.
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {practiceSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "flex flex-col md:flex-row gap-8 items-start",
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              )}
            >
              <div className="w-full md:w-1/3 shrink-0">
                <img
                  src={section.img}
                  alt={section.title}
                  className="w-full rounded-2xl shadow-lg object-cover"
                />
              </div>
              <div className="flex-1">
                <h2 className="font-heading text-2xl md:text-3xl text-primary mb-4">{section.title}</h2>
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600 font-body">
                      <span className="text-accent mt-1 shrink-0">♦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-primary/5 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-lg relative"
          >
            <Quote className="h-10 w-10 text-accent/30 absolute top-6 left-6" />
            <p className="text-lg text-gray-700 leading-relaxed italic mt-6 mb-6">
              "I am a nervous patient and have had some bad experiences in the past at another surgery. I have had new
              dentures fitted and tooth extractions with Mr. Rob Durling and I found him very patient and kind and it
              made what could have been a very painful and anxious time much more bearable."
            </p>
            <p className="font-semibold text-primary">– G. Rezvani</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600 mb-8">
            At Finchley Dental Lounge, we promise not to rush and to approach treatment in a way that suits you. If you have any questions, just{" "}
            <a href={`tel:${business.phone}`} className="text-accent hover:underline">give us a call</a>.
          </p>
          <p className="mb-8">
            <a
              href="https://www.cqc.org.uk/sites/default/files/new_reports/AAAG1295.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-dark underline"
            >
              Read the Care Quality Commission report on FDL
            </a>
          </p>
          <Link to="/keep-in-touch">
            <Button variant="accent" size="lg">
              Contact Finchley Dental Lounge
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
