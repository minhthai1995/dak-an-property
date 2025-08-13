export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "name": "Premium Coastal Development Land - Đak An Property",
    "description": "Exclusive 7,990m² coastal development land on Vo Nguyen Giap Street, Da Nang. Adjacent to Four Seasons Resort The Nam Hai, 450m from Ha My Beach.",
    "url": "https://dakanproperty.com",
    "image": [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop"
    ],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 15.925694,
      "longitude": 108.319000
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Plot 461, Map Sheet 07, Vo Nguyen Giap Street",
      "addressLocality": "Dien Ban Dong Ward",
      "addressRegion": "Da Nang",
      "addressCountry": "Vietnam"
    },
    "floorSize": {
      "@type": "QuantitativeValue",
      "value": 7990,
      "unitCode": "MTK"
    },
    "datePosted": "2024-08-13",
    "validThrough": "2025-12-31",
    "availability": "https://schema.org/InStock",
    "category": "Development Land",
    "additionalProperty": [
      {
        "@type": "PropertyValue",
        "name": "Land Use Rights Certificate",
        "value": "CC827974"
      },
      {
        "@type": "PropertyValue", 
        "name": "Total Area",
        "value": "7,990 m²"
      },
      {
        "@type": "PropertyValue",
        "name": "Zoning",
        "value": "Tourism Development & Residential"
      },
      {
        "@type": "PropertyValue",
        "name": "Building Density",
        "value": "25%"
      },
      {
        "@type": "PropertyValue",
        "name": "Maximum Height",
        "value": "25 floors"
      }
    ],
    "containsPlace": [
      {
        "@type": "TouristAttraction",
        "name": "Four Seasons Resort The Nam Hai",
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 15.925694,
          "longitude": 108.319000
        }
      },
      {
        "@type": "Beach",
        "name": "Ha My Beach",
        "geo": {
          "@type": "GeoCoordinates", 
          "latitude": 15.922000,
          "longitude": 108.322000
        }
      }
    ],
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "businessFunction": "https://schema.org/Sell",
      "seller": {
        "@type": "Organization",
        "name": "Đak An Tourism and Service Co., Ltd.",
        "telephone": "+84789223153",
        "email": "thikhanhha.ngo@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Da Nang",
          "addressCountry": "Vietnam"
        }
      }
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}