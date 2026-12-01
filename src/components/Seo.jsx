import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { conferenceData, ourHotelsData, weddingsData } from '../data/hospitalityData';
import { blogData } from '../data/blogData';
import { siteConfig } from '../data/siteConfig';

// Har page ka title aur description yahan apne content se fill karein.
const PAGE_META = {
  '/': { title: 'Hotels in India and Resort Stays | VICOH Hotel & Resorts', description: 'Explore VICOH hotels and private villas in Jim Corbett, Manali, Goa, Jaipur, Rishikesh, Bhimtal and Dehradun. Find a stay for your next holiday.' },
  '/about-us': { title: 'About VICOH Hotel & Resorts | Our Hospitality Story', description: 'Learn about VICOH Hotel & Resorts and our collection of hotels, villas and hospitality experiences across India.' },
  '/our-hotels': { title: 'Hotels and Villas Across India | VICOH Hotel & Resorts', description: 'Explore VICOH stays in Manali, Goa, Corbett, Jaipur, Udaipur, Delhi, Dehradun and Ranikhet. Find a hotel or villa for your trip.' },
  '/weddings': { title: 'Destination Wedding Venues in India | VICOH Hotel & Resorts', description: 'Explore destination wedding settings across India with VICOH Hotel & Resorts, from mountain and riverside venues to lakeside and beach celebrations.' },
  '/conferences': { title: 'Conference and Corporate Event Venues | VICOH Hotel & Resorts', description: 'Find conference, meeting and corporate event venues with VICOH Hotel & Resorts. Explore destinations and spaces for your next gathering.' },
  '/offers': { title: 'Hotel Offers and Stay Deals | VICOH Hotel & Resorts', description: 'Explore hotel offers and stay deals from VICOH Hotel & Resorts for your next holiday, weekend break or celebration.' },
  '/blog': { title: 'Travel Guides and Ideas | VICOH Hotel & Resorts', description: 'Read travel guides, destination ideas and thoughtful tips for planning your next stay, celebration or gathering with VICOH.' },
  '/contact': { title: 'Contact and Reservations | VICOH Hotel & Resorts', description: 'Contact VICOH Hotel & Resorts about hotel reservations, weddings and corporate events. Our team can help plan your visit.' },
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

  // React 19 hoists these metadata elements into <head> automatically.
  return <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
  </>;
}
