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

// Add each route's JSON-LD object here when its page-specific schema is ready.
// Example: '/about-us': { '@context': 'https://schema.org', '@type': 'AboutPage', ... }
// Detail pages can use their full pathname, e.g. '/our-hotels/sparklyn-view-manali'.

export const pageSchemas = {
  '/': homePageSchema,
};

export function getPageSchema(pathname) {
  return pageSchemas[pathname] ?? null;
}
