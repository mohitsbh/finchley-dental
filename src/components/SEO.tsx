import { useEffect } from "react"
import { business, googleReviews } from "@/data/content"

interface SEOProps {
  title?: string
  description?: string
}

export function SEO({ title, description }: SEOProps) {
  const fullTitle = title ? `${title} – ${business.name}` : `${business.name} – Dentist ${business.areas}`
  const metaDescription = description || `${business.name} - Private dentist in Finchley, London N12. Expert dental care including cosmetic dentistry, hygiene, whitening, and family dentistry. Book your consultation today.`

  useEffect(() => {
    document.title = fullTitle

    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement("meta")
      metaDesc.setAttribute("name", "description")
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute("content", metaDescription)
  }, [fullTitle, metaDescription])

  return null
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: business.name,
    image: "https://www.finchleydentallounge.co.uk/wordpress/wp-content/uploads/2017/11/finchley-dental-logo.png",
    url: "https://www.finchleydentallounge.co.uk",
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "248 Ballards Lane",
      addressLocality: "London",
      postalCode: "N12 0EP",
      addressCountry: "GB",
    },
    openingHoursSpecification: business.openingHours.map((oh) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: oh.day === "CLOSED" ? undefined : `https://schema.org/${oh.day}`,
      opens: oh.hours !== "CLOSED" ? oh.hours.split(" – ")[0] : undefined,
      closes: oh.hours !== "CLOSED" ? oh.hours.split(" – ")[1] : undefined,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: googleReviews.length.toString(),
      bestRating: "5",
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }}
    />
  )
}
