import { destinationsData } from './destinationsData';
import { siteConfig } from './siteConfig';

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
        'https://www.instagram.com/vicohhotels/',
        'https://in.pinterest.com/vicohhotelsresorts/',
        'https://www.youtube.com/@VicohHotelsResorts',
        'https://www.facebook.com/vicohhotelsresorts'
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

const conferencesPageSchema = {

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
      "telephone": "+91 93105 40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "B21/UD, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91 93105 40905",
        "email": "book@vicohhotel.com",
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
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/conferences#webpage",
      "url": "https://vicohhotel.com/conferences",
      "name": "Conference Venues in India | Vicoh Hotel & Resorts",
      "description": "Looking for conference venues in India? Vicoh Hotel & Resorts hosts meetings and offsites in 8 destinations. Send us your city, dates and group size.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "about": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/conferences#breadcrumb"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "Vicoh Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/conferences#breadcrumb",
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
          "name": "Conferences",
          "item": "https://vicohhotel.com/conferences"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/conferences#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where can I hold a conference with Vicoh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We host conferences and corporate events in Manali, Goa, Jim Corbett, Jaipur, Udaipur, Delhi, Dehradun and Ranikhet. Tell us your preferred city and we'll suggest the best venue for your group."
          }
        },
        {
          "@type": "Question",
          "name": "What is the maximum number of guests?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It varies by venue. The Grand Conference Hall fits up to 1,200 in theatre style, Vicoh Destination Events up to 500, and the Executive Boardroom 24. Smaller groups usually do better in our villas and resorts."
          }
        },
        {
          "@type": "Question",
          "name": "What audio-visual equipment is available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most venues can arrange a projector, screen, microphones and speakers. It differs from property to property, so tell us what you need and we'll confirm it before you book."
          }
        },
        {
          "@type": "Question",
          "name": "Can guests stay at the same property?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually, yes. Our properties work as conference hotels too, so guests can sleep and meet under one roof. Tell us how many people need rooms and for which dates, and we'll check what's free."
          }
        },
        {
          "@type": "Question",
          "name": "Can you arrange meals and tea breaks?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We can. Let us know your timings, menu preferences and any dietary needs, and lunch, tea breaks and dinner get built around your schedule."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Use the enquiry form, call +91 93105 40905 or write to book@vicohhotel.com. Mention your city, dates, group size and the type of event, and we'll reply with options."
          }
        },
        {
          "@type": "Question",
          "name": "Do you offer packages?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Tell us your dates, headcount, rooms and budget, and we'll put a package together around the venue you choose."
          }
        }
      ]
    }
  ]

}

const weddingsPageSchema = {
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
      "telephone": "+91 93105 40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91 93105 40905",
        "email": "book@vicohhotel.com",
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
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/weddings#webpage",
      "url": "https://vicohhotel.com/weddings",
      "name": "Destination Wedding Venues in India | Vicoh Hotel & Resorts",
      "description": "Planning a destination wedding in India? Explore Udaipur, Goa and Uttarakhand with Vicoh Hotel & Resorts. Share your dates and guest count to get started.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "about": {
        "@id": "https://vicohhotel.com/weddings#service"
      },
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/weddings#breadcrumb"
      }
    },
    {
      "@type": "Service",
      "@id": "https://vicohhotel.com/weddings#service",
      "name": "Destination Wedding Planning",
      "serviceType": "Destination wedding venues and planning",
      "description": "Destination wedding planning with Vicoh Hotel & Resorts in Udaipur, Goa and Uttarakhand, including Jim Corbett, Dehradun and Ranikhet, with guest stays, food and event arrangements.",
      "provider": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Udaipur"
        },
        {
          "@type": "State",
          "name": "Goa"
        },
        {
          "@type": "State",
          "name": "Uttarakhand"
        },
        {
          "@type": "City",
          "name": "Jaipur"
        }
      ],
      "url": "https://vicohhotel.com/weddings"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/weddings#breadcrumb",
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
          "name": "Weddings",
          "item": "https://vicohhotel.com/weddings"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/weddings#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Where can I have a destination wedding with VICOH?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We plan destination weddings in Udaipur, Goa and Uttarakhand, including Jim Corbett, Dehradun and Ranikhet. If you'd like a destination wedding in Jaipur, we can look at that too. Tell us the feel you want and we'll point you to the right place."
          }
        },
        {
          "@type": "Question",
          "name": "Which destination is best for a wedding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on the wedding you're picturing. Udaipur suits a regal, lakeside celebration. Goa is the pick for a laid-back beach wedding where friends and fun matter as much as the ceremony. Uttarakhand is a good fit for couples who love mountains, forests and quiet. Share your guest count and season, and we'll help you narrow it down."
          }
        },
        {
          "@type": "Question",
          "name": "Can I have a small, intimate wedding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Many couples want only close family and friends around. Tell us your guest count, dates and preferred destination, and we'll suggest options that suit a smaller gathering."
          }
        },
        {
          "@type": "Question",
          "name": "Can my guests stay with you?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually, yes. Tell us where you're planning the wedding, how many guests need rooms and for which dates, and we'll check availability. Rooms depend on the property and your wedding dates."
          }
        },
        {
          "@type": "Question",
          "name": "Can we customise our wedding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, within what each property can offer. We go through the food, stays and function plans with you and adjust them to your family's needs. What's possible depends on the destination, the property and the dates."
          }
        },
        {
          "@type": "Question",
          "name": "How far in advance should I book?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "As early as you can, especially if your dates are fixed or you're planning in peak wedding season. An early enquiry gives us more room to find the right venue and rooms for your dates."
          }
        },
        {
          "@type": "Question",
          "name": "How do I get a quote?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Send us your preferred dates, approximate guest count, destination and the basics of what you want. We'll go through the destination wedding packages available and share a quote."
          }
        }
      ]
    }
  ]
}

const offerPageSchema = {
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
      "telephone": "+91 93105 40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91 93105 40905",
        "email": "book@vicohhotel.com",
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
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/offers#webpage",
      "url": "https://vicohhotel.com/offers",
      "name": "Hotel Offers and Holiday Deals | Vicoh Hotel & Resorts",
      "description": "Check the latest hotel offers from Vicoh Hotel & Resorts for weekend getaways and longer stays. Ask our team what's available for your dates before you book.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "about": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/offers#offerlist"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/offers#breadcrumb"
      }
    },
    {
      "@type": "ItemList",
      "@id": "https://vicohhotel.com/offers#offerlist",
      "name": "Vicoh Hotel & Resorts Hotel Offers",
      "itemListOrder": "https://schema.org/ItemListUnordered",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Service",
            "name": "Stay Longer, Experience More",
            "description": "A longer-stay offer with daily breakfast, a complimentary room upgrade and late check-out.",
            "provider": {
              "@id": "https://vicohhotel.com/#organization"
            },
            "url": "https://vicohhotel.com/offers"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Service",
            "name": "A Weekend Worth Remembering",
            "description": "A weekend escape with luxury accommodation, breakfast for two and a welcome amenity.",
            "provider": {
              "@id": "https://vicohhotel.com/#organization"
            },
            "url": "https://vicohhotel.com/offers"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Service",
            "name": "Dine, Stay & Indulge",
            "description": "A dining escape with breakfast included, a dining credit and premium room benefits.",
            "provider": {
              "@id": "https://vicohhotel.com/#organization"
            },
            "url": "https://vicohhotel.com/offers"
          }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/offers#breadcrumb",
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
          "name": "Offers",
          "item": "https://vicohhotel.com/offers"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/offers#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do I book one of these offers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tap Enquire Now on the offer you like, or call +91 93105 40905. Share your destination, dates and number of guests, and we'll confirm what's available and the rate."
          }
        },
        {
          "@type": "Question",
          "name": "Are the offers available at every property?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not always. Offers vary by property, season and dates, so tell us where you want to stay and we'll check what applies."
          }
        },
        {
          "@type": "Question",
          "name": "How can I get the best room rate for my dates?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Booking early and keeping your dates flexible usually helps, and weekdays can be easier on the budget than peak weekends. If you want an affordable hotel booking, share your budget with us and we'll suggest what fits."
          }
        },
        {
          "@type": "Question",
          "name": "Can I add an offer to a longer stay?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often, yes. You can ask us about adding a weekend package to extra nights, and we'll check whether it can be arranged for your dates."
          }
        },
        {
          "@type": "Question",
          "name": "Do the offers include meals?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Some do. Daily breakfast comes with the longer-stay offer, and the dining offer includes breakfast and a dining credit. Check the inclusions on each offer, or ask us before you book."
          }
        }
      ]
    }
  ]



}

const blogPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/vicoh-logo.png"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": { "@id": "https://vicohhotel.com/#organization" },
      "inLanguage": "en-IN"
    },
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/blog#webpage",
      "url": "https://vicohhotel.com/blog",
      "name": "Travel Blog India | Destination Guides & Tips by VICOH",
      "description": "Honest travel stories from India's hills and beaches. Find places to visit, the best time to visit and holiday planning tips from VICOH Hotel & Resorts.",
      "isPartOf": { "@id": "https://vicohhotel.com/#website" },
      "breadcrumb": { "@id": "https://vicohhotel.com/blog#breadcrumb" },
      "mainEntity": { "@id": "https://vicohhotel.com/blog#blog" },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Blog",
      "@id": "https://vicohhotel.com/blog#blog",
      "name": "The VICOH Blog",
      "description": "A travel blog for India trips with destination guides, places to visit, the best time to visit and holiday planning tips from VICOH Hotel & Resorts.",
      "url": "https://vicohhotel.com/blog",
      "publisher": { "@id": "https://vicohhotel.com/#organization" },
      "inLanguage": "en-IN",
      "blogPost": [
        {
          "@type": "BlogPosting",
          "headline": "Mountains vs. Beaches: We Finally Settled It (Your Friends Won't Like the Answer)",
          "url": "https://vicohhotel.com/blog/mountains-vs-beaches",
          "image": "https://vicohhotel.com/images/blog/mountains-vs-beaches.jpg",
          "datePublished": "2026-12-02",
          "articleSection": "Hotel & Resorts",
          "author": { "@id": "https://vicohhotel.com/#organization" }
        },
        {
          "@type": "BlogPosting",
          "headline": "Why Mountain People Are Secretly Right (and Beach People Will Say the Same About Us)",
          "url": "https://vicohhotel.com/blog/why-mountain-people-are-secretly-right",
          "image": "https://vicohhotel.com/images/blog/mountain-people.jpg",
          "datePublished": "2026-12-02",
          "articleSection": "Hotel & Resorts",
          "author": { "@id": "https://vicohhotel.com/#organization" }
        },
        {
          "@type": "BlogPosting",
          "headline": "He Wants Mountains, She Wants Beaches: How to Pick a Honeymoon Without a Fight",
          "url": "https://vicohhotel.com/blog/how-to-pick-a-honeymoon",
          "image": "https://vicohhotel.com/images/blog/honeymoon-mountains-beaches.jpg",
          "datePublished": "2026-12-11",
          "articleSection": "Travel & Hospitality",
          "author": { "@id": "https://vicohhotel.com/#organization" }
        },
        {
          "@type": "BlogPosting",
          "headline": "The Weekend Escape Formula: Which City Gets You Out in Under 6 Hours?",
          "url": "https://vicohhotel.com/blog/weekend-escape-formula",
          "image": "https://vicohhotel.com/images/blog/weekend-escape.jpg",
          "datePublished": "2026-12-11",
          "articleSection": "Travel & Hospitality",
          "author": { "@id": "https://vicohhotel.com/#organization" }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/blog#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://vicohhotel.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://vicohhotel.com/blog" }
      ]
    }
  ]

}

const contactPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "alternateName": "Vicoh Hotel",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/vicoh-logo.png"
      },
      "email": "book@vicohhotel.com",
      "telephone": "+91-93105-40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No. 3, Palam Dwarka Road",
        "addressLocality": "New Delhi",
        "addressRegion": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "reservations",
          "telephone": "+91-93105-40905",
          "email": "book@vicohhotel.com",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        },
        {
          "@type": "ContactPoint",
          "contactType": "sales",
          "name": "Wedding and Conference Enquiries",
          "telephone": "+91-93105-40905",
          "email": "book@vicohhotel.com",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        }
      ],
      "areaServed": [
        { "@type": "City", "name": "Manali" },
        { "@type": "City", "name": "Goa" },
        { "@type": "Place", "name": "Jim Corbett" },
        { "@type": "City", "name": "Jaipur" },
        { "@type": "City", "name": "Udaipur" },
        { "@type": "City", "name": "Delhi" },
        { "@type": "City", "name": "Dehradun" },
        { "@type": "City", "name": "Ranikhet" }
      ],
      "sameAs": [
        "https://www.instagram.com/your-vicoh-handle",
        "https://www.facebook.com/your-vicoh-page",
        "https://www.pinterest.com/your-vicoh-profile",
        "https://www.youtube.com/@your-vicoh-channel"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": { "@id": "https://vicohhotel.com/#organization" },
      "inLanguage": "en-IN"
    },
    {
      "@type": "ContactPage",
      "@id": "https://vicohhotel.com/contact#webpage",
      "url": "https://vicohhotel.com/contact",
      "name": "Vicoh Hotel Contact | Room, Wedding & Conference Enquiry",
      "description": "Contact Vicoh Hotel & Resorts for room bookings, weddings and conference enquiries. Call, WhatsApp or send a note and our team will plan it with you.",
      "isPartOf": { "@id": "https://vicohhotel.com/#website" },
      "about": { "@id": "https://vicohhotel.com/#organization" },
      "mainEntity": { "@id": "https://vicohhotel.com/#organization" },
      "breadcrumb": { "@id": "https://vicohhotel.com/contact#breadcrumb" },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/contact#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://vicohhotel.com/" },
        { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://vicohhotel.com/contact" }
      ]
    }
  ]

}

const manaliDestinationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "Vicoh Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "email": "book@vicohhotel.com",
      "telephone": "+91-93105-40905",
      "sameAs": [
        "https://www.instagram.com/vicohhotels",
        "https://www.facebook.com/vicohhotelsresorts",
        "https://www.pinterest.com/vicohhotelsresorts",
        "https://www.youtube.com/@VicohHotelsResorts"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "Vicoh Hotel & Resorts",
      "publisher": { "@id": "https://vicohhotel.com/#organization" }
    },
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/destinations/manali#webpage",
      "url": "https://vicohhotel.com/destinations/manali",
      "name": "Hotels in Manali for Mountain Stays | Vicoh Hotel & Resorts",
      "description": "Find hotels in Manali with Vicoh Hotel & Resorts. Stay at Sparklyn View for Himalayan views, check your dates and send u your booking enquiry.",
      "inLanguage": "en-IN",
      "isPartOf": { "@id": "https://vicohhotel.com/#website" },
      "breadcrumb": { "@id": "https://vicohhotel.com/destinations/manali#breadcrumb" },
      "mainEntity": { "@id": "https://vicohhotel.com/our-hotels/sparklyn-view-manali#hotel" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/destinations/manali#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://vicohhotel.com/" },
        { "@type": "ListItem", "position": 2, "name": "Manali", "item": "https://vicohhotel.com/destinations/manali" }
      ]
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/sparklyn-view-manali#hotel",
      "name": "Sparklyn View, Manali",
      "url": "https://vicohhotel.com/our-hotels/sparklyn-view-manali",
      "description": "A 17-room mountain retreat in Manali with Himalayan views.",
      "numberOfRooms": 17,
      "telephone": "+91-93105-40905",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Manali",
        "addressRegion": "Himachal Pradesh",
        "addressCountry": "IN"
      },
      "parentOrganization": { "@id": "https://vicohhotel.com/#organization" }
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/destinations/manali#faq",
      "isPartOf": { "@id": "https://vicohhotel.com/destinations/manali#webpage" },
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Will I see snow in Manali if I visit in December?",
          "acceptedAnswer": { "@type": "Answer", "text": "You might, but nobody can promise it. Snowfall in town changes from year to year, and January usually gives a better chance than early December. If seeing snow matters most, ask about road conditions towards Solang or the Atal Tunnel once you arrive." }
        },
        {
          "@type": "Question",
          "name": "My overnight bus reaches Manali early in the morning. Can I check in right away?",
          "acceptedAnswer": { "@type": "Answer", "text": "Not always. If last night's guests are still in the room, you may have to wait a bit. So mention your bus timing when you send your Manali hotel booking request, and ask if you can at least drop your bags and freshen up." }
        },
        {
          "@type": "Question",
          "name": "Can I get a room with a balcony and a mountain view?",
          "acceptedAnswer": { "@type": "Answer", "text": "Mention both in your enquiry. If you want a hotel in Manali with balcony, ask us to confirm the exact room type for your dates, because views can differ from room to room." }
        },
        {
          "@type": "Question",
          "name": "We are travelling with kids and grandparents. What should we ask before booking?",
          "acceptedAnswer": { "@type": "Answer", "text": "Ask about stairs, rooms close to each other, extra bedding, hot water, heating and meal timings. These questions are worth asking any of the family hotels in Manali, including ours." }
        },
        {
          "@type": "Question",
          "name": "Can a taxi drop us right at the hotel?",
          "acceptedAnswer": { "@type": "Answer", "text": "Hill roads and local parking rules can affect this. Before you travel, ask our team for the exact location, the last drop point and the parking options." }
        },
        {
          "@type": "Question",
          "name": "What happens if my flight to Bhuntar gets cancelled?",
          "acceptedAnswer": { "@type": "Answer", "text": "Flights into Bhuntar depend heavily on the weather. Read the cancellation terms before you pay, and keep a road option through Chandigarh in mind." }
        },
        {
          "@type": "Question",
          "name": "How many nights are enough for Manali?",
          "acceptedAnswer": { "@type": "Answer", "text": "Three nights cover Old Manali, Hadimba Temple and a day in Solang Valley. Add a fourth if you want to drive through the Atal Tunnel to Sissu without rushing." }
        },
        {
          "@type": "Question",
          "name": "Is it safe to plan a trip during the monsoon?",
          "acceptedAnswer": { "@type": "Answer", "text": "Travel is possible, but landslides can block roads in July and August. Check official road and weather updates before leaving, and avoid a tight return schedule." }
        },
        {
          "@type": "Question",
          "name": "What should I pack that people usually forget?",
          "acceptedAnswer": { "@type": "Answer", "text": "Shoes with a good grip, a warm layer even in summer, sunscreen, your regular medicines and a photo ID for every adult." }
        },
        {
          "@type": "Question",
          "name": "How do I check availability at Sparklyn View?",
          "acceptedAnswer": { "@type": "Answer", "text": "Tap Enquire Now, call +91 93105 40905 or write to book@vicohhotel.com. Share your dates, number of guests and room preference." }
        }
      ]
    }
  ]

}

export const corbettDestinationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "Vicoh Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "email": "book@vicohhotel.com",
      "telephone": "+91-93105-40905",
      "sameAs": [
        "https://www.instagram.com/vicohhotels",
        "https://www.facebook.com/vicohhotelsresorts",
        "https://www.pinterest.com/vicohhotelsresorts",
        "https://www.youtube.com/@VicohHotelsResorts"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "Vicoh Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/destinations/corbett#webpage",
      "url": "https://vicohhotel.com/destinations/corbett",
      "name": "Resorts in Jim Corbett | Vicoh Hotel & Resorts",
      "description": "Explore resorts in Jim Corbett with Vicoh Hotel & Resorts. Compare Onyxx Nature Resort and Crestmont The Jungle Gems, then enquire for your dates.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/destinations/corbett#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/destinations/corbett#resorts"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/destinations/corbett#breadcrumb",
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
          "name": "Corbett",
          "item": "https://vicohhotel.com/destinations/corbett"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://vicohhotel.com/destinations/corbett#resorts",
      "name": "Vicoh Stays in Corbett",
      "numberOfItems": 2,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@id": "https://vicohhotel.com/our-hotels/onyxx-nature-resort#resort"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@id": "https://vicohhotel.com/destinations/corbett#jungle-gems"
          }
        }
      ]
    },
    {
      "@type": "Resort",
      "@id": "https://vicohhotel.com/our-hotels/onyxx-nature-resort#resort",
      "name": "Onyxx Nature Resort",
      "url": "https://vicohhotel.com/our-hotels/onyxx-nature-resort",
      "description": "Six acres of green near Corbett, with rooms, suites and pool villas for families and groups.",
      "numberOfRooms": 54,
      "telephone": "+91-93105-40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Choi",
        "addressLocality": "Ramnagar",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      },
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "Resort",
      "@id": "https://vicohhotel.com/destinations/corbett#jungle-gems",
      "name": "Crestmont The Jungle Gems, Jim Corbett",
      "description": "Cottage stays with open lawns and banquet halls, for a slower break close to nature.",
      "telephone": "+91-93105-40905",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Jim Corbett",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      },
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/destinations/corbett#faq",
      "isPartOf": {
        "@id": "https://vicohhotel.com/destinations/corbett#webpage"
      },
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does my room booking include a jungle safari?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Do not assume it does. Safari permits are issued separately, so ask us what your booking covers and check the official portal for permit availability."
          }
        },
        {
          "@type": "Question",
          "name": "We want to see a tiger. Can you promise a sighting?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No one can. You may see pugmarks, hear an alarm call or get lucky. More than one safari gives you more chances, but it is still the jungle's decision."
          }
        },
        {
          "@type": "Question",
          "name": "Is Corbett open in the monsoon?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Partly. Jhirna and Dhela generally stay open, subject to weather, while several other zones close. Check before you book travel."
          }
        },
        {
          "@type": "Question",
          "name": "How many nights should we stay?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Two nights are enough for one or two safaris and some rest. Choose three if you want to add Kaladhungi or Corbett Falls."
          }
        },
        {
          "@type": "Question",
          "name": "Which should I choose, Onyxx or The Jungle Gems?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look at Onyxx Nature Resort for suites, pool villas or a larger group. Look at Crestmont The Jungle Gems if you would like a cottage stay."
          }
        },
        {
          "@type": "Question",
          "name": "Is this a resort near Jim Corbett National Park that suits children?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both stays welcome family enquiries. Share your children's ages, and check the current age and safety guidance for safaris before booking."
          }
        },
        {
          "@type": "Question",
          "name": "What should I wear on a safari?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Olive, brown or other muted colours and closed shoes. In winter, add a jacket, cap and gloves for the early drive."
          }
        },
        {
          "@type": "Question",
          "name": "Can we hold a function at the resort?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both properties have facilities for events. Send us the date, guest count and type of occasion so we can confirm space and charges."
          }
        },
        {
          "@type": "Question",
          "name": "How do I check availability?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tap Enquire Now, call +91 93105 40905 or write to book@vicohhotel.com."
          }
        }
      ]
    }
  ]

}

export const jaipurDestinationSchema = {

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/destinations/jaipur#webpage",
      "url": "https://vicohhotel.com/destinations/jaipur",
      "name": "Hotels in Jaipur | Heritage Stays by Vicoh Hotel & Resorts",
      "description": "Compare two Vicoh Hotel & Resorts stays in Jaipur, Crestmont Ashapurna and Crestmont Royals, from ₹5,500 a night. Plan your Pink City trip.",
      "inLanguage": "en-IN",
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@id": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur#hotel"
            }
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@id": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur#hotel"
            }
          }
        ]
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/destinations/jaipur#breadcrumb"
      }
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur#hotel",
      "name": "Crestmont Ashapurna, Jaipur",
      "url": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur",
      "description": "A City Heritage Stay with 30 rooms, a comfortable base for the forts, palaces and bazaars of the Pink City.",
      "numberOfRooms": 30,
      "priceRange": "From ₹5,500 per night",
      "telephone": "+91-93105-40905",
      "email": "book@vicohhotel.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Jaipur",
        "addressRegion": "Rajasthan",
        "addressCountry": "IN"
      },
      "brand": {
        "@type": "Brand",
        "name": "Vicoh Hotel & Resorts"
      }
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur#hotel",
      "name": "Crestmont Royals, Jaipur",
      "url": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur",
      "description": "A City Heritage Stay with 25 rooms and four experiences, offering a quiet evening after days at the forts and old markets.",
      "numberOfRooms": 25,
      "priceRange": "From ₹6,500 per night",
      "telephone": "+91-93105-40905",
      "email": "book@vicohhotel.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Jaipur",
        "addressRegion": "Rajasthan",
        "addressCountry": "IN"
      },
      "brand": {
        "@type": "Brand",
        "name": "Vicoh Hotel & Resorts"
      }
    },
    {
      "@type": "BreadcrumbList",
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
          "name": "Destinations",
          "item": "https://vicohhotel.com/destinations"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Jaipur",
          "item": "https://vicohhotel.com/destinations/jaipur"
        }
      ],
      "@id": "https://vicohhotel.com/destinations/jaipur#breadcrumb"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What can I see in Jaipur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hawa Mahal, Amber Fort and City Palace are the classic first stops. Add Jantar Mantar, an evening in the old bazaars and a few local meals, and you have a full trip."
          }
        },
        {
          "@type": "Question",
          "name": "When is a good time to visit Jaipur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "October to March is generally the most comfortable, with cooler days for sightseeing. Summers can be very hot, so if you visit then, keep your outings to the early morning and evening."
          }
        },
        {
          "@type": "Question",
          "name": "How many Vicoh hotels are there in Jaipur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "There are two: Crestmont Ashapurna with 30 rooms and Crestmont Royals with 25 rooms. Both are City Heritage Stays."
          }
        },
        {
          "@type": "Question",
          "name": "How do I plan my Jaipur hotel booking?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Compare the two hotels, read through the room details and send us your preferred dates and number of guests. The team will check availability and help you complete the booking."
          }
        },
        {
          "@type": "Question",
          "name": "Which is the better choice for a hotel stay in the Pink City?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both give you a comfortable base for the forts, palaces and bazaars. Crestmont Ashapurna starts at ₹5,500 per night and has more rooms, while Crestmont Royals starts at ₹6,500 per night and offers four experiences."
          }
        },
        {
          "@type": "Question",
          "name": "Are there family hotels in Jaipur with Vicoh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Families are welcome at both properties. Tell us how many adults and children are travelling when you enquire, and we will help you find rooms that suit your group."
          }
        },
        {
          "@type": "Question",
          "name": "How do I get around Jaipur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Taxis, app-based cabs, auto rickshaws and local vehicles are all easy to find. If you plan to cover several sights in a day, arrange your route in advance to save time."
          }
        }
      ],
      "@id": "https://vicohhotel.com/destinations/jaipur#faq"
    }
  ]

}

export const udaipurDestinationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/destinations/udaipur#webpage",
      "url": "https://vicohhotel.com/destinations/udaipur",
      "name": "Hotel in Udaipur for Lake City Trips | Vicoh Hotel & Resorts",
      "description": "Stay in Udaipur with Vicoh Hotel & Resorts. Check rooms and available dates and plan your visit to the lakes and palaces of this much-loved Rajasthan city.",
      "inLanguage": "en-IN",
      "mainEntity": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/destinations/udaipur#breadcrumb"
      }
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur#hotel",
      "name": "Crestmont Admire, Udaipur",
      "url": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur",
      "description": "Crestmont Admire is a Lake City Stay in Udaipur with 28 rooms and 3 experiences to choose from.",
      "numberOfRooms": 28,
      "priceRange": "From ₹7,500 per night",
      "telephone": "+91-93105-40905",
      "email": "book@vicohhotel.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Udaipur",
        "addressRegion": "Rajasthan",
        "addressCountry": "IN"
      },
      "brand": {
        "@type": "Brand",
        "name": "Vicoh Hotel & Resorts"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/destinations/udaipur#breadcrumb",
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
          "name": "Destinations",
          "item": "https://vicohhotel.com/destinations"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Udaipur",
          "item": "https://vicohhotel.com/destinations/udaipur"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/destinations/udaipur#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Udaipur known for?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most people know Udaipur as the City of Lakes. Lake Pichola, the City Palace and Jag Mandir are what bring visitors here, and the old bazaars and Mewari food keep them wandering for a few more days."
          }
        },
        {
          "@type": "Question",
          "name": "When is the best time to visit Udaipur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Go between October and March if you can. Days are mild and the evenings by the lake are lovely. May and June get properly hot, while the monsoon is wet but turns the hills green."
          }
        },
        {
          "@type": "Question",
          "name": "How do I reach Udaipur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Easiest is to fly into Maharana Pratap Airport. If you prefer trains, Udaipur City Railway Station is well connected, and from Jaipur or Ahmedabad you can also drive."
          }
        },
        {
          "@type": "Question",
          "name": "How do I make an Udaipur hotel booking with Vicoh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hit Enquire Now and tell us your dates and how many of you are travelling. We will check the rooms at Crestmont Admire and confirm back. You can also write to book@vicohhotel.com or call +91 93105 40905."
          }
        },
        {
          "@type": "Question",
          "name": "Is Udaipur good for a family trip?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The main sights are close to each other, boat rides are easy for all ages, and there is plenty of open space to walk around. When you enquire, mention the number of adults and children so we can suggest suitable rooms."
          }
        },
        {
          "@type": "Question",
          "name": "How many days are enough in Udaipur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Two nights cover the City Palace, Lake Pichola and the markets. Three nights let you add Saheliyon ki Bari, Fateh Sagar and a slower pace. Add one more day if you want to visit Kumbhalgarh or Ranakpur."
          }
        },
        {
          "@type": "Question",
          "name": "What should I look for when choosing a hotel in Udaipur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Check how far the hotel is from the lakes and the old city, what room options are available for your group, and what recent guests say. Crestmont Admire has a 4.7 rating from 240 reviews."
          }
        }
      ]
    }
  ]

}

export const delhiDestinationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/destinations/delhi#webpage",
      "url": "https://vicohhotel.com/destinations/delhi",
      "name": "Hotel in Delhi for Business and Leisure | Vicoh Hotel & Resorts",
      "description": "Book a Delhi stay with Vicoh Hotel & Resorts for work trips, family visits or sightseeing. Check room options and available dates before your city visit.",
      "inLanguage": "en-IN",
      "mainEntity": { "@id": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi#hotel" },
      "breadcrumb": { "@id": "https://vicohhotel.com/destinations/delhi#breadcrumb" }
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi#hotel",
      "name": "Crestmont Nirvana, Delhi",
      "url": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi",
      "description": "Crestmont Nirvana is a City Stay in Delhi with 40 rooms and 3 experiences, suited to work trips and family stays.",
      "numberOfRooms": 40,
      "priceRange": "From ₹6,000 per night",
      "telephone": "+91-93105-40905",
      "email": "book@vicohhotel.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "New Delhi",
        "addressRegion": "Delhi",
        "addressCountry": "IN"
      },
      "brand": { "@type": "Brand", "name": "Vicoh Hotel & Resorts" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/destinations/delhi#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://vicohhotel.com/" },
        { "@type": "ListItem", "position": 2, "name": "Destinations", "item": "https://vicohhotel.com/destinations" },
        { "@type": "ListItem", "position": 3, "name": "Delhi", "item": "https://vicohhotel.com/destinations/delhi" }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/destinations/delhi#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What can I do in Delhi?",
          "acceptedAnswer": { "@type": "Answer", "text": "Delhi has monuments like the Red Fort, Humayun’s Tomb, India Gate and Qutub Minar, along with busy markets, old food lanes and good restaurants. A few days is enough to cover the main sights." }
        },
        {
          "@type": "Question",
          "name": "When is the best time to visit Delhi?",
          "acceptedAnswer": { "@type": "Answer", "text": "Go between October and March if you can. Days are mild and the weather is good for sightseeing. Summers get very hot and July to September is the monsoon." }
        },
        {
          "@type": "Question",
          "name": "How do I reach Delhi?",
          "acceptedAnswer": { "@type": "Answer", "text": "Fly into Indira Gandhi International Airport, take a train to New Delhi, Old Delhi or Hazrat Nizamuddin, or drive in from nearby cities in northern India." }
        },
        {
          "@type": "Question",
          "name": "How do I make a Delhi hotel booking with Vicoh?",
          "acceptedAnswer": { "@type": "Answer", "text": "Hit Enquire Now and tell us your dates and how many people are travelling. We will check rooms at Crestmont Nirvana and get back to you. You can also write to book@vicohhotel.com or call +91 93105 40905." }
        },
        {
          "@type": "Question",
          "name": "Is Crestmont Nirvana good for both business and family guests?",
          "acceptedAnswer": { "@type": "Answer", "text": "It does both well. Crestmont Nirvana is a city hotel, so it suits a work trip as easily as a family holiday. Tell us your requirements when you enquire and we will suggest suitable rooms." }
        },
        {
          "@type": "Question",
          "name": "Which Vicoh hotel is best for a work trip in Delhi?",
          "acceptedAnswer": { "@type": "Answer", "text": "Crestmont Nirvana is our hotel in Delhi, with 40 rooms and a 4.5 rating from 300 reviews. Send us your meeting locations and dates, and we will work out the rest with you." }
        },
        {
          "@type": "Question",
          "name": "How many days are enough in Delhi?",
          "acceptedAnswer": { "@type": "Answer", "text": "Two days cover the main monuments and one market. Three or four days let you add South Delhi, gardens and slower meals without rushing." }
        }
      ]
    }
  ]

}

export const dehradunDestinationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "Vicoh Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "email": "book@vicohhotel.com",
      "telephone": "+91-93105-40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://www.instagram.com/vicohhotels",
        "https://www.facebook.com/vicohhotelsresorts",
        "https://www.pinterest.com/vicohhotelsresorts",
        "https://www.youtube.com/@VicohHotelsResorts"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "Vicoh Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/destinations/dehradun#webpage",
      "url": "https://vicohhotel.com/destinations/dehradun",
      "name": "Hotel in Dehradun for Valley Getaways | Vicoh Hotel & Resorts",
      "description": "Find a Dehradun stay with Vicoh Hotel & Resorts. Check rooms and dates for a work trip, family visit or a relaxed break in the green Doon Valley region.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "about": {
        "@type": "City",
        "name": "Dehradun"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/destinations/dehradun#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/destinations/dehradun#hotels"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/destinations/dehradun#breadcrumb",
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
          "name": "Destinations",
          "item": "https://vicohhotel.com/destinations"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Dehradun",
          "item": "https://vicohhotel.com/destinations/dehradun"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://vicohhotel.com/destinations/dehradun#hotels",
      "name": "Vicoh Stays in Dehradun",
      "numberOfItems": 2,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Hotel",
            "@id": "https://vicohhotel.com/destinations/dehradun#crestmont-sunshine",
            "name": "Crestmont Sunshine, Dehradun",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Dehradun",
              "addressRegion": "Uttarakhand",
              "addressCountry": "IN"
            },
            "telephone": "+91-93105-40905",
            "parentOrganization": {
              "@id": "https://vicohhotel.com/#organization"
            },
            "url": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun",
            "numberOfRooms": 24,
            "priceRange": "From ₹5,000 per night"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Resort",
            "@id": "https://vicohhotel.com/destinations/dehradun#crestmont-ataraxia",
            "name": "Crestmont Ataraxia Resort, Dehradun",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Dehradun",
              "addressRegion": "Uttarakhand",
              "addressCountry": "IN"
            },
            "telephone": "+91-93105-40905",
            "parentOrganization": {
              "@id": "https://vicohhotel.com/#organization"
            },
            "priceRange": "From ₹12,000 per night"
          }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/destinations/dehradun#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which Vicoh hotels are in Dehradun?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Vicoh Hotel & Resorts has two: Crestmont Sunshine and Crestmont Ataraxia Resort."
          }
        },
        {
          "@type": "Question",
          "name": "How do I make a Dehradun hotel booking with Vicoh?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Use the Enquire button on either hotel, call +91 93105 40905 or write to book@vicohhotel.com with your dates and number of guests."
          }
        },
        {
          "@type": "Question",
          "name": "What do Vicoh’s Dehradun stays cost per night?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Crestmont Sunshine starts from ₹5,000 per night and Crestmont Ataraxia Resort from ₹12,000 per night. Rates can change with dates and room type."
          }
        },
        {
          "@type": "Question",
          "name": "I’m coming for the IMA passing out parade. When should I book?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "As early as you can. Parades are held in June and December, and many families travel in for them."
          }
        },
        {
          "@type": "Question",
          "name": "When is a good time to visit Dehradun?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "October to April is generally pleasant. Carry warm clothes from December to February."
          }
        },
        {
          "@type": "Question",
          "name": "Can I stay in Dehradun and see Mussoorie in a day?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. It is about 35 km each way, so set off early and allow extra time on summer weekends."
          }
        }
      ]
    }
  ]

}

export const ranikhetDestinationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "Vicoh Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "email": "book@vicohhotel.com",
      "telephone": "+91-93105-40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://www.instagram.com/vicohhotels",
        "https://www.facebook.com/vicohhotelsresorts",
        "https://www.pinterest.com/vicohhotelsresorts",
        "https://www.youtube.com/@VicohHotelsResorts"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "Vicoh Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/destinations/ranikhet#webpage",
      "url": "https://vicohhotel.com/destinations/ranikhet",
      "name": "Hotel in Ranikhet for Hill Holidays | Vicoh Hotel & Resorts",
      "description": "Plan a quiet hill holiday in Ranikhet with Vicoh Hotel & Resorts. Check room availability and dates and enjoy a slow break in the mountains of Uttarakhand.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "about": {
        "@type": "City",
        "name": "Ranikhet"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/destinations/ranikhet#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/destinations/ranikhet#crestmont-snowview"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/destinations/ranikhet#breadcrumb",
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
          "name": "Destinations",
          "item": "https://vicohhotel.com/destinations"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Ranikhet",
          "item": "https://vicohhotel.com/destinations/ranikhet"
        }
      ]
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/destinations/ranikhet#crestmont-snowview",
      "name": "Crestmont Snowview, Ranikhet",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Ranikhet",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      },
      "telephone": "+91-93105-40905",
      "numberOfRooms": 18,
      "priceRange": "From ₹5,500 per night",
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/destinations/ranikhet#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Ranikhet known for?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pine and oak forests, Himalayan views, a golf course, Jhula Devi Temple and its link with the Kumaon Regiment."
          }
        },
        {
          "@type": "Question",
          "name": "When is a good time to visit Ranikhet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "March to June suits families escaping the summer. September to November is a good choice for clearer views."
          }
        },
        {
          "@type": "Question",
          "name": "How do I reach Ranikhet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Come by train to Kathgodam or fly to Pantnagar, then continue by road. You can also drive from Delhi."
          }
        },
        {
          "@type": "Question",
          "name": "Does Ranikhet get snow?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Some winters bring snowfall, mostly in December to February, but it is never certain. Please don’t plan a trip on the promise of it."
          }
        },
        {
          "@type": "Question",
          "name": "How many days are enough for Ranikhet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Two nights cover the main sights. Three nights leave room to do very little, which is rather the point."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book Crestmont Snowview?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Call Vicoh Hotel & Resorts on +91 93105 40905 or write to book@vicohhotel.com with your dates and number of guests."
          }
        }
      ]
    }
  ]

}

export const destinationSchema = {

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "Vicoh Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "email": "book@vicohhotel.com",
      "telephone": "+91-93105-40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      },
      "sameAs": [
        "https://www.instagram.com/vicohhotels",
        "https://www.facebook.com/vicohhotelsresorts",
        "https://www.pinterest.com/vicohhotelsresorts",
        "https://www.youtube.com/@VicohHotelsResorts"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "Vicoh Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "CollectionPage",
      "@id": "https://vicohhotel.com/destinations#webpage",
      "url": "https://vicohhotel.com/destinations",
      "name": "Holiday Destinations in India | Vicoh Hotel & Resorts",
      "description": "Explore holiday destinations in India with Vicoh Hotel & Resorts, from Manali and Ranikhet to Jaipur, Udaipur and Goa. Pick a place and plan your stay.",
      "inLanguage": "en-IN",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/destinations#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/destinations#list"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/destinations#breadcrumb",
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
          "name": "Destinations",
          "item": "https://vicohhotel.com/destinations"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://vicohhotel.com/destinations#list",
      "name": "Our Destinations",
      "numberOfItems": 8,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Corbett",
          "url": "https://vicohhotel.com/destinations/corbett"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Dehradun",
          "url": "https://vicohhotel.com/destinations/dehradun"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Goa",
          "url": "https://vicohhotel.com/destinations/goa"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Jaipur",
          "url": "https://vicohhotel.com/destinations/jaipur"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Delhi",
          "url": "https://vicohhotel.com/destinations/delhi"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Manali",
          "url": "https://vicohhotel.com/destinations/manali"
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Ranikhet",
          "url": "https://vicohhotel.com/destinations/ranikhet"
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "Udaipur",
          "url": "https://vicohhotel.com/destinations/udaipur"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://vicohhotel.com/destinations#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which destinations does Vicoh Hotel & Resorts cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Corbett, Dehradun, Goa, Jaipur, Delhi, Manali, Ranikhet and Udaipur."
          }
        },
        {
          "@type": "Question",
          "name": "Which destination is good for a first family trip?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Jaipur is a comfortable start, with short sightseeing drives and plenty to keep all ages interested."
          }
        },
        {
          "@type": "Question",
          "name": "Where can I go for a quiet break?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ranikhet suits travellers who want forests and very little rush."
          }
        },
        {
          "@type": "Question",
          "name": "Can I combine two destinations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Jaipur with Udaipur, or Corbett with Ranikhet, make sensible pairs. Allow a day for the drive or train between them."
          }
        },
        {
          "@type": "Question",
          "name": "How do I book?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Call +91 93105 40905 or write to book@vicohhotel.com with your dates, group size and preferred destination."
          }
        }
      ]
    }
  ]



}

export const sparklynViewSchema = {
    "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "telephone": "+91 93105 40905",
      "email": "book@vicohhotel.com"
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/sparklyn-view-manali#hotel",
      "name": "Sparklyn View, Manali",
      "url": "https://vicohhotel.com/our-hotels/sparklyn-view-manali",
      "description": "VICOH Sparklyn View offers a peaceful mountain retreat in Manali with 17 well-appointed rooms, including 9 centrally heated rooms, personal balconies, mountain views, luxury suites, spa and wellness facilities, a mountain restaurant and bonfire area.",
      "image": [
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_2000,c_limit/v1790580914/room6.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1790580901/buildingview1.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1790580901/entrance2.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1790580914/receptions3.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1790580910/lobby4.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1790580897/gallery5.jpg"
      ],
      "numberOfRooms": 17,
      "checkinTime": "14:00:00",
      "checkoutTime": "12:00:00",
      "telephone": "+91 93105 40905",
      "email": "reservations@vicohhotel.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Manali",
        "addressRegion": "Himachal Pradesh",
        "addressCountry": "IN"
      },
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Centrally Heated Rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Personal Balcony Rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Mountain View Rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Luxury Suites",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Spa and Wellness",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Mountain Restaurant",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Bonfire Area",
          "value": true
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/sparklyn-view-manali#webpage",
      "url": "https://vicohhotel.com/our-hotels/sparklyn-view-manali",
      "name": "Sparklyn View, Manali | VICOH Hotel & Resorts",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/our-hotels/sparklyn-view-manali#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/sparklyn-view-manali#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/sparklyn-view-manali#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Sparklyn View, Manali",
          "item": "https://vicohhotel.com/our-hotels/sparklyn-view-manali"
        }
      ]
    }
  ]
}

//Yaha se 
export const cielorraHeritageVillaSchema ={
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "telephone": "+91 93105 40905",
      "email": "book@vicohhotel.com"
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/cielorra-heritage-villa#hotel",
      "name": "Cielorra Heritage Villa",
      "url": "https://vicohhotel.com/our-hotels/cielorra-heritage-villa",
      "description": "Cielorra Heritage Villa is a beautifully designed private retreat in Saligao, North Goa, featuring four spacious bedrooms, a private swimming pool, aesthetic living areas and a fully equipped kitchen. Ideal for family vacations, friends' getaways, celebrations and special occasions.",
      "image": [
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_2000,c_limit/v1791546574/44.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791546572/4.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791546560/3S7A0862-HDR.jpg.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791546565/3S7A0934-HDR.jpg.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791546562/3.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791546554/1.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791546568/3S7A1030-HDR.jpg.jpg"
      ],
      "numberOfRooms": {
        "@type": "QuantitativeValue",
        "value": 4,
        "unitText": "bedrooms"
      },
      "checkinTime": "14:00:00",
      "checkoutTime": "12:00:00",
      "telephone": "+91 93105 40905",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Anjuna",
        "addressRegion": "Goa",
        "addressCountry": "IN"
      },
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Private Swimming Pool",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Aesthetic Living Areas",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Fully Equipped Kitchen",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Dedicated Parking",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Private Chef",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Barbecue Setup",
          "value": true
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/cielorra-heritage-villa#webpage",
      "url": "https://vicohhotel.com/our-hotels/cielorra-heritage-villa",
      "name": "Cielorra Heritage Villa | VICOH Hotel & Resorts",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/our-hotels/cielorra-heritage-villa#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/cielorra-heritage-villa#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/cielorra-heritage-villa#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cielorra Heritage Villa",
          "item": "https://vicohhotel.com/our-hotels/cielorra-heritage-villa"
        }
      ]
    }
  ]


}

export const cielorraVillasAssagaoSchema ={

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "telephone": "+91 93105 40905",
      "email": "book@vicohhotel.com"
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/cielorra-villas-assagao#hotel",
      "name": "Cielorra Villas – Assagao",
      "url": "https://vicohhotel.com/our-hotels/cielorra-villas-assagao",
      "description": "Cielorra Villas in Assagao is a private luxury retreat in North Goa featuring three spacious bedrooms, a private swimming pool, an elegant living and dining area, and a fully equipped kitchen. Ideal for family holidays, friends' getaways and celebrations.",
      "image": [
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_2000,c_limit/v1791548787/3S7A0199-HDR_1.jpg.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791548800/3S7A0351-HDR_1.jpg.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791548793/3S7A0263-HDR_1.jpg.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791548792/3S7A0259-HDR_1.jpg.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791548779/3S7A0123-HDR_1.jpg.jpg",
        "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto,w_900,c_limit/v1791548780/3S7A0115-HDR_1.jpg.jpg"
      ],
      "numberOfRooms": {
        "@type": "QuantitativeValue",
        "value": 3,
        "unitText": "bedrooms"
      },
      "checkinTime": "14:00:00",
      "checkoutTime": "12:00:00",
      "telephone": "+91 93105 40905",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Assagao",
        "addressRegion": "North Goa",
        "addressCountry": "IN"
      },
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Private Swimming Pool",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Elegant Living and Dining Area",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Fully Equipped Kitchen",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Dedicated Parking",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Private Chef on Request",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Barbecue Setup on Request",
          "value": true
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/cielorra-villas-assagao#webpage",
      "url": "https://vicohhotel.com/our-hotels/cielorra-villas-assagao",
      "name": "Cielorra Villas – Assagao | VICOH Hotel & Resorts",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/our-hotels/cielorra-villas-assagao#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/cielorra-villas-assagao#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/cielorra-villas-assagao#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cielorra Villas – Assagao",
          "item": "https://vicohhotel.com/our-hotels/cielorra-villas-assagao"
        }
      ]
    }
  ]


}


export const onyxxNatureResortSchema ={

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "telephone": "+91 93105 40905",
      "email": "book@vicohhotel.com"
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/onyxx-nature-resort#hotel",
      "name": "Onyxx Nature Resort",
      "url": "https://vicohhotel.com/our-hotels/onyxx-nature-resort",
      "description": "Onyxx Nature Resort is a 6-acre nature resort in Choii, Ramnagar, Nainital, Uttarakhand. Featuring 54 rooms and suites, including Superior Rooms, Family Suites, Jacuzzi Suites and Pool Villas, the resort offers accommodation for family holidays, weddings, events and conferences.",
      "telephone": "+91 93105 40905",
      "email": "OnyxxResort@gmail.com",
      "numberOfRooms": 54,
      "checkinTime": "14:00:00",
      "checkoutTime": "10:00:00",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Near Hanuman Dhaam, Choii, Ramnagar",
        "addressLocality": "Ramnagar",
        "addressRegion": "Uttarakhand",
        "postalCode": "244715",
        "addressCountry": "IN"
      },
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "containsPlace": [
        {
          "@type": "HotelRoom",
          "name": "Superior Room",
          "description": "225 sq ft accommodation.",
          "occupancy": {
            "@type": "QuantitativeValue",
            "value": 2,
            "unitText": "persons"
          }
        },
        {
          "@type": "HotelRoom",
          "name": "Premier Family Suite",
          "description": "336 sq ft family suite."
        },
        {
          "@type": "HotelRoom",
          "name": "Executive Jacuzzi / Bathtub",
          "description": "225 sq ft accommodation with Jacuzzi or bathtub."
        },
        {
          "@type": "HotelRoom",
          "name": "Signature Family Suite with Jacuzzi",
          "description": "450 sq ft family suite with Jacuzzi."
        },
        {
          "@type": "HotelRoom",
          "name": "Pool Villa",
          "description": "336 sq ft pool villa."
        }
      ],
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "King Bed",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Balcony / Pool View",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Air Conditioning",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Television",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Wi-Fi",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Bathroom Amenities",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Gaming Zone",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Conference Halls",
          "value": true
        }
      ]
    },
    {
      "@type": "Restaurant",
      "@id": "https://vicohhotel.com/our-hotels/onyxx-nature-resort#restaurant",
      "name": "Spice Deck",
      "description": "Multi-cuisine restaurant at Onyxx Nature Resort, serving breakfast, lunch and dinner.",
      "servesCuisine": "Multi-cuisine",
      "openingHours": "Mo-Su 08:00-22:30",
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "containedInPlace": {
        "@id": "https://vicohhotel.com/our-hotels/onyxx-nature-resort#hotel"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/onyxx-nature-resort#webpage",
      "url": "https://vicohhotel.com/our-hotels/onyxx-nature-resort",
      "name": "Onyxx Nature Resort | VICOH Hotel & Resorts",
      "description": "Discover Onyxx Nature Resort in Ramnagar, Nainital, featuring 54 rooms, a multi-cuisine restaurant, conference halls, wedding lawns and resort experiences.",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/our-hotels/onyxx-nature-resort#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/onyxx-nature-resort#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/onyxx-nature-resort#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Onyxx Nature Resort",
          "item": "https://vicohhotel.com/our-hotels/onyxx-nature-resort"
        }
      ]
    }
  ]


}


export const jimCorbettSchema ={
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": "https://vicohhotel.com/images/logo/logo.webp",
      "telephone": "+91 93105 40905",
      "email": "book@vicohhotel.com"
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      }
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-the-jungle-gems-jim-corbett#hotel",
      "name": "Crestmont The Jungle Gems, Jim Corbett",
      "url": "https://vicohhotel.com/our-hotels/crestmont-the-jungle-gems-jim-corbett",
      "description": "Crestmont The Jungle Gems is a jungle resort in Jim Corbett, Uttarakhand, offering The Tusker, The Roar and The Hornbill cottages, two banquet halls, conference facilities and spacious lawns for weddings, celebrations and events.",
      "telephone": "+91 93105 40905",
      "email": "reservations@vicohhotel.com",
      "checkinTime": "14:00:00",
      "checkoutTime": "12:00:00",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Bail Parao",
        "addressLocality": "Jim Corbett",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      },
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "containsPlace": [
        {
          "@type": "HotelRoom",
          "name": "The Tusker Cottage",
          "description": "Well-appointed cottage accommodation with cable or satellite LED TV and bottled water."
        },
        {
          "@type": "HotelRoom",
          "name": "The Roar Cottage",
          "description": "Cottage accommodation at Crestmont The Jungle Gems, Jim Corbett."
        },
        {
          "@type": "HotelRoom",
          "name": "The Hornbill Cottage",
          "description": "Cottage accommodation at Crestmont The Jungle Gems, Jim Corbett."
        }
      ],
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Banquet Hall I",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Banquet Hall II",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Two Wedding Lawns",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Conference Hall",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Travel Desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Doctor on Call",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Welcome Drink on Arrival",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Cable or Satellite LED TV",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Bottled Water in Room",
          "value": true
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-the-jungle-gems-jim-corbett#webpage",
      "url": "https://vicohhotel.com/our-hotels/crestmont-the-jungle-gems-jim-corbett",
      "name": "Crestmont The Jungle Gems, Jim Corbett | VICOH Hotel & Resorts",
      "description": "Explore Crestmont The Jungle Gems in Jim Corbett, featuring cottage stays, banquet halls, conference facilities and wedding lawns.",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-the-jungle-gems-jim-corbett#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-the-jungle-gems-jim-corbett#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-the-jungle-gems-jim-corbett#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Crestmont The Jungle Gems, Jim Corbett",
          "item": "https://vicohhotel.com/our-hotels/crestmont-the-jungle-gems-jim-corbett"
        }
      ]
    }
  ]

}


export const crestmontAshapurnajaipurSchema ={

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/logo/logo.webp"
      },
      "email": "book@vicohhotel.com",
      "telephone": "+91 93105 40905"
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur#hotel",
      "name": "Crestmont Ashapurna, Jaipur",
      "description": "Crestmont Ashapurna is a city heritage stay in Bani Park, Jaipur, Rajasthan. The hotel offers 30 rooms, private balconies, air-conditioned accommodation, free Wi-Fi, a multi-cuisine restaurant, conference facilities and event spaces.",
      "url": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur",
      "image": "https://vicohhotel.com/images/logo/logo.webp",
      "telephone": "+91 93105 40905",
      "email": "reservations@vicohhotel.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Bani Park",
        "addressLocality": "Jaipur",
        "addressRegion": "Rajasthan",
        "addressCountry": "IN"
      },
      "numberOfRooms": 30,
      "checkinTime": "14:00:00",
      "checkoutTime": "12:00:00",
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Air-conditioned rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free Wi-Fi",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Multi-cuisine restaurant",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "24-hour front desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Travel desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free parking",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Conference hall and meeting rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Children's play area",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Doctor on call",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Nature trek",
          "value": true
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur#webpage",
      "url": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur",
      "name": "Crestmont Ashapurna, Jaipur | VICOH Hotel & Resorts",
      "description": "Discover Crestmont Ashapurna in Bani Park, Jaipur, offering comfortable accommodation, dining, conference facilities and event spaces.",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur#hotel"
      },
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur#breadcrumb"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Crestmont Ashapurna, Jaipur",
          "item": "https://vicohhotel.com/our-hotels/crestmont-ashapurna-jaipur"
        }
      ]
    }
  ]

}


export const crestmontRoyalsjaipurSchema ={

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/logo/logo.webp"
      },
      "email": "book@vicohhotel.com",
      "telephone": "+91 93105 40905"
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur#hotel",
      "name": "Crestmont Royals, Jaipur",
      "url": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur",
      "description": "Crestmont Royals is a comfortable city heritage stay in Rajapark, Jaipur, Rajasthan, offering 25 rooms, private balconies, air-conditioned accommodation, a restaurant, room service, free parking and conference facilities.",
      "telephone": "+91 93105 40905",
      "email": "reservations@vicohhotel.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rajapark",
        "addressLocality": "Jaipur",
        "addressRegion": "Rajasthan",
        "addressCountry": "IN"
      },
      "numberOfRooms": 25,
      "checkinTime": "14:00:00",
      "checkoutTime": "12:00:00",
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Air-conditioned rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free Wi-Fi",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Restaurant",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Room service",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Travel desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free parking",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Conference halls and meeting rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Children's play area",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Doctor on call",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Nature trek",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Welcome drink on arrival",
          "value": true
        }
      ],
      "containsPlace": [
        {
          "@type": "HotelRoom",
          "name": "Deluxe Room"
        },
        {
          "@type": "HotelRoom",
          "name": "Premium Room"
        },
        {
          "@type": "HotelRoom",
          "name": "Suite Room"
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur#webpage",
      "url": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur",
      "name": "Crestmont Royals, Jaipur | VICOH Hotel & Resorts",
      "description": "Explore Crestmont Royals in Rajapark, Jaipur, featuring 25 rooms, restaurant, room service and conference facilities.",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur#hotel"
      },
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur#breadcrumb"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Crestmont Royals, Jaipur",
          "item": "https://vicohhotel.com/our-hotels/crestmont-royals-jaipur"
        }
      ]
    }
  ]



}
/*  */

export const crestmontAdmireSchema ={
  
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/logo/logo.webp"
      },
      "email": "book@vicohhotel.com",
      "telephone": "+91 93105 40905"
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur#hotel",
      "name": "Crestmont Admire, Udaipur",
      "url": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur",
      "description": "Crestmont Admire is a relaxed lake city stay in Udaipur, Rajasthan, close to Lake Pichola, City Palace and the old town. The hotel offers 28 rooms, rooftop seating, a multi-cuisine restaurant, conference facilities and comfortable accommodation.",
      "telephone": "+91 93105 40905",
      "email": "reservations@vicohhotel.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Udaipur",
        "addressRegion": "Rajasthan",
        "addressCountry": "IN"
      },
      "numberOfRooms": 28,
      "checkinTime": "14:00:00",
      "checkoutTime": "12:00:00",
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Air-conditioned rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free Wi-Fi",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Rooftop seating",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Multi-cuisine restaurant",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Travel desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free parking",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Conference hall and meeting rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Children's play area",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Doctor on call",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Nature trek",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Welcome drink on arrival",
          "value": true
        }
      ],
      "containsPlace": [
        {
          "@type": "HotelRoom",
          "name": "Deluxe Room"
        },
        {
          "@type": "HotelRoom",
          "name": "Super Deluxe Room"
        },
        {
          "@type": "HotelRoom",
          "name": "Interconnected Rooms"
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur#webpage",
      "url": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur",
      "name": "Crestmont Admire, Udaipur | VICOH Hotel & Resorts",
      "description": "Discover Crestmont Admire in Udaipur, featuring 28 rooms, rooftop dining, Mewari cuisine, conference facilities and comfortable accommodation.",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "mainEntity": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur#hotel"
      },
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur#breadcrumb"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Crestmont Admire, Udaipur",
          "item": "https://vicohhotel.com/our-hotels/crestmont-admire-udaipur"
        }
      ]
    }
  ]


}

export const crestmontNirvanaSchema ={

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/logo/logo.webp"
      },
      "email": "book@vicohhotel.com",
      "telephone": "+91 93105 40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi#hotel",
      "name": "Crestmont Nirvana, Delhi",
      "description": "Crestmont Nirvana is a well-connected city stay in Delhi, offering comfortable accommodation with air-conditioned rooms, free Wi-Fi, a restaurant, meeting facilities, airport transfers and parking.",
      "url": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi",
      "telephone": "+91 93105 40905",
      "email": "reservations@vicohhotel.com",
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Delhi",
        "addressCountry": "IN"
      },
      "checkinTime": "14:00",
      "checkoutTime": "12:00",
      "numberOfRooms": 40,
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Air-conditioned rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free Wi-Fi",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Restaurant",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Meeting room",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "24x7 front desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Airport transfers",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free parking",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Travel desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Doctor on call",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Children's play area",
          "value": true
        }
      ],
      "containsPlace": [
        {
          "@type": "HotelRoom",
          "name": "Deluxe Room"
        },
        {
          "@type": "HotelRoom",
          "name": "Super Deluxe Room"
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi#webpage",
      "url": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi",
      "name": "Crestmont Nirvana, Delhi | VICOH Hotel & Resorts",
      "description": "Explore Crestmont Nirvana, Delhi, featuring 40 rooms, dining facilities, meeting spaces and convenient hotel amenities.",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "about": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi#breadcrumb"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Crestmont Nirvana, Delhi",
          "item": "https://vicohhotel.com/our-hotels/crestmont-nirvana-delhi"
        }
      ]
    }
  ]


}


export const crestmontSunshineSchema ={

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/logo/logo.webp"
      },
      "email": "book@vicohhotel.com",
      "telephone": "+91 93105 40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun#hotel",
      "name": "Crestmont Sunshine, Dehradun",
      "description": "Crestmont Sunshine is a friendly foothills stay in Dehradun, Uttarakhand, with easy access to Mussoorie, Rishikesh and nearby green foothills. The property offers comfortable rooms, dining, conference facilities and banquet halls for weddings, events and groups.",
      "url": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun",
      "telephone": "+91 93105 40905",
      "email": "reservations@vicohhotel.com",
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Sahastradhara Road",
        "addressLocality": "Dehradun",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      },
      "checkinTime": "14:00",
      "checkoutTime": "12:00",
      "numberOfRooms": 24,
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Air-conditioned rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free Wi-Fi",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Garden seating",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Restaurant",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Travel desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Parking",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Conference hall",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Banquet halls",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Doctor on call",
          "value": true
        }
      ],
      "containsPlace": [
        {
          "@type": "HotelRoom",
          "name": "Deluxe Room",
          "occupancy": {
            "@type": "QuantitativeValue",
            "value": 21,
            "unitText": "rooms"
          }
        },
        {
          "@type": "HotelRoom",
          "name": "Executive Room",
          "occupancy": {
            "@type": "QuantitativeValue",
            "value": 6,
            "unitText": "rooms"
          }
        },
        {
          "@type": "HotelRoom",
          "name": "Premium Room",
          "occupancy": {
            "@type": "QuantitativeValue",
            "value": 3,
            "unitText": "rooms"
          }
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun#webpage",
      "url": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun",
      "name": "Crestmont Sunshine, Dehradun | VICOH Hotel & Resorts",
      "description": "Discover Crestmont Sunshine in Dehradun, featuring 24 rooms, a multi-cuisine restaurant, conference facilities and banquet halls for celebrations.",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "about": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun#breadcrumb"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Crestmont Sunshine, Dehradun",
          "item": "https://vicohhotel.com/our-hotels/crestmont-sunshine-dehradun"
        }
      ]
    }
  ]


}


export const crestmontAtaraxiaSchema ={

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/logo/logo.webp"
      },
      "email": "book@vicohhotel.com",
      "telephone": "+91 93105 40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-ataraxia-dehradun#hotel",
      "name": "Crestmont Ataraxia Resort, Dehradun",
      "description": "Crestmont Ataraxia Resort is a peaceful resort stay in Bisht Gaon, Dehradun, Uttarakhand, offering garden view, jungle view and pool view rooms, a swimming pool, multi-cuisine restaurant, café area and a lawn for weddings and events.",
      "url": "https://vicohhotel.com/our-hotels/crestmont-ataraxia-dehradun",
      "telephone": "+91 93105 40905",
      "email": "reservations@vicohhotel.com",
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Bisht Gaon",
        "addressLocality": "Dehradun",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      },
      "checkinTime": "14:00",
      "checkoutTime": "11:00",
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Garden View Rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Jungle View Rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Pool View Rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Swimming Pool",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Air-Conditioned Rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Wi-Fi in Reception Area",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free Parking",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Travel Desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Conference Hall",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Wedding and Event Lawn",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Doctor on Call",
          "value": true
        }
      ],
      "containsPlace": [
        {
          "@type": "HotelRoom",
          "name": "Garden View Room"
        },
        {
          "@type": "HotelRoom",
          "name": "Jungle View Room"
        },
        {
          "@type": "HotelRoom",
          "name": "Pool View Room"
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-ataraxia-dehradun#webpage",
      "url": "https://vicohhotel.com/our-hotels/crestmont-ataraxia-dehradun",
      "name": "Crestmont Ataraxia Resort, Dehradun | VICOH Hotel & Resorts",
      "description": "Discover Crestmont Ataraxia Resort in Dehradun, featuring scenic rooms, a swimming pool, dining facilities, a conference hall and a lawn for weddings and events.",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "about": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-ataraxia-dehradun#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-ataraxia-dehradun#breadcrumb"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-ataraxia-dehradun#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Crestmont Ataraxia Resort, Dehradun",
          "item": "https://vicohhotel.com/our-hotels/crestmont-ataraxia-dehradun"
        }
      ]
    }
  ]

}


export const crestmontSnowviewSchema ={

  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vicohhotel.com/#organization",
      "name": "VICOH Hotel & Resorts",
      "url": "https://vicohhotel.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://vicohhotel.com/images/logo/logo.webp"
      },
      "email": "book@vicohhotel.com",
      "telephone": "+91 93105 40905",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road",
        "addressLocality": "Delhi",
        "postalCode": "110045",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://vicohhotel.com/#website",
      "url": "https://vicohhotel.com/",
      "name": "VICOH Hotel & Resorts",
      "publisher": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "Hotel",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-snowview-ranikhet#hotel",
      "name": "Crestmont Snowview, Ranikhet",
      "description": "Crestmont Snowview is a quiet hill retreat in Ranikhet, Uttarakhand, surrounded by pine forests and mountain views. The property offers balcony rooms, mountain views, free Wi-Fi, a restaurant, bonfire dining and nature trek experiences.",
      "url": "https://vicohhotel.com/our-hotels/crestmont-snowview-ranikhet",
      "telephone": "+91 93105 40905",
      "email": "reservations@vicohhotel.com",
      "parentOrganization": {
        "@id": "https://vicohhotel.com/#organization"
      },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Ranikhet",
        "addressRegion": "Uttarakhand",
        "addressCountry": "IN"
      },
      "checkinTime": "14:00",
      "checkoutTime": "12:00",
      "numberOfRooms": 18,
      "amenityFeature": [
        {
          "@type": "LocationFeatureSpecification",
          "name": "Mountain view rooms",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Private balconies",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Room heaters",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free Wi-Fi",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Restaurant",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Bonfire area",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Free parking",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Travel desk",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Conference hall",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Nature trek",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Children's play area",
          "value": true
        },
        {
          "@type": "LocationFeatureSpecification",
          "name": "Doctor on call",
          "value": true
        }
      ],
      "containsPlace": [
        {
          "@type": "HotelRoom",
          "name": "Mountain View Room with Balcony"
        },
        {
          "@type": "HotelRoom",
          "name": "Valley View Room with Balcony"
        },
        {
          "@type": "HotelRoom",
          "name": "Snow View Room with Balcony"
        }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-snowview-ranikhet#webpage",
      "url": "https://vicohhotel.com/our-hotels/crestmont-snowview-ranikhet",
      "name": "Crestmont Snowview, Ranikhet | VICOH Hotel & Resorts",
      "description": "Discover Crestmont Snowview in Ranikhet, featuring 18 rooms with mountain views, private balconies, a restaurant, bonfire dining and comfortable amenities.",
      "isPartOf": {
        "@id": "https://vicohhotel.com/#website"
      },
      "about": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-snowview-ranikhet#hotel"
      },
      "breadcrumb": {
        "@id": "https://vicohhotel.com/our-hotels/crestmont-snowview-ranikhet#breadcrumb"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://vicohhotel.com/our-hotels/crestmont-snowview-ranikhet#breadcrumb",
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
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Crestmont Snowview, Ranikhet",
          "item": "https://vicohhotel.com/our-hotels/crestmont-snowview-ranikhet"
        }
      ]
    }
  ]

}



export const pageSchemas = {
  '/': homePageSchema,
  '/about-us': aboutPageSchema,
  '/our-hotels': hotelsPageSchema,
  '/conferences': conferencesPageSchema,
  '/weddings': weddingsPageSchema,
  '/offers': offerPageSchema,
  '/blog': blogPageSchema,
  '/contact': contactPageSchema,
  '/destinations':destinationSchema,
    '/destinations/manali': manaliDestinationSchema,
  '/destinations/corbett': corbettDestinationSchema,
  '/destinations/jaipur': jaipurDestinationSchema,
  '/destinations/udaipur': udaipurDestinationSchema,
  '/destinations/delhi': delhiDestinationSchema,
  '/destinations/dehradun': dehradunDestinationSchema,
  '/destinations/ranikhet': ranikhetDestinationSchema,
  '/our-hotels/sparklyn-view-manali':sparklynViewSchema,
  '/our-hotels/cielorra-villas-goa':cielorraHeritageVillaSchema,
  '/our-hotels/cielorra-villas-assagao':cielorraVillasAssagaoSchema,
  '/our-hotels/onyxx-nature-resort':onyxxNatureResortSchema,
  '/our-hotels/crestmont-jungle-gems-jim-corbett':jimCorbettSchema,
  '/our-hotels/crestmont-ashapurna-jaipur':crestmontAshapurnajaipurSchema,
  '/our-hotels/crestmont-royals-jaipur':crestmontRoyalsjaipurSchema,
  '/our-hotels/crestmont-admire-udaipur':crestmontAdmireSchema,
  '/our-hotels/crestmont-nirvana-delhi':crestmontNirvanaSchema,
  '/our-hotels/crestmont-sunshine-dehradun':crestmontSunshineSchema,
  '/our-hotels/crestmont-ataraxia-dehradun':crestmontAtaraxiaSchema,
  '/our-hotels/crestmont-snowview-ranikhet':crestmontSnowviewSchema,

};



export function getPageSchema(pathname) {
  if (pathname === '/destinations/corbett') {
    const pageUrl = `${siteConfig.domain}/destinations/corbett`;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${siteConfig.domain}/destinations` },
            { '@type': 'ListItem', position: 3, name: 'Corbett', item: pageUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: destinationsData.corbett.faqs.map(({ q, a }) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        },
      ],
    };
  }

  if (pathname === '/destinations/manali') {
    const pageUrl = `${siteConfig.domain}/destinations/manali`;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.domain}/` },
            { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${siteConfig.domain}/destinations` },
            { '@type': 'ListItem', position: 3, name: 'Manali', item: pageUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: destinationsData.manali.faqs.map(({ q, a }) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        },
      ],
    };
  }
  if (pathname === '/destinations/goa') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${siteUrl}/destinations` },
            { '@type': 'ListItem', position: 3, name: 'Goa', item: `${siteUrl}/destinations/goa` },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: destinationsData.goa.faqs.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        },
      ],
    };
  }
  return pageSchemas[pathname] ?? null;
}

