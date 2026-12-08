import React from "react";
import { conferenceData } from "../data/hospitalityData";
import { ArrowRight, Check, MapPin, Maximize, Users } from "lucide-react";
import { Link } from "react-router-dom";
import FAQSection from "../components/FAQSection";
import { ConferencesFaqData } from "../data/faqData";
import { siteConfig } from "../data/siteConfig";
import { getDestinations, toSlug } from "../utils/slug";
import Reveal from "../components/Reveal";
import SectionDivider from "../components/SectionDivider";
import SectionTitle from "../components/SectionTitle";

const destinations = [
  { city: "Jim Corbett", title: "Conference Hall in Jim Corbett", description: "The forest keeps this place quiet, so it suits a team that needs to focus. Many groups start the day with a meeting and end it with a safari in the national park." },
  { city: "Manali", title: "Corporate Offsite in Manali", description: "The cool mountain air keeps people alert and relaxed at the same time. It works well for leadership retreats, planning sessions and sales meetings, with Solang Valley and the Beas River close by for breaks." },
  { city: "Goa", title: "Meeting Venue in Goa", description: "Not every Goa trip has to be a party. For smaller groups, our private pool villas in Saligao, Assagao and Anjuna make a good base for a team retreat. The Saligao villa sleeps up to 10, and a private chef and barbecue can be arranged on request. Ask us what's possible for work sessions." },
  { city: "Jaipur", title: "Corporate Events in Jaipur", description: "Most Indian cities have a direct flight or train to Jaipur, and there's plenty to see once the work is done. It fits a client dinner, a conference day, or a heritage walk added to the trip." },
  { city: "Udaipur", title: "Corporate Retreat in Udaipur", description: "Lakes and palaces give a meeting a very different backdrop. Udaipur suits client events, leadership retreats and celebration dinners, and there's enough to see in the free hours without planning much." },
  { city: "Delhi", title: "Conference Venue in Delhi", description: "Delhi is the easiest city for most teams to reach, whether they come by flight, train or metro. It works well for client meetings, one-day conferences and events where guests travel in from several cities." },
  { city: "Dehradun", title: "Conference Venue in Dehradun", description: "Road and air links are good, so it's easy for a group travelling from different cities. Mussoorie and Rishikesh are nearby if you want to add a day out." },
  { city: "Ranikhet", title: "Offsite in Ranikhet", description: "Ranikhet is a quiet hill town in the Kumaon hills, with pine and oak forests all around. It's a good pick for a small offsite where the group wants to switch off and think, away from the crowds of the bigger hill stations." },
];

const facilities = [
  ["Meeting space and seating", "layouts to suit your group"],
  ["Projector, screen and sound", "tell us what you need"],
  ["Wi-Fi", "confirmed for each property"],
  ["Meals and tea breaks", "planned around your agenda"],
  ["Rooms for your guests", "stay and meet at the same place"],
  ["Help on the ground", "our team supports you before and during the event"],
];

const eventTypes = [
  ["Corporate meetings", "board meetings, review sessions, client visits"],
  ["Conferences", "annual meets, dealer meets, seminars"],
  ["Offsites and retreats", "leadership planning, strategy days"],
  ["Team events", "training workshops, incentive trips, celebrations"],
  ["Product launches", "small launches and press interactions"],
];

const planningSteps = [
  ["Tell us the basics.", "Date, number of guests, city and the kind of event."],
  ["We suggest a venue.", "From our meeting venues for corporate events, we pick the destination that fits and explain what's possible there."],
  ["Confirm the details.", "Seating, food, rooms and anything extra."],
  ["Enjoy the event.", "We handle the stay and the setup on the ground while you run your agenda."],
];

const enquiryDetails = [
  "The dates you're considering, and whether they can move",
  "Headcount, and how many people need rooms",
  "Whether it's a half-day meeting or a three-day conference",
  "Anything you need in the room, like a projector, mic or stage",
  "Food preferences and a rough budget",
];

const inlineLinkClass = "font-medium text-[#1C1C1C] underline decoration-[#D4AF37] decoration-2 underline-offset-4 hover:text-[#D4AF37]";

function EnquireLink({ children = "Enquire About Your Event", className = "" }) {
  return (
    <Link to="/contact" className={`inline-flex items-center gap-2 bg-[#1C1C1C] px-6 py-3 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#D4AF37] ${className}`}>
      {children}<ArrowRight aria-hidden="true" className="h-4 w-4" />
    </Link>
  );
}

export default function Conferences() {
  const availableDestinations = getDestinations();

  return (
    <div className="bg-[#FAF9F6] text-[#1C1C1C]">
      <section className="conference-banner relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-cover bg-center md:bg-fixed md:h-[550px]">
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative z-10 max-w-4xl px-6 text-center text-white">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Meetings &amp; Events</p>
          <h1 className="mb-6 font-serif text-5xl font-light md:text-7xl">Conference &amp; Corporate Event Venues</h1>
          <p className="mx-auto max-w-2xl text-[20px] leading-7 text-white">Host your next conference, offsite or team meeting in the hills, by the beach or near the forest. Eight destinations across India, and one team to talk to.</p>
        </div>
      </section>

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#D4AF37]">A Different Kind of Meeting Room</p>
          <h2 className="mb-7 font-serif text-4xl font-light md:text-5xl">Vicoh Business Events</h2>
          <p className="leading-8 text-[#1C1C1C]/70">Some meetings work better when people are away from the office. A change of scene helps teams think clearly, and the trip is easier to remember afterwards.</p>
          <p className="mt-5 leading-8 text-[#1C1C1C]/70">Whether you're looking for conference venues in India or a quiet spot for a team offsite, Vicoh Hotel &amp; Resorts has eight destinations to pick from. Every place is different, so we plan each event around the venue and your group. Tell us what you have in mind, and we'll tell you honestly what works.</p>
        </div>
      </Reveal>

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
        <SectionTitle title="Explore Our Conference Venues" />
        <div className="mt-14 space-y-12">
          {conferenceData.map((venue, index) => (
            <Reveal key={venue.id} variant="arch" delay={index * 0.12}>
              <article className="grid grid-cols-1 overflow-hidden border border-[#E5DCC3] bg-white lg:grid-cols-2">
                {venue.image && <div className="h-[350px] overflow-hidden lg:h-[430px]"><img src={venue.image} alt={venue.name} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" decoding="async" loading="lazy" width={1200} height={800} /></div>}
                <div className="flex flex-col justify-center p-8 md:p-12">
                  <h3 className="mb-5 font-serif text-3xl md:text-4xl">{venue.name}</h3>
                  <p className="mb-8 leading-7 text-[#1C1C1C]/70">{venue.shortDescription}</p>
                  <div className="mb-8 grid grid-cols-2 gap-4">
                    <div className="border border-[#E5DCC3] p-4"><Users className="mb-3 h-5 w-5 text-[#D4AF37]" /><p className="text-[9px] uppercase tracking-widest text-[#999]">Capacity:</p><p className="mt-1 text-sm">{venue.capacity}</p></div>
                    <div className="border border-[#E5DCC3] p-4"><Maximize className="mb-3 h-5 w-5 text-[#D4AF37]" /><p className="text-[9px] uppercase tracking-widest text-[#999]">Venue Area:</p><p className="mt-1 text-sm">{venue.area}</p></div>
                  </div>
                  {venue.seating && <ul className="mb-8 divide-y divide-[#E5DCC3] border-y border-[#E5DCC3]">{venue.seating.map((item) => { const [label, guests] = item.split(" – "); return <li key={label} className="flex justify-between gap-4 py-2 text-sm"><span>{label}</span><span className="text-[#1C1C1C]/70">{guests}</span></li>; })}</ul>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
        <SectionTitle title="Pick the Place That Suits Your Team" />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {destinations.map((destination, index) => {
            const match = availableDestinations.find(({ name }) => name.toLocaleLowerCase() === destination.city.toLocaleLowerCase() || (destination.city === "Jim Corbett" && name.toLocaleLowerCase() === "corbett") || (destination.city === "Goa" && name.toLocaleLowerCase().includes("goa")));
            const slug = match?.slug || (match && toSlug(match.name));
            const card = <article className="flex h-full flex-col border border-[#E5DCC3] bg-white p-7 transition-shadow hover:shadow-md md:p-8"><div className="mb-4 flex items-center gap-2"><MapPin aria-hidden="true" className="h-4 w-4 text-[#D4AF37]" /><span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">{destination.city}</span></div><h3 className="mb-4 font-serif text-2xl md:text-3xl">{destination.title}</h3><p className="leading-7 text-[#1C1C1C]/70">{destination.description}</p></article>;
            return <Reveal key={destination.city} variant="arch" delay={index * 0.07} className="h-full">{slug ? <Link to={`/destinations/${slug}`} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]" aria-label={destination.title}>{card}</Link> : card}</Reveal>;
          })}
        </div>
      </Reveal>

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="bg-white px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl"><SectionTitle subtitle="What Your Event May Need" title="Business Facilities" paragraph="Every venue is different, so we confirm what's available for your dates before you book. Here's what most event organisers ask us about." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{facilities.map(([label, description], index) => <Reveal key={label} variant="arch" delay={index * 0.07}><li className="flex h-full gap-3 border border-[#E5DCC3] p-5"><Check aria-hidden="true" className="h-5 w-5 shrink-0 text-[#D4AF37]" /><span className="text-sm leading-relaxed"><strong className="font-serif font-semibold">{label}:</strong> {description}</span></li></Reveal>)}</ul>
          <p className="mt-8 text-center text-sm leading-relaxed text-[#1C1C1C]/70">Not sure what you need? That's fine. Describe your event and we'll work it out together.</p>
        </div>
      </Reveal>

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="px-6 py-20 md:px-12"><div className="mx-auto max-w-7xl"><SectionTitle subtitle="From Boardrooms to Team Celebrations" title="Every Occasion" />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{eventTypes.map(([label, description], index) => <Reveal key={label} variant="arch" delay={index * 0.07}><li className="flex h-full items-start gap-3 border border-[#E5DCC3] bg-white p-6"><Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" /><span className="leading-relaxed"><strong className="font-serif font-semibold">{label}:</strong> {description}</span></li></Reveal>)}</ul>
      </div></Reveal>

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="bg-white px-6 py-20 md:px-12"><div className="mx-auto max-w-5xl"><SectionTitle subtitle="Planning Your Event With Us" title="How It Works" />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2">{planningSteps.map(([title, description], index) => <Reveal key={title} variant="arch" delay={index * 0.08}><li className="flex h-full gap-5 border border-[#E5DCC3] p-6"><span className="font-serif text-3xl text-[#D4AF37]">{index + 1}</span><div><h3 className="mb-2 font-serif text-xl">{title}</h3><p className="text-sm leading-relaxed text-[#1C1C1C]/70">{description}</p></div></li></Reveal>)}</ol>
      </div></Reveal>

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="px-6 py-20 md:px-12"><div className="mx-auto max-w-5xl"><SectionTitle subtitle="Help Us Help You" title="Before You Call" paragraph="A few details up front save a lot of back and forth. Have these handy when you call:" />
        <ul className="mx-auto max-w-3xl space-y-4">{enquiryDetails.map((detail) => <li key={detail} className="flex items-start gap-3"><Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" /><span className="leading-relaxed text-[#1C1C1C]/80">{detail}</span></li>)}</ul>
      </div></Reveal>

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="bg-white px-6 py-24 md:px-12"><div className="mx-auto max-w-4xl text-center">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#D4AF37]">Let's Plan Your Event Together</p><h2 className="mb-6 font-serif text-4xl font-light md:text-5xl">Plan Your Event</h2>
        <p className="mx-auto mb-10 max-w-2xl leading-7 text-[#1C1C1C]/70">Send us a few lines about your event and we'll suggest the right venue and setup from our corporate event venues. Happier on a call? Ring <a className={inlineLinkClass} href="tel:+919310540905">{siteConfig.phone}</a> or <a className={inlineLinkClass} href={siteConfig.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>.</p>
        <EnquireLink />
      </div></Reveal>

      <FAQSection eyebrow="Need Help?" title="Conference FAQs" data={ConferencesFaqData} />
    </div>
  );
}
