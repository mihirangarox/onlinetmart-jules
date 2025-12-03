export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Online Tmart",
  "image": "https://onlinetmart.lk/logo.png", // Placeholder
  "@id": "https://onlinetmart.lk",
  "url": "https://onlinetmart.lk",
  "telephone": "+94771234567",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Main Street",
    "addressLocality": "Colombo",
    "addressCountry": "LK"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 6.927079,
    "longitude": 79.861244
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "14:00"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/onlinetmart",
    "https://www.instagram.com/onlinetmart"
  ]
};
