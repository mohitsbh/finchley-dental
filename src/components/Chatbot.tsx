import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send, User, Bot } from "lucide-react"
import { business } from "@/data/content"

interface Message {
  type: "user" | "bot"
  text: string
}

const initialBotMessage = `Hi there! Welcome to ${business.name}. 👋

I'm here to help! You can ask me about:
• Our treatments and prices
• Opening hours and location
• Booking an appointment
• Emergency dental care

Or just type your question below!`

const autoReplies: Record<string, string> = {
  hello: "Hello! Thanks for reaching out to Finchley Dental Lounge. How can I help you today? 😊",
  hi: "Hi there! 👋 How can I assist you with your dental care needs?",
  appointment: `I'd be happy to help you book an appointment! You can either:

1. 📞 Call us on ${business.phone}
2. 🌐 Book online: ${business.bookingUrl}
3. 💬 Leave your name and number, and we'll call you back!`,
  book: `Booking is easy! Here are your options:

📞 Call: ${business.phone}
🌐 Online: ${business.bookingUrl}

We're open Mon-Fri 9AM-5PM. Early/late appointments also available on request!`,
  price: `We believe in transparent pricing! Here are some common treatments:

• New Patient Exam (inc X-rays): £115
• Hygiene Scale & Polish: from £74
• Fillings: from £120
• Home Whitening: from £395

Full price list at: /services-prices`,
  cost: `We believe in transparent pricing! Here are some common treatments:

• New Patient Exam (inc X-rays): £115
• Hygiene Scale & Polish: from £74
• Fillings: from £120
• Home Whitening: from £395

Full price list at: /services-prices`,
  hour: `Our opening hours:
• Monday-Friday: 9AM – 5PM
• Saturday-Sunday: CLOSED

Early morning and late evening appointments available on request!`,
  open: `Our opening hours:
• Monday-Friday: 9AM – 5PM
• Saturday-Sunday: CLOSED

Early morning and late evening appointments available on request!`,
  emergency: `For dental emergencies during surgery hours, call us on ${business.phone}.

For out-of-hours emergencies, email: ${business.email}

Emergency appointment fees:
• In-hours: from £80
• Out-of-hours: £120-£200`,
  address: `We're located at:
248 Ballards Lane, London N12 0EP

🚇 West Finchley (5 min walk)
🚇 Finchley Central (10 min walk)
🚌 Buses: 13, 125, 221, 263, 460`,
  location: `We're located at:
248 Ballards Lane, London N12 0EP

🚇 West Finchley (5 min walk)
🚇 Finchley Central (10 min walk)
🚌 Buses: 13, 125, 221, 263, 460`,
  parking: `Yes, we have space for two cars on the drive, plus free parking on the main road and side streets.`,
  default: `Thank you for your message! A member of our team will get back to you shortly.

In the meantime, you can:
📞 Call us: ${business.phone}
📧 Email: ${business.email}

Or would you like to ask about something else? 😊`,
}

function getAutoReply(input: string): string {
  const lower = input.toLowerCase()
  for (const [key, reply] of Object.entries(autoReplies)) {
    if (lower.includes(key)) return reply
  }
  return autoReplies.default
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ type: "bot", text: initialBotMessage }])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setMessages((prev) => [...prev, { type: "user", text: userMsg }])
    setInput("")
    setLoading(true)
    setTimeout(() => {
      const reply = getAutoReply(userMsg)
      setMessages((prev) => [...prev, { type: "bot", text: reply }])
      setLoading(false)
    }, 800)
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-20 right-4 z-50 lg:bottom-6 lg:right-6 w-14 h-14 rounded-full bg-accent text-white shadow-lg hover:bg-accent-dark transition-all duration-300 flex items-center justify-center"
        aria-label="Chat with us"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="chatbot-popup fixed bottom-36 right-4 z-50 lg:bottom-24 lg:right-6 w-[calc(100%-2rem)] sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
          >
            <div className="bg-primary p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                <Bot className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="text-white font-heading font-semibold text-sm">{business.name}</h3>
                <p className="text-white/60 text-xs">We typically reply in minutes</p>
              </div>
            </div>

            <div className="h-80 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`flex items-start gap-2 max-w-[85%] ${
                      msg.type === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        msg.type === "user" ? "bg-primary/10" : "bg-accent/10"
                      }`}
                    >
                      {msg.type === "user" ? (
                        <User className="h-3.5 w-3.5 text-primary" />
                      ) : (
                        <Bot className="h-3.5 w-3.5 text-accent" />
                      )}
                    </div>
                    <div
                      className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        msg.type === "user"
                          ? "bg-primary text-white rounded-tr-sm"
                          : "bg-gray-100 text-gray-700 rounded-tl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Bot className="h-3.5 w-3.5 text-accent" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1.5">
                    <span className="loading-dot w-2 h-2 rounded-full bg-gray-400" />
                    <span className="loading-dot w-2 h-2 rounded-full bg-gray-400" />
                    <span className="loading-dot w-2 h-2 rounded-full bg-gray-400" />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-gray-100 p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend()
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center hover:bg-accent-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
