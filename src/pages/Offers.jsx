import React from "react";
import { Link } from "react-router-dom";
import { Check, BedDouble, UtensilsCrossed, Gift, ArrowRight } from "lucide-react";
import FAQSection from "../components/FAQSection";
import Reveal from "../components/Reveal";
import SectionDivider from "../components/SectionDivider";
import SectionTitle from "../components/SectionTitle";

const offersData = [
  {
    id: 1,
    eyebrow: "Stay Longer, Experience More",
    title: "Featured Offer",
    description: "Staying an extra night or two changes a trip. You stop rushing, the mornings get slower, and you finally get to see the place properly. This offer adds a few extras for longer stays, so the days feel easier.",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1600&auto=format&fit=crop",
    inclusions: ["Daily breakfast", "Complimentary room upgrade", "Late check-out"],
  },
  {
    id: 2,
    eyebrow: "A Weekend Worth Remembering",
    title: "Weekend Escape",
    description: "Two slow days away from the routine. A good room, breakfast for two and a small welcome gift to start things off. It suits an anniversary, a short break as a couple, or a trip with a close friend. If you're looking at weekend getaway packages, this is the one to start with.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop",
    inclusions: ["Luxury accommodation", "Breakfast for two", "Welcome amenity"],
  },
  {
    id: 3,
    eyebrow: "Dine, Stay & Indulge",
    title: "Dining Escape",
    description: "For people who plan a trip around the food. Stay in a comfortable room, start the day with breakfast, and use your dining credit for a meal at the property. Dining options change from one hotel to another, so ask us what's available at your destination.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop",
    inclusions: ["Breakfast included", "Dining credit", "Premium room benefits"],
  },
];

const differenceCards = [
  { icon: BedDouble, title: "Beautiful Stays", text: "Comfortable rooms in places you'll want to wake up in, from hills and forests to lakes and beaches." },
  { icon: UtensilsCrossed, title: "Exceptional Dining", text: "Breakfast, lunch and dinner are worth sitting down for, with dining options that vary by property." },
  { icon: Gift, title: "Exclusive Benefits", text: "Little extras like breakfast, a room upgrade or a late check-out, added to selected offers." },
];

const offerFaqData = [
  {
    question: "How do I book one of these offers?",
    answer: <>Tap Enquire Now on the offer you like, or call <a href="tel:+919310540905" className="font-medium text-[#1C1C1C] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]">+91 93105 40905</a>. Share your destination, dates and number of guests, and we'll confirm what's available and the rate.</>,
  },
  {
    question: "Are the offers available at every property?",
    answer: "Not always. Offers vary by property, season and dates, so tell us where you want to stay and we'll check what applies.",
  },
  {
    question: "How can I get the best room rate for my dates?",
    answer: "Booking early and keeping your dates flexible usually helps, and weekdays can be easier on the budget than peak weekends. If you want an affordable hotel booking, share your budget with us and we'll suggest what fits.",
  },
  {
    question: "Can I add an offer to a longer stay?",
    answer: "Often, yes. You can ask us about adding a weekend package to extra nights, and we'll check whether it can be arranged for your dates.",
  },
  {
    question: "Do the offers include meals?",
    answer: "Some do. Daily breakfast comes with the longer-stay offer, and the dining offer includes breakfast and a dining credit. Check the inclusions on each offer, or ask us before you book.",
  },
];

const enquireButtonClass = "inline-flex items-center gap-3 border border-[#D4AF37] px-7 py-3 text-xs uppercase tracking-widest text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-white";

const Offers = () => (
  <div className="bg-[#FAF9F6] text-[#1C1C1C]">
    <section className="relative flex min-h-[65vh] items-center justify-center overflow-hidden">
      <img src="https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=75&w=1400&auto=format&fit=crop" alt="Vicoh Hotels" className="absolute inset-0 h-full w-full object-cover" decoding="async" loading="eager" fetchPriority="high" width={1200} height={800} />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 max-w-4xl px-6 text-center text-white">
        <h1 className="mb-6 font-serif text-5xl font-light md:text-7xl">Hotel Offers &amp; Deals</h1>
        <p className="mx-auto max-w-2xl text-sm leading-7 text-white/80 md:text-base">Weekend escapes, longer stays and dinners worth travelling for. See what Vicoh Hotel &amp; Resorts has on offer at our destinations across India.</p>
      </div>
    </section>

    <SectionDivider variant="arch" />
    <Reveal as="section" variant="arch" className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">Offers Built Around How You Travel</p>
        <h2 className="mb-5 mt-4 font-serif text-3xl md:text-5xl">Curated for You</h2>
        <div className="space-y-5 text-sm leading-7 text-[#666]">
          <p>Some trips are two nights away from the city. Some are a week of doing very little. Others are really about one good dinner. Our hotel offers are put together for each of these, so you can pick the kind of stay you actually want.</p>
          <p>Offers vary by property and travel dates, so the quickest way to find the right room rate for your dates is to ask our team. Tell us where you'd like to go, and we'll let you know what applies and what's included before you book.</p>
        </div>
      </div>
    </Reveal>

    <SectionDivider variant="arch" />
    <Reveal as="section" variant="arch" className="px-6 pb-24 md:px-12">
      <div className="relative mx-auto max-w-7xl overflow-hidden bg-[#1C1C1C] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {offersData[0].image && <div className="h-[380px] lg:h-[520px]"><img src={offersData[0].image} alt={offersData[0].title} className="h-full w-full object-cover" decoding="async" loading="lazy" width={1200} height={800} /></div>}
          <div className="flex flex-col justify-center p-8 md:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">{offersData[0].eyebrow}</p>
            <h2 className="mb-5 mt-4 font-serif text-3xl md:text-4xl">{offersData[0].title}</h2>
            <p className="mb-8 text-sm leading-7 text-white/65">{offersData[0].description}</p>
            <ul className="mb-6 space-y-4">{offersData[0].inclusions.map((item) => <li key={item} className="flex items-center gap-3 text-sm"><Check size={16} aria-hidden="true" className="shrink-0 text-[#D4AF37]" />{item}</li>)}</ul>
            <p className="mb-8 text-sm leading-7 text-white/65">Planning a longer holiday? Send us your dates and we'll check availability and what can be added.</p>
            <Link to="/contact" className={`${enquireButtonClass} self-start`}>Enquire Now<ArrowRight size={14} /></Link>
          </div>
        </div>
      </div>
    </Reveal>

    <SectionDivider variant="arch" />
    <Reveal as="section" variant="arch" className="px-6 pb-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionTitle subtitle="Something Special Awaits" title="Explore Our Offers" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {offersData.slice(1).map((offer, index) => <Reveal key={offer.id} variant="arch" delay={index * 0.12}>
            <article className="group h-full overflow-hidden border border-[#E5DCC3] bg-white">
              {offer.image && <div className="h-64 overflow-hidden"><img src={offer.image} alt={offer.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" decoding="async" loading="lazy" width={1200} height={800} /></div>}
              <div className="p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">{offer.eyebrow}</p>
                <h3 className="mb-4 mt-3 font-serif text-2xl">{offer.title}</h3>
                <p className="mb-6 text-xs leading-6 text-[#666]">{offer.description}</p>
                <ul className="mb-7 space-y-3">{offer.inclusions.map((item) => <li key={item} className="flex items-center gap-3 text-xs text-[#555]"><Check size={15} aria-hidden="true" className="shrink-0 text-[#D4AF37]" />{item}</li>)}</ul>
                <Link to="/contact" className="inline-flex items-center gap-2 border-b border-[#1C1C1C] pb-1 text-xs font-semibold uppercase tracking-widest transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]">Enquire Now<ArrowRight size={13} /></Link>
              </div>
            </article>
          </Reveal>)}
        </div>
      </div>
    </Reveal>

    <SectionDivider variant="arch" />
    <Reveal as="section" variant="arch" className="bg-[#E5DCC3]/30 px-6 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionTitle subtitle="The Vicoh Difference" title="With Every Stay" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {differenceCards.map(({ icon: Icon, title, text }, index) => <Reveal key={title} variant="arch" delay={index * 0.1}><article className="h-full bg-white p-8 text-center transition-shadow hover:shadow-md"><Icon size={28} strokeWidth={1.3} aria-hidden="true" className="mx-auto mb-5 text-[#D4AF37]" /><h3 className="mb-3 font-serif text-xl">{title}</h3><p className="text-xs leading-6 text-[#666]">{text}</p></article></Reveal>)}
        </div>
      </div>
    </Reveal>

    <SectionDivider variant="arch" />
    <Reveal as="section" variant="arch" className="px-6 py-24 text-center md:px-12">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-serif text-3xl md:text-5xl">Your Next Escape Starts Here</h2>
        <p className="mb-8 mt-5 text-sm leading-7 text-[#666]">Browse our hotels, pick a destination and tell us your dates. We'll let you know which offers apply and help you book your stay.</p>
        <Link to="/our-hotels" className="inline-flex items-center gap-3 bg-[#1C1C1C] px-8 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#D4AF37]">Explore Our Hotels<ArrowRight size={14} /></Link>
      </div>
    </Reveal>

    <SectionDivider variant="arch" />
    <FAQSection eyebrow="Need Help?" title="Offer FAQs" data={offerFaqData} />
  </div>
);

export default Offers;
