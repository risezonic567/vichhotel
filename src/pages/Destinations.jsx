import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DestinationCard from "../components/DestinationCard";
import Reveal from "../components/Reveal";
import SectionDivider from "../components/SectionDivider";
import SectionTitle from "../components/SectionTitle";
import { getDestinations } from "../utils/slug";

const destinations = getDestinations().sort(
  (a, b) => b.hotelCount - a.hotelCount || a.name.localeCompare(b.name),
);

const cardText = {
  corbett: "Wake before the birds settle down and head into tiger country. Our stays near Corbett suit families and friends who like their days outdoors.",
  dehradun: "A valley capital with bakeries, temples and streams close by. Stop in Dehradun for work, a school visit or the night before Mussoorie.",
  goa: "Dip in your own pool after the beach. These villas in North Goa work well for groups who want space to themselves.",
  jaipur: "Climb to Amber Fort early, then lose an hour among bangles and block prints. See our Jaipur stays.",
  delhi: "Mughal tombs in the morning, street food by night. A base in Delhi helps with work trips and family functions too.",
  manali: "Apple orchards, a rushing Beas and mountains on every side. Plan a Manali break for summer walks or winter cold.",
  ranikhet: "Pine shade, army-town calm and, on clear days, distant snow. Slow down in Ranikhet.",
  udaipur: "Evenings here belong to the lakes. Wander the old lanes, visit the City Palace and stay a while in Udaipur.",
};

const linkClass = "text-[#8A6B16] underline underline-offset-4";

const tripTypes = [
  ["Hills and cool air", "For hill station holidays in India, choose Manali for big Himalayan scenery or Ranikhet for quiet forest walks."],
  ["Wildlife", "Corbett is the pick for safaris. Book your safari permit separately and early, because popular zones fill up."],
  ["Heritage and culture", "Jaipur, Udaipur and Delhi give you forts, palaces, museums and markets."],
  ["Family time", "Among family holiday destinations in India, think about your youngest and oldest travellers first. Jaipur and Udaipur offer easy sightseeing, while Corbett keeps curious children busy."],
  ["Friends and celebrations", <>A private pool villa in Goa gives the group one place to cook up plans. For bigger occasions, look at our <Link to="/weddings" className={linkClass}>wedding destinations</Link>.</>],
  ["Work with a view", <>Teams planning an offsite can explore our <Link to="/conferences" className={linkClass}>conference venues</Link>.</>],
];

const seasons = [
  ["Corbett", "November to June", "Many safari zones close during the monsoon"],
  ["Dehradun", "October to April", "Winter mornings are cold"],
  ["Delhi", "October to March", "Winter fog can delay travel"],
  ["Goa", "November to February", "The busiest and priciest season"],
  ["Jaipur", "October to March", "Summer afternoons are very hot"],
  ["Manali", "March to June, October to February", "Come in winter for snow, and check roads"],
  ["Ranikhet", "March to June, September to November", "Pack layers for the evenings"],
  ["Udaipur", "October to March", "Lakes are often fullest after the rains"],
];

const getaways = [
  ["Dehradun · about 250 km", "The expressway makes this the quickest run."],
  ["Corbett · about 250 km", "Leave early and you can be by the forest after lunch."],
  ["Jaipur · about 280 km", "An easy choice by road or train."],
  ["Ranikhet · about 350 km", "Better with three days, as the hill drive takes time."],
];

const faqs = [
  ["Which destinations does Vicoh Hotel & Resorts cover?", "Corbett, Dehradun, Goa, Jaipur, Delhi, Manali, Ranikhet and Udaipur."],
  ["Which destination is good for a first family trip?", "Jaipur is a comfortable start, with short sightseeing drives and plenty to keep all ages interested."],
  ["Where can I go for a quiet break?", "Ranikhet suits travellers who want forests and very little rush."],
  ["Can I combine two destinations?", "Yes. Jaipur with Udaipur, or Corbett with Ranikhet, make sensible pairs. Allow a day for the drive or train between them."],
  ["How do I book?", "Call +91 93105 40905 or write to book@vicohhotel.com with your dates, group size and preferred destination."],
];

const eyebrow = "mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]";
const heading = "mb-6 text-center font-serif text-3xl font-light md:text-5xl";
const card = "border border-[#E5DCC3] bg-white p-6";
const muted = "text-sm leading-relaxed text-[#1C1C1C]/70";

export default function Destinations() {
  return (
    <main className="bg-[#FAF9F6] text-[#1C1C1C]">
      <section className="destinations-banner relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-cover bg-center text-center text-white md:h-[550px] md:bg-fixed">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <p className={eyebrow}>Vicoh Hotel & Resorts</p>
          <h1 className="mb-6 font-serif text-5xl font-light md:text-7xl">Our Destinations</h1>
          <p className="mx-auto max-w-2xl text-lg font-light leading-relaxed md:text-xl">
            Snow peaks, tiger forests, lake cities and Goan shores. Choose the view you want to wake up to.
          </p>
        </div>
      </section>

      <Reveal as="section" variant="doors" className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <SectionTitle
            subtitle="Explore India With Vicoh"
            title="Where Would You Like To Stay?"
            paragraph="A good trip usually starts with a simple question: what do you need right now? It might be cold air and a blanket, a morning safari, a fort you have only seen in photos, or a week when nobody asks you to be anywhere."
          />
          <p className="leading-relaxed text-[#1C1C1C]/70">
            Vicoh Hotel & Resorts brings these holiday destinations in India together on one page. Pick a place below to see its hotels and villas, compare what each one offers and send us your dates.
          </p>
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 pb-20 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination, index) => {
            const text = cardText[destination.slug];
            return (
              <Reveal key={destination.slug} variant="arch" delay={index * 0.08}>
                <DestinationCard
                  destination={text ? { ...destination, description: text, shortDescription: text } : destination}
                />
              </Reveal>
            );
          })}
        </div>
      </Reveal>

      <Reveal as="section" variant="doors" className="bg-white px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <h2 className={heading}>Find a Place by the Trip You Want</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tripTypes.map(([title, text]) => (
              <article key={title} className={card}>
                <h3 className="mb-3 font-serif text-xl">{title}</h3>
                <p className={muted}>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal as="section" variant="arch" className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl">
          <h2 className={heading}>When To Go Where</h2>
          <p className="mb-8 text-center text-[#1C1C1C]/70">Weather changes from year to year, so treat this as a starting point.</p>
          <div className="overflow-x-auto border border-[#E5DCC3] bg-white">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-[#1C1C1C] text-white">
                <tr>
                  {["Destination", "Comfortable months", "Worth knowing"].map((h) => <th key={h} className="p-4">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {seasons.map((row) => (
                  <tr key={row[0]} className="border-t border-[#E5DCC3]">
                    {row.map((cell) => <td key={cell} className="p-4">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" variant="doors" className="bg-white px-6 py-20 md:px-12">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className={heading}>Weekend Getaways from Delhi</h2>
          <p className="mb-8 text-[#1C1C1C]/70">With two or three days free, look at places you can reach without spending the whole break on the road. Distances are approximate.</p>
          <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
            {getaways.map(([title, text]) => (
              <article key={title} className={card}>
                <h3 className="mb-3 font-serif text-xl">{title}</h3>
                <p className={muted}>{text}</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl leading-relaxed text-[#1C1C1C]/70">
            Manali, Udaipur and Goa are more rewarding with four days or longer. Those who love beach and mountain holidays equally can save one for summer and the other for winter.
          </p>
        </div>
      </Reveal>

      <Reveal as="section" variant="arch" className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-3xl">
          <p className={`${eyebrow} text-center`}>Need Help?</p>
          <h2 className={heading}>Questions Travellers Ask</h2>
          <div className="space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="border border-[#E5DCC3] bg-white p-5">
                <summary className="cursor-pointer font-serif text-lg">{q}</summary>
                <p className={`mt-3 ${muted}`}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </Reveal>

      <SectionDivider variant="doors" />
      <Reveal as="section" variant="bloom" className="bg-white px-6 py-20 text-center md:px-12">
        <div className="mx-auto max-w-4xl">
          <p className={eyebrow}>Not Sure Where To Go?</p>
          <h2 className={heading}>Tell Us About Your Trip</h2>
          <p className="mx-auto mb-9 max-w-2xl leading-relaxed text-[#1C1C1C]/70">
            Tell us your dates, who is coming and what a good day looks like to you. The Vicoh Hotel & Resorts team will suggest a place that fits.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#1C1C1C] px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white shadow-sm transition-all hover:bg-[#D4AF37]">
              Plan Your Stay <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/our-hotels" className="border border-[#1C1C1C]/30 px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-[#1C1C1C] transition-all hover:border-[#1C1C1C] hover:bg-[#1C1C1C]/5">
              View All Hotels
            </Link>
          </div>
        </div>
      </Reveal>
    </main>
  );
}