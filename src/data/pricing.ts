export interface PricingCategory {
  category: string
  items: { description: string; price: string; priceAlt?: string }[]
}

export const pricingData: PricingCategory[] = [
  {
    category: "Preventative and Diagnostic care",
    items: [
      { description: "New patient full examination including X-Rays (18+)", price: "£115" },
      { description: "New patient full examination (16-18 years)", price: "£50" },
      { description: "Recall examination (X-rays not included)", price: "£50" },
      { description: "Examination for children under 16", price: "£35" },
      { description: "Digital X-ray and interpretation", price: "£20 each" },
    ],
  },
  {
    category: "Check-up and Oral Hygiene Scale and Polish with Dentist Amanda",
    items: [
      { description: "New patient full examination & Oral Hygiene Scale and Polish with the Dentist", price: "£189" },
      { description: "Recall Examination & Oral Hygiene Scale and Polish with the Dentist", price: "£125" },
    ],
  },
  {
    category: "Oral Hygiene Scale and Polish",
    items: [
      { description: "Hygiene – Scale and Polish 30 (up to 20mins of OH treatment)", price: "£74", priceAlt: "£94 (with Airflow)" },
      { description: "Hygiene – Scale and Polish 45 (up to 35mins of OH treatment)", price: "£111", priceAlt: "£131 (with Airflow)" },
      { description: "Hygiene – Scale and Polish 60 (up to 50mins of OH treatment)", price: "£148", priceAlt: "£168 (with Airflow)" },
    ],
  },
  {
    category: "Standard Restorative care",
    items: [
      { description: "Fillings – Composite (white/tooth coloured filling)", price: "from £120" },
      { description: "Root treatment (molar)", price: "£795" },
      { description: "Root treatment (premolar)", price: "£650" },
      { description: "Root treatment (incisor/canine)", price: "£550" },
    ],
  },
  {
    category: "Major Restorative care",
    items: [
      { description: "Crowns/Inlays/Onlays/Veneers", price: "from £800" },
      { description: "Bridges", price: "from £1,375" },
      { description: "Dentures (Acrylic/Chrome Cobalt)", price: "from £650" },
    ],
  },
  {
    category: "Extractions",
    items: [
      { description: "General Extractions", price: "from £180" },
      { description: "Baby Tooth Ortho Extractions", price: "from £80" },
      { description: "Wisdom Tooth Extraction", price: "from £250" },
    ],
  },
  {
    category: "Emergency appointments",
    items: [
      { description: "Emergency appointment during surgery hours (treatment extra)", price: "from £80" },
      { description: "Out of hours emergency appointment (treatment extra)", price: "£120 – £200" },
    ],
  },
  {
    category: "Cosmetics",
    items: [
      { description: "Home Whitening", price: "from £395" },
      { description: "Refill whitening Gel (pack of 4 tubes)", price: "£60" },
    ],
  },
]
