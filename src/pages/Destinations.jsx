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

export default function Destinations() {
  return (
    <main className="bg-[#FAF9F6] text-[#1C1C1C]">
      <section
        className="relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-fixed bg-cover bg-center text-center text-white md:h-[550px]"
        style={{ backgroundImage: "url('/images/Banner/Vicoh Our hotel banner.webp')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Vicoh Hotel & Resorts
          </p>
          <h1 className="mb-6 font-serif text-5xl font-light md:text-7xl">Our Destinations</h1>
          <p className="mx-auto max-w-2xl text-lg font-light leading-relaxed text-white md:text-xl">
            From Himalayan hill stations to the beaches of North Goa, pick a destination and see every Vicoh stay in one place.
          </p>
        </div>
      </section>

      <SectionDivider variant="doors" />
      <Reveal as="section" variant="doors" className="px-6 py-20 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <SectionTitle
            subtitle="Explore India With Vicoh"
            title="Where Would You Like To Stay?"
            paragraph="Every destination has its own mood. Some are for cool mountain air, some for forts and palaces, and some for long beach days. Choose a destination to see the hotels and villas we have there."
          />
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 pb-20 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination, index) => (
            <Reveal key={destination.slug} variant="arch" delay={index * 0.08}>
              <DestinationCard destination={destination} />
            </Reveal>
          ))}
        </div>
      </Reveal>

      <SectionDivider variant="doors" />
      <Reveal as="section" variant="bloom" className="bg-white px-6 py-20 text-center md:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Not Sure Where To Go?
          </p>
          <h2 className="mb-6 font-serif text-3xl font-light md:text-5xl">Tell Us About Your Trip</h2>
          <p className="mx-auto mb-9 max-w-2xl leading-relaxed text-[#1C1C1C]/70">
            Share your dates, group size and the kind of trip you want, and we'll suggest the right place.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#1C1C1C] px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white shadow-sm transition-all hover:bg-[#D4AF37]"
            >
              Plan Your Stay <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/our-hotels"
              className="border border-[#1C1C1C]/30 px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-[#1C1C1C] transition-all hover:border-[#1C1C1C] hover:bg-[#1C1C1C]/5"
            >
              View All Hotels
            </Link>
          </div>
        </div>
      </Reveal>
    </main>
  );
}
