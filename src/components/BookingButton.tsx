import { Calendar, Phone } from "lucide-react"
import { business } from "@/data/content"
import { Button } from "@/components/ui/button"

interface BookingButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent" | "booking"
  size?: "sm" | "md" | "lg"
  label?: string
  className?: string
}

export function BookingButton({
  variant = "accent",
  size = "lg",
  label = "Book Consultation",
  className = "",
}: BookingButtonProps) {
  return (
    <a href={business.bookingUrl} target="_blank" rel="noopener noreferrer">
      <Button variant={variant} size={size} className={`gap-2 ${className}`}>
        <Calendar className="h-4 w-4" />
        {label}
      </Button>
    </a>
  )
}

interface CallButtonProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function CallButton({ size = "lg", className = "" }: CallButtonProps) {
  return (
    <a href={`tel:${business.phone}`}>
      <Button variant="outline" size={size} className={`gap-2 ${className}`}>
        <Phone className="h-4 w-4" />
        Call {business.phoneDisplay}
      </Button>
    </a>
  )
}
