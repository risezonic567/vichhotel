// import { useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import { conferenceData, ourHotelsData, weddingsData } from '../data/hospitalityData';
// import { blogData } from '../data/blogData';
// import { siteConfig } from '../data/siteConfig';
// import { getPageSchema } from '../data/pageSchemas';
// import { getDestinations } from '../utils/slug';

// const destinations = getDestinations();
// const destinationNames = destinations.map(({ name }) => name);
// const destinationTitleNames = destinations.slice(0, 3).map(({ name }) => name).join(', ');
// const destinationsPageTitle = `Vicoh Hotel Destinations | Hotels in ${destinationTitleNames}${destinationTitleNames ? ' & More' : 'India'}`;
// const destinationsPageDescription = `Explore Vicoh hotels and villas by destination, including ${destinationNames.join(', ')}. Pick a destination and book your stay.`;

// const PAGE_META = {
//   '/': { title: 'Hotels and Resorts in India | Vicoh Hotel & Resorts', description: 'Book your stay with Vicoh Hotel & Resorts in Goa, Jaipur, Manali, Corbett, Udaipur and more. Explore our hotels across India for holidays and celebrations.' },

//   '/about-us': { title: 'About Vicoh Hotel & Resorts | The Story Behind Your Stay', description: 'Get to know Vicoh Hotel & Resorts and our collection of stays across India, from hill escapes in Manali and Ranikhet to hotels in Goa, Jaipur and Udaipur.' },

//   '/our-hotels': { title: 'Our Hotels in India | Explore Vicoh Hotel & Resorts', description: 'View all Vicoh hotels in Manali, Goa, Corbett, Jaipur, Udaipur, Delhi, Dehradun and Ranikhet. Compare destinations, choose your stay and plan your trip.' },

//   '/destinations': { title: destinationsPageTitle, description: destinationsPageDescription },

//   '/weddings': { title: 'Destination Wedding Venues | Vicoh Hotel & Resorts', description: 'Plan your destination wedding with Vicoh Hotel & Resorts. Explore locations across India and share your dates and guest count with our team to get started.' },

//   '/conferences': { title: 'Conference Venues in India | Vicoh Hotel & Resorts', description: 'Plan conferences, meetings and corporate offsites with Vicoh Hotel & Resorts. Share your preferred city, dates and team size to find a venue that fits.' },

//   '/offers': { title: 'Hotel Offers and Holiday Deals | Vicoh Hotel Resorts', description: 'Check the latest hotel offers from Vicoh Hotel & Resorts for family holidays and weekend breaks. See what is available at your destination before you book.' },

//   '/blog': { title: 'Explore with Vicoh | Destination Ideas & Travel Tips', description: 'Read travel guides and trip ideas from Vicoh Hotel & Resorts covering places to visit, the best time to go and how to plan your next holiday across India.' },

//   '/contact': { title: 'Vicoh Hotel Contact Details | Reserve Your Stay', description: 'Contact Vicoh Hotel & Resorts for room bookings, wedding plans and conference enquiries. Send us your questions and our team will help you plan your visit.' },

//   '/dining': { title: 'Dining Experiences | VICOH Hotel & Resorts', description: 'Explore dining experiences at VICOH destinations, from private chefs and poolside barbecues to signature restaurant dining.' },

//   '/terms-conditions': { title: 'Terms of Service | VICOH Hotel & Resorts', description: 'Read the terms and conditions for using the VICOH Hotel & Resorts website and services.' },

//   '/privacy-policy': { title: 'Privacy Policy | VICOH Hotel & Resorts', description: 'Read how VICOH Hotel & Resorts handles personal information when you use our website or contact our team.' },
// };

// export default function Seo() {
//   const { pathname: currentPath } = useLocation();
//   const pathname = currentPath.replace(/\/+$/, '') || '/';
//   const slug = pathname.split('/').filter(Boolean).at(-1);
//   const destination = pathname.startsWith('/destinations/') && destinations.find((item) => item.slug === slug);
//   const hotel = pathname.startsWith('/our-hotels/') && ourHotelsData.find((item) => item.slug === slug);
//   const conference = pathname.startsWith('/conferences/') && conferenceData.find((item) => item.slug === slug);
//   const wedding = pathname.startsWith('/weddings/') && weddingsData.find((item) => item.slug === slug);
//   const blog = pathname.startsWith('/blog/') && blogData.find((item) => item.slug === slug);
//   const dataPage = blog || hotel || conference || wedding;
//   const title = dataPage?.metaTitle || destination?.metaTitle || (destination ? `Hotels in ${destination.name} | Vicoh Hotel & Resorts` : null) || PAGE_META[pathname]?.title || 'Page Not Found | VICOH Hotel & Resorts';
//   const description = dataPage?.metaDescription || destination?.metaDescription || (destination ? `Stay at Vicoh hotels in ${destination.name}. See rooms, facilities and rates, and send an enquiry for your dates.` : null) || PAGE_META[pathname]?.description || 'The requested page could not be found on the VICOH Hotel & Resorts website.';
//   const canonical = blog?.canonical || `${siteConfig.domain}${pathname}`;

//   useEffect(() => {
//     let jsonLd = document.head.querySelector('#hotel-jsonld');
//     const schema = getPageSchema(pathname);

//     if (schema) {
//       if (!jsonLd) {
//         jsonLd = document.createElement('script');
//         jsonLd.id = 'hotel-jsonld';
//         jsonLd.type = 'application/ld+json';
//         document.head.appendChild(jsonLd);
//       }
//       jsonLd.textContent = JSON.stringify(schema);
//     } else {
//       jsonLd?.remove();
//     }
//   }, [pathname]);

//   useEffect(() => {
//   document.title = title;
// }, [title]);

//   return <>
//     <meta name="description" content={description} />
//     <link rel="canonical" href={canonical} />
    
//   </>;
// }



import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { conferenceData, ourHotelsData, weddingsData } from '../data/hospitalityData';
import { blogData } from '../data/blogData';
import { siteConfig } from '../data/siteConfig';
import { getPageSchema } from '../data/pageSchemas';
import { getDestinations } from '../utils/slug';

const destinations = getDestinations();
const destinationNames = destinations.map(({ name }) => name);
const destinationTitleNames = destinations.slice(0, 3).map(({ name }) => name).join(', ');
const destinationsPageTitle = `Vicoh Hotel Destinations | Hotels in ${destinationTitleNames}${destinationTitleNames ? ' & More' : 'India'}`;
const destinationsPageDescription = `Explore Vicoh hotels and villas by destination, including ${destinationNames.join(', ')}. Pick a destination and book your stay.`;

const PAGE_META = {
  '/': { title: 'Hotels and Resorts in India | Vicoh Hotel & Resorts', description: 'Book your stay with Vicoh Hotel & Resorts in Goa, Jaipur, Manali, Corbett, Udaipur and more. Explore our hotels across India for holidays and celebrations.' },

  '/about-us': { title: 'About Vicoh Hotel & Resorts | The Story Behind Your Stay', description: 'Get to know Vicoh Hotel & Resorts and our collection of stays across India, from hill escapes in Manali and Ranikhet to hotels in Goa, Jaipur and Udaipur.' },

  '/our-hotels': { title: 'Our Hotels in India | Explore Vicoh Hotel & Resorts', description: 'View all Vicoh hotels in Manali, Goa, Corbett, Jaipur, Udaipur, Delhi, Dehradun and Ranikhet. Compare destinations, choose your stay and plan your trip.' },

  '/destinations': { title: destinationsPageTitle, description: destinationsPageDescription },

  '/weddings': { title: 'Destination Wedding Venues | Vicoh Hotel & Resorts', description: 'Plan your destination wedding with Vicoh Hotel & Resorts. Explore locations across India and share your dates and guest count with our team to get started.' },

  '/conferences': { title: 'Conference Venues in India | Vicoh Hotel & Resorts', description: 'Plan conferences, meetings and corporate offsites with Vicoh Hotel & Resorts. Share your preferred city, dates and team size to find a venue that fits.' },

  '/offers': { title: 'Hotel Offers and Holiday Deals | Vicoh Hotel Resorts', description: 'Check the latest hotel offers from Vicoh Hotel & Resorts for family holidays and weekend breaks. See what is available at your destination before you book.' },

  '/blog': { title: 'Explore with Vicoh | Destination Ideas & Travel Tips', description: 'Read travel guides and trip ideas from Vicoh Hotel & Resorts covering places to visit, the best time to go and how to plan your next holiday across India.' },

  '/contact': { title: 'Vicoh Hotel Contact Details | Reserve Your Stay', description: 'Contact Vicoh Hotel & Resorts for room bookings, wedding plans and conference enquiries. Send us your questions and our team will help you plan your visit.' },

  '/dining': { title: 'Dining Experiences | VICOH Hotel & Resorts', description: 'Explore dining experiences at VICOH destinations, from private chefs and poolside barbecues to signature restaurant dining.' },

  '/terms-conditions': { title: 'Terms of Service | VICOH Hotel & Resorts', description: 'Read the terms and conditions for using the VICOH Hotel & Resorts website and services.' },

  '/privacy-policy': { title: 'Privacy Policy | VICOH Hotel & Resorts', description: 'Read how VICOH Hotel & Resorts handles personal information when you use our website or contact our team.' },
};

const SITE_NAME = 'Vicoh Hotel & Resorts';

// <head> me meta tag dhundhta hai, na mile to banata hai, mile to update karta hai
function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

// Relative image path ko full URL bana deta hai (OG image ke liye full URL zaruri hai)
function toAbsoluteUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (/^https?:\/\//i.test(url)) return url;
  return `${siteConfig.domain}${url.startsWith('/') ? '' : '/'}${url}`;
}

export default function Seo() {
  const { pathname: currentPath } = useLocation();
  const pathname = currentPath.replace(/\/+$/, '') || '/';
  const slug = pathname.split('/').filter(Boolean).at(-1);
  const destination = pathname.startsWith('/destinations/') && destinations.find((item) => item.slug === slug);
  const hotel = pathname.startsWith('/our-hotels/') && ourHotelsData.find((item) => item.slug === slug);
  const conference = pathname.startsWith('/conferences/') && conferenceData.find((item) => item.slug === slug);
  const wedding = pathname.startsWith('/weddings/') && weddingsData.find((item) => item.slug === slug);
  const blog = pathname.startsWith('/blog/') && blogData.find((item) => item.slug === slug);
  const dataPage = blog || hotel || conference || wedding;
  const title = dataPage?.metaTitle || destination?.metaTitle || (destination ? `Hotels in ${destination.name} | Vicoh Hotel & Resorts` : null) || PAGE_META[pathname]?.title || 'Page Not Found | VICOH Hotel & Resorts';
  const description = dataPage?.metaDescription || destination?.metaDescription || (destination ? `Stay at Vicoh hotels in ${destination.name}. See rooms, facilities and rates, and send an enquiry for your dates.` : null) || PAGE_META[pathname]?.description || 'The requested page could not be found on the VICOH Hotel & Resorts website.';
  const canonical = blog?.canonical || `${siteConfig.domain}${pathname}`;

  // NOTE: image ka field naam apne data ke hisaab se badal lena (image / heroImage / thumbnail etc.)
  const rawImage =
    dataPage?.image ||
    dataPage?.heroImage ||
    destination?.image ||
    destination?.heroImage ||
    siteConfig.ogImage ||
    '/og-default.jpg';
  const ogImage = toAbsoluteUrl(rawImage);
  const ogType = blog ? 'article' : 'website';

  useEffect(() => {
    let jsonLd = document.head.querySelector('#hotel-jsonld');
    const schema = getPageSchema(pathname);

    if (schema) {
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

    setMeta('name', 'description', description);
    setCanonical(canonical);

    // Open Graph
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:image', ogImage);
    setMeta('property', 'og:site_name', SITE_NAME);

    // Twitter
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', ogImage);
  }, [title, description, canonical, ogType, ogImage]);

  return null;
}