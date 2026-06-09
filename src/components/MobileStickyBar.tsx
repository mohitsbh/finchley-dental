import { Phone, Calendar } from "lucide-react"
import { business } from "@/data/content"

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-gray-200 shadow-lg">
      <div className="flex items-center">
        <a
          href={`tel:${business.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-primary font-semibold text-sm border-r border-gray-200"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <a
          href={business.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-accent text-white font-semibold text-sm"
        >
          <Calendar className="h-4 w-4" />
          Book Consultation
        </a>
      </div>
    </div>
  )
}
