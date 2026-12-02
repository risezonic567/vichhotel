import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { conferenceData, ourHotelsData, weddingsData } from '../data/hospitalityData';
import { blogData } from '../data/blogData';
import { siteConfig } from '../data/siteConfig';

// Har page ka title aur description yahan apne content se fill karein.
const PAGE_META = {
  '/': { title: 'Hotels in India and Resort Stays | VICOH Hotel & Resorts', description: 'Book your stay with Vicoh Hotel & Resorts in Goa, Jaipur, Manali, Corbett, Udaipur and more. Explore our hotels across India for holidays and celebrations.' },

  '/about-us': { title: 'About Vicoh Hotel & Resorts | The Story Behind Your Stay', description: 'Get to know Vicoh Hotel & Resorts and our collection of stays across India, from hill escapes in Manali and Ranikhet to hotels in Goa, Jaipur and Udaipur.' },

  '/our-hotels': { title: 'Our Hotels in India | Explore Vicoh Hotel & Resorts', description: 'View all Vicoh hotels in Manali, Goa, Corbett, Jaipur, Udaipur, Delhi, Dehradun and Ranikhet. Compare destinations, choose your stay and plan your trip.' },

  '/weddings': { title: 'Destination Wedding Venues | Vicoh Hotel & Resorts', description: 'Plan your destination wedding with Vicoh Hotel & Resorts. Explore locations across India and share your dates and guest count with our team to get started.' },

  '/conferences': { title: 'Conference Venues in India | Vicoh Hotel & Resorts', description: 'Plan conferences, meetings and corporate offsites with Vicoh Hotel & Resorts. Share your preferred city, dates and team size to find a venue that fits.' },

  '/offers': { title: 'Hotel Offers and Holiday Deals | Vicoh Hotel Resorts', description: 'Check the latest hotel offers from Vicoh Hotel & Resorts for family holidays and weekend breaks. See what is available at your destination before you book.' },

  '/blog': { title: 'Explore with Vicoh | Destination Ideas & Travel Tips', description: 'Read travel guides and trip ideas from Vicoh Hotel & Resorts covering places to visit, the best time to go and how to plan your next holiday across India.' },

  '/contact': { title: 'Vicoh Hotel Contact Details | Reserve Your Stay', description: 'Contact Vicoh Hotel & Resorts for room bookings, wedding plans and conference enquiries. Send us your questions and our team will help you plan your visit.' },

  '/dining': { title: 'Dining Experiences | VICOH Hotel & Resorts', description: 'Explore dining experiences at VICOH destinations, from private chefs and poolside barbecues to signature restaurant dining.' },

  '/terms-conditions': { title: 'Terms of Service | VICOH Hotel & Resorts', description: 'Read the terms and conditions for using the VICOH Hotel & Resorts website and services.' },

  '/privacy-policy': { title: 'Privacy Policy | VICOH Hotel & Resorts', description: 'Read how VICOH Hotel & Resorts handles personal information when you use our website or contact our team.' },
};

/**
 * Shared metadata for every route. Fill in the title and description values
 * here as page content is finalized; canonical URLs are generated per route.
 */
export default function Seo() {
  const { pathname: currentPath } = useLocation();
  const pathname = currentPath.replace(/\/+$/, '') || '/';
  const slug = pathname.split('/').filter(Boolean).at(-1);
  const hotel = pathname.startsWith('/our-hotels/') && ourHotelsData.find((item) => item.slug === slug);
  const conference = pathname.startsWith('/conferences/') && conferenceData.find((item) => item.slug === slug);
  const wedding = pathname.startsWith('/weddings/') && weddingsData.find((item) => item.slug === slug);
  const blog = pathname.startsWith('/blog/') && blogData.find((item) => item.slug === slug);
  const dataPage = blog || hotel || conference || wedding;
  const title = dataPage?.metaTitle || PAGE_META[pathname]?.title || 'Page Not Found | VICOH Hotel & Resorts';
  const description = dataPage?.metaDescription || PAGE_META[pathname]?.description || 'The requested page could not be found on the VICOH Hotel & Resorts website.';
  const canonical = blog?.canonical || `${siteConfig.domain}${pathname}`;

  useEffect(() => {
    let jsonLd = document.head.querySelector('#hotel-jsonld');
    if (pathname === '/') {
      const featured = ourHotelsData.find((item) => item.slug === 'sparklyn-view-manali');
      // TODO: client verify all property identity and contact fields before publishing this schema.
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'Hotel',
        name: featured.name,
        description: featured.shortDescription,
        address: { '@type': 'PostalAddress', addressLocality: featured.location },
        telephone: featured.phone,
        email: featured.email,
        image: featured.heroImage,
        url: siteConfig.domain,
      };
      if (!jsonLd) {
        jsonLd = document.createElement('script');
        jsonLd.id = 'hotel-jsonld';
        jsonLd.type = 'application/ld+json';
        document.head.appendChild(jsonLd);
      }
      jsonLd.textContent = JSON.stringify(schema);
    } else {
      jsonLd?.remove();
    }
  }, [pathname]);

  useEffect(() => {
  document.title = title;
}, [title]);

  // React 19 hoists these metadata elements into <head> automatically.
  return <>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
  </>;
}
