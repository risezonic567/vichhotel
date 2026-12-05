const siteUrl = 'https://vicohhotel.com';
const logoUrl = `${siteUrl}/images/logo/logo.png`;

const homePageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Hotel',
      '@id': `${siteUrl}/#organization`,
      name: 'VICOH Hotel & Resorts',
      alternateName: 'Vicoh Hotel',
      url: `${siteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        '@id': `${siteUrl}/#logo`,
        url: logoUrl,
        contentUrl: logoUrl,
        caption: 'VICOH Hotel & Resorts',
      },
      image: `${siteUrl}/images/Banner/homepagebanner.webp`,
      description:
        'VICOH Hotel & Resorts offers comfortable hotels, resorts and private villas across India, including Manali, Goa, Jim Corbett, Jaipur and Udaipur, with easy online hotel booking.',
      slogan: 'Stays made for slowing down',
      telephone: '+91-93105-40905',
      email: 'book@vicohhotel.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No. 3, Palam Dwarka Road',
        addressLocality: 'Delhi',
        addressRegion: 'Delhi',
        postalCode: '110045',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 28.58868005275443,
        longitude: 77.08253479255086,
      },
      hasMap:
        'https://www.google.com/maps/search/?api=1&query=RZ11%2FD%2C%20Palam%20Dwarka%20Road%2C%20Delhi%20110045',
      areaServed: [
        { '@type': 'City', name: 'Manali' },
        { '@type': 'City', name: 'Goa' },
        { '@type': 'City', name: 'Jim Corbett' },
        { '@type': 'City', name: 'Jaipur' },
        { '@type': 'City', name: 'Udaipur' },
        { '@type': 'City', name: 'Delhi' },
        { '@type': 'City', name: 'Dehradun' },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-93105-40905',
        email: 'book@vicohhotel.com',
        contactType: 'reservations',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      sameAs: [
        'http://instagram.com/vicohhotels/',
        'https://in.pinterest.com/vicohhotelsresorts/',
        'https://www.youtube.com/@VicohHotelsResorts',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: 'VICOH Hotel & Resorts',
      description:
        'Hotels and resorts in India by VICOH. Book premium hotels and private villas in Manali, Goa, Jim Corbett, Jaipur and Udaipur.',
      inLanguage: 'en-IN',
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/#webpage`,
      url: `${siteUrl}/`,
      name: 'Hotels and Resorts in India | Vicoh Hotel & Resorts',
      description:
        'Book premium hotels in India with Vicoh Hotel & Resorts. Stay in Goa, Manali, Jim Corbett, Jaipur and Udaipur, with easy online hotel booking.',
      isPartOf: { '@id': `${siteUrl}/#website` },
      about: { '@id': `${siteUrl}/#organization` },
      primaryImageOfPage: { '@id': `${siteUrl}/#logo` },
      inLanguage: 'en-IN',
    },
  ],
};

const hotelsPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "Vicoh Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/logo/logo.webp"
      },
      "email": "book@vicohhotel.com",
      "telephone": "+91-93105-40905",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-93105-40905",
        "contactType": "reservations",
        "areaServed": "IN",
        "availableLanguage": ["English", "Hindi"]
      },
      "sameAs": [
        "https://www.instagram.com/vicohhotels",
        "https://www.pinterest.com/vicohhotelsresorts",
        "https://www.youtube.com/@VicohHotelsResorts",
        "https://www.facebook.com/vicohhotelsresorts"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "Vicoh Hotel & Resorts",
      "publisher": { "@id": "https://vicohhotel.com/#organization" },
      "inLanguage": "en-IN"
    },
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/our-hotels#webpage",
      "url": "https://vicohhotel.com/our-hotels",
      "name": "Our Hotels in India | Explore Vicoh Hotel & Resorts",
      "description": "View all Vicoh hotels in Manali, Goa, Corbett, Jaipur, Udaipur, Delhi, Dehradun and Ranikhet. Compare destinations, choose your stay and plan your trip.",
      "isPartOf": { "@id": "https://vicohhotel.com/#website" },
      "about": { "@id": "https://vicohhotel.com/#organization" },
      "breadcrumb": { "@id": "https://vicohhotel.com/our-hotels#breadcrumb" },
      "mainEntity": { "@id": "https://vicohhotel.com/our-hotels#hotel-list" },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://vicohhotel.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Our Hotels",
          "item": "https://vicohhotel.com/our-hotels"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://vicohhotel.com/our-hotels#hotel-list",
      "name": "Vicoh Hotels Across India",
      "numberOfItems": 11,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Hotel",
            "name": "Sparklyn View, Manali",
            "url": "https://vicohhotel.com/our-hotels/sparklyn-view-manali",
            "description": "A quiet 17-room mountain retreat in Manali with Himalayan views and private balconies.",
            "numberOfRooms": 17,
            "priceRange": "From ₹8,500 per night",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Manali",
              "addressRegion": "Himachal Pradesh",
              "addressCountry": "IN"
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "LodgingBusiness",
            "name": "Cielorra Heritage Villa",
            "url": "https://vicohhotel.com/our-hotels/cielorra-villas-goa",
            "description": "A private pool villa in North Goa for families and groups who want space and privacy.",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Anjuna",
              "addressRegion": "Goa",
              "addressCountry": "IN"
            },
            "amenityFeature": {
              "@type": "LocationFeatureSpecification",
              "name": "Private pool",
              "value": true
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "LodgingBusiness",
            "name": "Cielorra Villas – Assagao",
            "url": "https://vicohhotel.com/our-hotels/cielorra-villas-assagao",
            "description": "A relaxed three-bedroom private pool villa in Assagao, North Goa, for families and smaller groups. Sleeps up to 6.",
            "priceRange": "From ₹17,000 per night",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Assagao",
              "addressRegion": "Goa",
              "addressCountry": "IN"
            },
            "amenityFeature": {
              "@type": "LocationFeatureSpecification",
              "name": "Private pool",
              "value": true
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Resort",
            "name": "Onyxx Nature Resort",
            "url": "https://vicohhotel.com/our-hotels/onyxx-nature-resort",
            "description": "A six-acre nature resort in Choii, Ramnagar, close to Jim Corbett, with rooms, suites, pool villas, a multi-cuisine restaurant and wedding lawns.",
            "numberOfRooms": 54,
            "priceRange": "From ₹7,500 per night",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Choii",
              "addressLocality": "Ramnagar",
              "addressRegion": "Uttarakhand",
              "addressCountry": "IN"
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "Hotel",
            "name": "Crestmont Ashapurna",
            "url": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur",
            "description": "A comfortable base in Jaipur's Pink City, close to its forts, palaces and bazaars.",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Jaipur",
              "addressRegion": "Rajasthan",
              "addressCountry": "IN"
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "Hotel",
            "name": "Crestmont Royals",
            "url": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur",
            "description": "A Jaipur stay for days spent at the city's forts and old markets.",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Jaipur",
              "addressRegion": "Rajasthan",
              "addressCountry": "IN"
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "Hotel",
            "name": "Crestmont Admire",
            "url": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur",
            "description": "A good base to explore Udaipur, the City of Lakes, at your own pace.",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Udaipur",
              "addressRegion": "Rajasthan",
              "addressCountry": "IN"
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "Hotel",
            "name": "Crestmont Nirvana",
            "url": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi",
            "description": "A comfortable Delhi stay within reach of old monuments, busy markets and the modern city.",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Delhi",
              "addressCountry": "IN"
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "Hotel",
            "name": "Crestmont Sunshine",
            "url": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun",
            "description": "A Dehradun stay that mixes city comforts with the green foothills around it.",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Dehradun",
              "addressRegion": "Uttarakhand",
              "addressCountry": "IN"
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 10,
          "item": {
            "@type": "Hotel",
            "name": "Crestmont Snowview",
            "url": "https://vicohhotel.com/our-hotels/crestmont-snowview-ranikhet",
            "description": "A calm mountain stay in Ranikhet with pine forests, fresh air and a slower pace.",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Ranikhet",
              "addressRegion": "Uttarakhand",
              "addressCountry": "IN"
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 11,
          "item": {
            "@type": "LodgingBusiness",
            "name": "Cielorra Villas – Calangute Beach",
            "url": "https://vicohhotel.com/our-hotels/cielorra-villas-calangute",
            "description": "A private villa in North Goa close to the beach, local cafés and shacks.",
            "telephone": "+91-93105-40905",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Calangute",
              "addressRegion": "Goa",
              "addressCountry": "IN"
            },
            "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
          }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/our-hotels#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where are Vicoh hotels located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Vicoh Hotel & Resorts has stays in Manali, Goa, Jim Corbett, Jaipur, Udaipur, Delhi, Dehradun and Ranikhet. That covers mountains, forests, beaches and cities."
          }
        },
        {
          "@type": "Question",
          "name": "Do your Goa villas have a private pool?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Cielorra Heritage Villa and Cielorra Villas – Assagao both have private pools, which suits guests who want privacy."
          }
        },
        {
          "@type": "Question",
          "name": "How many guests can stay in a villa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the villa. Cielorra Villas – Assagao sleeps up to 6, and Cielorra Heritage Villa sleeps up to 10. For other properties, call us on +91 93105 40905."
          }
        },
        {
          "@type": "Question",
          "name": "Can I book a private chef?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, at our Goa villas. We can also set up a poolside barbecue evening on request."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book a Vicoh hotel or enquire?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pick a hotel on this page, click Enquire and share your dates. Our team will confirm availability and rates. You can also call or WhatsApp +91 93105 40905."
          }
        },
        {
          "@type": "Question",
          "name": "What is your cancellation and refund policy?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It varies. A peak-season weekend in Manali won't carry the same terms as a midweek stay in Jaipur. Message us before you pay, and we'll tell you the exact cancellation and refund terms for your dates."
          }
        },
        {
          "@type": "Question",
          "name": "Are Vicoh hotels premium hotels in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "That depends on what you're looking for. Some of our stays are private pool villas in Goa, where a personal chef is available on request. Others are mountain retreats, and a few are city hotels in Jaipur, Udaipur and Delhi. Each hotel page lists its rooms, facilities and rates, so you can compare before you send an enquiry."
          }
        },
        {
          "@type": "Question",
          "name": "How do I make a luxury hotel booking with Vicoh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Choose your destination, open the hotel page and send an enquiry with your dates. We'll check availability and share the details. Ask us as well if you want a hotel stay package for a longer trip."
          }
        }
      ]
    }
  ]



};

const aboutPageSchema = {
"@context": "https://schema.org",
"@graph": [
{
"@type": "AboutPage",
"@id": "https://vicohhotel.com/about-us#webpage",
"url": "https://vicohhotel.com/about-us",
"name": "About Vicoh Hotel & Resorts | The Story Behind Your Stay",
"description": "Get to know Vicoh Hotel & Resorts and our collection of stays across India, from hill escapes in Manali and Ranikhet to hotels in Goa, Jaipur and Udaipur.",
"inLanguage": "en-IN",
"isPartOf": { "@id": "https://vicohhotel.com/#website" },
"about": { "@id": "https://vicohhotel.com/#organization" },
"mainEntity": { "@id": "https://vicohhotel.com/#organization" },
"breadcrumb": { "@id": "https://vicohhotel.com/about-us#breadcrumb" }
},
{
"@type": "BreadcrumbList",
"@id": "https://vicohhotel.com/about-us#breadcrumb",
"itemListElement": [
{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://vicohhotel.com/" },
{ "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://vicohhotel.com/about-us" }
]
},
{
"@type": "WebSite",
"@id": "https://vicohhotel.com/#website",
"url": "https://vicohhotel.com/",
"name": "VICOH Hotel & Resorts",
"inLanguage": "en-IN",
"publisher": { "@id": "https://vicohhotel.com/#organization" }
},
{
"@type": "Hotel",
"@id": "https://vicohhotel.com/#organization",
"name": "VICOH Hotel & Resorts",
"alternateName": "Vicoh Hotel",
"url": "https://vicohhotel.com/",
"logo": {
"@type": "ImageObject",
"@id": "https://vicohhotel.com/#logo",
"url": "https://vicohhotel.com/images/logo/logo.webp",
"contentUrl": "https://vicohhotel.com/images/logo/logo.webp",
"width": 170,
"height": 192,
"caption": "VICOH Hotel & Resorts"
},
"image": "https://vicohhotel.com/images/Banner/homepagebanner.webp",
"description": "VICOH Hotel & Resorts runs hotels, resorts and private pool villas across India, with stays in Manali, Goa, Jim Corbett, Jaipur, Udaipur, Delhi, Dehradun and Ranikhet.",
"telephone": "+91-93105-40905",
"email": "book@vicohhotel.com",
"address": {
"@type": "PostalAddress",
"streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No. 3, Palam Dwarka Road",
"addressLocality": "Delhi",
"addressRegion": "Delhi",
"postalCode": "110045",
"addressCountry": "IN"
},
"geo": {
"@type": "GeoCoordinates",
"latitude": 28.58868005275443,
"longitude": 77.08253479255086
},
"hasMap": "https://www.google.com/maps/search/?api=1&query=RZ11%2FD%2C%20Palam%20Dwarka%20Road%2C%20Delhi%20110045",
"areaServed": [
{ "@type": "City", "name": "Manali" },
{ "@type": "City", "name": "Goa" },
{ "@type": "City", "name": "Jim Corbett" },
{ "@type": "City", "name": "Jaipur" },
{ "@type": "City", "name": "Udaipur" },
{ "@type": "City", "name": "Delhi" },
{ "@type": "City", "name": "Dehradun" },
{ "@type": "City", "name": "Ranikhet" }
],
"contactPoint": {
"@type": "ContactPoint",
"telephone": "+91-93105-40905",
"email": "book@vicohhotel.com",
"contactType": "reservations",
"areaServed": "IN",
"availableLanguage": ["English", "Hindi"]
},
"sameAs": [
"https://www.instagram.com/vicohhotels/",
"https://in.pinterest.com/vicohhotelsresorts/",
"https://www.youtube.com/@VicohHotelsResorts",
"https://www.facebook.com/vicohhotelsresorts"
]
}
]
};

// Add each route's JSON-LD object here when its page-specific schema is ready.
// Example: '/about-us': { '@context': 'https://schema.org', '@type': 'AboutPage', ... }
// Detail pages can use their full pathname, e.g. '/our-hotels/sparklyn-view-manali'.

export const pageSchemas = {
  '/': homePageSchema,
  '/about-us': aboutPageSchema,
  '/our-hotels': hotelsPageSchema,
};

export function getPageSchema(pathname) {
  return pageSchemas[pathname] ?? null;
}

