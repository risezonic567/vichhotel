import React from 'react';
import { BedDouble, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SectionDivider from '../components/SectionDivider';
import FeaturedHotel from '../components/Featured';
import { ourHotelsData } from '../data/hospitalityData';
import { getCloudinaryImageUrl } from '../utils/cloudinaryImage';
import { getDestinations } from '../utils/slug';

const missionAndVision = [
  {
    title: 'Our Mission: Easy Holidays, Every Time',
    text: "Planning a trip shouldn't feel like a second job. We want booking with us to be quick and clear, and the stay itself to be comfortable enough that you stop checking the clock. Honest details, prompt replies and a team that takes the little requests seriously: that's how we try to make every Vicoh hotel & resort stay feel effortless, whether it's in the mountains or by the sea.",
  },
  {
    title: 'Our Vision: A Name Guests Come Back To',
    text: "We'd like Vicoh Hotel & Resorts to become the first name people think of when they plan a break in India. Not because of big promises, but because guests who stayed once had a good experience and tell their friends. That means keeping our standards steady across every property, listening when something isn't right, and fixing it fast.",
  },
];

const reasons = [
  {
    icon: BedDouble,
    title: 'Seven Destinations, One Standard',
    text: "Hills, lakes, forests, forts and beaches, all under one name. Stay with us once and you'll know what to expect everywhere else.",
  },
  {
    icon: UtensilsCrossed,
    title: 'Private Pool Villas in Goa',
    text: 'Our Goa villas have their own pools and full kitchens. The Saligao villa sleeps up to 10, which suits a big family or a group of friends. Private chef and barbecue can be arranged on request.',
  },
  {
    icon: Phone,
    title: 'A Real Person on the Phone',
    text: <>Not sure about dates or room types? Call or WhatsApp <a href="tel:+919310540905" className="underline underline-offset-4 hover:text-[#D4AF37]">+91 93105 40905</a> and our team will sort it out with you.</>,
  },
];

const destinationCards = [
  { name: 'Jim Corbett', text: "Safari jeeps leave before sunrise, when the sal forest is still damp and the tigers are most active. Our stay near the park makes that early start easy.", imageName: 'Corbett' },
  { name: 'Manali', text: 'Solang Valley for the snow, Old Manali for slow cafe afternoons, and the Beas running alongside all of it. Our Manali hotel looks straight at the peaks.' },
  { name: 'Goa', text: 'Skip the crowded shacks. Our private pool villas sit in Saligao, Assagao and Anjuna, where lanes are green, houses are old and the beach is a short drive off.' },
  { name: 'Jaipur', text: 'Amer Fort in the morning light, Hawa Mahal on the way, and Johari Bazaar for jewellery and block prints. We keep a clean, cool room waiting for you after the crowds.' },
  { name: 'Udaipur', text: 'Lake Pichola, the City Palace and a boat ride to Jag Mandir at sunset. Rajasthan feels softer here, and so does the pace of a trip.' },
  { name: 'Delhi', text: "Humayun's Tomb, Chandni Chowk's parathas and Lodhi Garden walks sit easily alongside meetings and flights. Our Delhi stay gives you a proper base for all of it." },
  { name: 'Dehradun', text: "Sahastradhara's cool springs, Robber's Cave and the winding road up to Mussoorie are all within reach. A handy base if the hills are your next stop." },
  { name: 'Ranikhet', text: 'Pine and oak forests, the Jhula Devi temple and a Himalayan skyline that includes Nanda Devi on clear mornings. Kumaon at its most unhurried.' },
];

const values = [
  { title: 'Comfort', text: 'A clean room, a good bed and a quiet night. If you sleep well, the rest of the trip usually goes well too.' },
  { title: 'Honesty', text: "What you see in our photos and descriptions is what you'll find on arrival." },
  { title: 'Care', text: "We treat guests the way we'd want to be treated on our own holidays." },
  { title: 'Simplicity', text: 'Straightforward booking, clear pricing and no surprise charges at checkout.' },
];

const stayPhotos = [
  {
    src: 'https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580914/room6.jpg',
    alt: 'Guest room at Sparklyn View in Manali',
    title: 'Mountain-view room, Manali',
    text: 'Wooden ceilings, a comfortable bed and a balcony facing the peaks.',
  },
  {
    src: 'https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546572/4.jpg',
    alt: 'Private pool at a Cielorra villa in Goa',
    title: 'Living room of a Goa villa',
    text: 'High ceilings and plenty of room for the whole group to settle in.',
  },
  {
    src: 'https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580901/buildingview1.jpg',
    alt: 'Mountain view around Sparklyn View in Manali',
    title: 'Manali at night',
    text: 'The hotel glowing against the dark hills.',
  },
];

const featuredCopy = {
  eyebrow: 'FEATURED HOTEL',
  title: 'Sparklyn View: A Mountain Retreat in Manali',
  badge: 'Mountain Retreat | 4.8 rating (324+ reviews)',
  description: 'Sparklyn View is a calm hotel in Manali, with centrally heated rooms, private balconies and wide views of the surrounding peaks. After a day out, you can unwind by the pool, have dinner at the restaurant and finish the evening on your balcony.',
  highlights: '17 Rooms | Complimentary Wi-Fi | Fine Dining | Swimming Pool',
  price: 'Starting from ₹8,500 per night',
  buttonText: 'Explore Hotel',
};

function SectionHeading({ eyebrow, title, subline }) {
  return (
    <div className="mb-12 text-center">
      <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">{eyebrow}</span>
      <h2 className="font-serif text-3xl font-normal tracking-wide text-[#1C1C1C] md:text-5xl">{title}</h2>
      {subline && <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-[#666] md:text-base">{subline}</p>}
      <div className="mx-auto mt-4 h-px w-16 bg-[#D4AF37]" />
    </div>
  );
}

export default function About() {
  const featuredHotel = ourHotelsData.find((hotel) => hotel.slug === 'sparklyn-view-manali');
  const destinations = getDestinations();

  return (
    <main className="bg-[#FAF9F6] text-[#1C1C1C]">
      <section
        className="relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-fixed bg-cover bg-center px-6 text-center md:h-[550px]"
        style={{ backgroundImage: "url('/images/Banner/Vicoh About Us banner.webp')" }}
      >
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative z-10 mx-auto max-w-4xl text-white">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">ABOUT VICOH</p>
          <h1 className="mb-6 font-serif text-5xl font-light md:text-7xl">About Vicoh Hotel &amp; Resorts</h1>
          <p className="mx-auto max-w-2xl text-[20px] leading-7 text-white">Misty Himalayan foothills to private pool villas in North Goa: seven destinations, one hotel brand you can rely on.</p>
        </div>
      </section>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 py-12 md:px-12 md:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading eyebrow="OUR ESSENCE" title="Holidays Without the Hassle" />
          <p className="text-base leading-relaxed text-[#555] md:text-lg">Anyone can book a room. Making the whole trip feel smooth, from the first message to checkout, is the harder part, and it's the part we care about most at Vicoh Hotel &amp; Resorts.</p>
        </div>
      </Reveal>

      <Reveal as="section" variant="arch" className="bg-white px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="OUR STORY" title="Where VICOH Began" />
          <div className="space-y-5 text-base leading-8 text-[#555]">
            <p>Ask people about their worst hotel stay and it's rarely about anything big. It's the check-in that took an hour, the room that smelled damp, the phone that rang out at midnight. Small things, but they're the ones guests remember for years.</p>
            <p>VICOH was built around fixing those small things first. We believe a good stay starts with the basics done properly: a clean room, photos you can trust, a fair price, and a person who actually picks up when you call.</p>
            <p>Today, as part of Vibe Collective Hospitality, we're a luxury hotels brand in India with stays in Jim Corbett, Manali, Goa, Jaipur, Rishikesh, Bhimtal and Dehradun. The places couldn't be more different. A morning safari near Jim Corbett National Park has nothing in common with an afternoon beside a private pool in Goa, and that's exactly why we like having both. What doesn't change is the standard you get at the front desk, whichever door you walk through.</p>
          </div>
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="WHAT DRIVES US" title="Our Mission & Vision" subline="Why we do this, and where we want to take it." />
          <div className="grid gap-8 md:grid-cols-2">
            {missionAndVision.map((item, index) => (
              <Reveal key={item.title} variant="arch" delay={index * 0.12} className="h-full">
                <article className="h-full border border-[#D4AF37]/30 bg-[#FAF9F6] p-8 md:p-10">
                  <h3 className="mb-4 font-serif text-2xl text-[#1C1C1C] md:text-3xl">{item.title}</h3>
                  <p className="leading-relaxed text-[#555]">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="border-y border-[#D4AF37]/20 bg-[#FAF9F6] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="THE VICOH EXPERIENCE" title="Why Guests Pick VICOH" subline="Comparing hotel stays in Manali, Goa, Jaipur and beyond? Here's what you can expect from us, wherever you book." />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} variant="arch" delay={index * 0.12} className="h-full">
                <article className="h-full border border-[#D4AF37]/20 bg-[#FAF9F6] p-8 text-center transition-all duration-300 hover:border-[#D4AF37]">
                  <div className="mb-6 flex justify-center"><Icon className="h-8 w-8 text-[#D4AF37]" /></div>
                  <h3 className="mb-4 font-serif text-xl text-black">{title}</h3>
                  <p className="text-sm leading-relaxed text-black/70">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="OUR DESTINATIONS" title="Eight Places, Eight Moods" subline="Pick the kind of break you want, and there's a VICOH stay to match." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinationCards.map((card, index) => {
              const matched = destinations.find((destination) =>
                destination.name.toLocaleLowerCase() === card.name.toLocaleLowerCase()
              );
              const imageDestination = matched || destinations.find((destination) => destination.name.toLocaleLowerCase() === card.imageName?.toLocaleLowerCase());
              const imageHotel = imageDestination?.hotels.find((hotel) => hotel.heroImage);
              const CardContent = (
                <>
                  {imageHotel?.heroImage && (
                    <div className="mb-5 h-44 overflow-hidden">
                      <img src={getCloudinaryImageUrl(imageHotel.heroImage, 900)} alt={card.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" decoding="async" />
                    </div>
                  )}
                  <div className="mb-3 flex items-center justify-between">
                    <MapPin aria-hidden="true" className="h-5 w-5 text-[#D4AF37]" />
                  </div>
                  <h3 className="mb-3 font-serif text-2xl text-[#1C1C1C]">{card.name}</h3>
                  <p className="text-sm leading-relaxed text-[#555]">{card.text}</p>
                </>
              );
              const className = 'group flex h-full flex-col border border-[#D4AF37]/30 bg-[#FAF9F6] p-6 transition-colors hover:border-[#D4AF37]';

              return (
                <Reveal key={card.name} variant="arch" delay={index * 0.06} className="h-full">
                  {matched ? (
                    <Link to={`/destinations/${matched.slug}`} className={className}>{CardContent}</Link>
                  ) : (
                    <article className={className}>{CardContent}</article>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="border-y border-[#D4AF37]/20 bg-[#FAF9F6] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="OUR VALUES" title="How We Look After You" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} variant="arch" delay={index * 0.08} className="h-full">
                <article className="h-full border border-[#D4AF37]/30 p-7">
                  <h3 className="mb-3 font-serif text-2xl text-[#1C1C1C]">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-[#555]">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="OUR STAYS" title="Glimpses of a VICOH Stay" />
          <div className="grid gap-6 md:grid-cols-3">
            {stayPhotos.map((photo, index) => (
              <Reveal key={photo.src} variant="arch" delay={index * 0.1} className="group overflow-hidden border border-[#D4AF37]/30">
                <img src={photo.src} alt={photo.alt} className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-80" decoding="async" loading="lazy" width={1200} height={800} />
                <div className="border-t border-[#D4AF37]/30 px-5 py-4">
                  <h3 className="font-serif text-xl font-bold text-[#1C1C1C]">{photo.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555]">{photo.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="border-y border-[#D4AF37]/20 bg-[#FAF9F6] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="OUR PROMISE" title="What You Can Count On" />
          <p className="text-center text-base leading-relaxed text-[#555] md:text-lg">Ask us anything before you book, whether it's about rooms, meals or how to reach us, and you'll get a straight answer. If something isn't right during your stay, tell the team and it will be dealt with, not brushed aside. We'd much rather hear about a problem on day one than learn about it from a review.</p>
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <FeaturedHotel hotel={featuredHotel} copy={featuredCopy} />
      <SectionDivider variant="doors" />
    </main>
  );
}
