import { forwardRef, type ButtonHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent" | "booking"
  size?: "sm" | "md" | "lg"
}

const variants: Record<string, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-light hover:scale-[1.02] active:scale-[0.98]",
  secondary:
    "bg-primary text-white hover:bg-primary-light hover:scale-[1.02] active:scale-[0.98]",
  outline:
    "border-2 border-accent text-accent hover:bg-accent hover:text-white hover:scale-[1.02] active:scale-[0.98]",
  ghost:
    "text-primary hover:bg-primary/5 hover:scale-[1.02] active:scale-[0.98]",
  accent:
    "bg-accent text-white hover:bg-accent-dark hover:scale-[1.02] active:scale-[0.98]",
  booking:
    "bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-400 text-black font-semibold shadow-lg shadow-amber-400/30 hover:shadow-xl hover:shadow-amber-400/40 hover:scale-[1.02] active:scale-[0.98] animate-pulse",
}

const sizes: Record<string, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 cursor-pointer rounded-md",
          sizes[size],
          variants[variant],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
