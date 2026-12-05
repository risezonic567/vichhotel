import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import DestinationCard from "../components/DestinationCard";
import FAQSection from "../components/FAQSection";
import HotelCard from "../components/HotelCard";
import Reveal from "../components/Reveal";
import SectionDivider from "../components/SectionDivider";
import SectionTitle from "../components/SectionTitle";
import { destinationsData } from "../data/destinationsData";
import { getCloudinaryImageUrl } from "../utils/cloudinaryImage";
import { getDestinations } from "../utils/slug";

const allDestinations = getDestinations();
const FALLBACK_IMAGE = "/images/Banner/Vicoh Our hotel banner.webp";

export default function Destination() {
  const { slug } = useParams();
  const current = allDestinations.find((item) => item.slug === slug);
  const destinationCopy = destinationsData[slug];
  const name = destinationCopy?.name || current?.name || slug
    ?.split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
  const hotels = current?.hotels || [];
  const heroImage = getCloudinaryImageUrl(
    destinationCopy?.heroImage || hotels.find((hotel) => hotel.heroImage)?.heroImage || FALLBACK_IMAGE,
    2000,
  );
  const otherDestinations = allDestinations
    .filter((item) => item.slug !== slug)
    .sort((a, b) => b.hotelCount - a.hotelCount || a.name.localeCompare(b.name))
    .slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!current) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#FAF9F6] px-6 text-[#1C1C1C]">
        <div className="text-center">
          <h1 className="mb-4 font-serif text-4xl">Destination Not Found</h1>
          <Link to="/destinations" className="text-[#D4AF37] underline underline-offset-4">
            Back to Destinations
          </Link>
        </div>
      </div>
    );
  }

  const hasDestinationContent = Boolean(destinationCopy);
  const quickFacts = [
    { label: "Hotels", value: current.hotelCount > 0 ? current.hotelCount : null },
    { label: "Best time to visit", value: destinationCopy?.bestTimeToVisit },
    { label: "Nearest airport", value: destinationCopy?.nearestAirport },
    { label: "Nearest railway station", value: destinationCopy?.nearestRailwayStation },
  ].filter((fact) => fact.value);

  return (
    <main className="bg-[#FAF9F6] text-[#1C1C1C]">
      <section
        className="relative flex min-h-[65vh] items-center justify-center overflow-hidden md:bg-fixed bg-cover bg-center px-6 py-20 text-center text-white md:h-[550px]"
        style={{ backgroundImage: `url('${heroImage}')` }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
            Vicoh Hotels in
          </p>
          <h1 className="mb-5 font-serif text-5xl font-light md:text-7xl">Hotels in {name}</h1>
          <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-white md:text-xl">
            {destinationCopy?.shortDescription || `Explore Vicoh stays in ${name}.`}
          </p>
          <nav aria-label="Breadcrumb" className="mt-8 flex items-center justify-center gap-2 text-sm text-white/80">
            <Link to="/" className="transition-colors hover:text-[#D4AF37]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/destinations" className="transition-colors hover:text-[#D4AF37]">Destinations</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{name}</span>
          </nav>
        </div>
      </section>

      <SectionDivider variant="doors" />
      <Reveal as="section" variant="doors" className="px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <div className="mb-8">
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#666]">
                DISCOVER <span className="font-bold text-[#1C1C1C]">{name}</span>
              </p>
              <h2 className="font-serif text-3xl font-normal tracking-wide text-[#1C1C1C] md:text-5xl">
                {destinationCopy?.introHeading || `Stay in ${name}`}
              </h2>
            </div>
            {destinationCopy?.description?.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-[#1C1C1C]/70">
                {paragraph}
              </p>
            ))}
          </div>
          {quickFacts.length > 0 && (
            <aside className="h-fit border border-[#D4AF37]/30 bg-white p-7">
              <h2 className="mb-6 font-serif text-2xl">Quick Facts</h2>
              <dl className="space-y-5">
                {quickFacts.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="mb-1 text-[10px] uppercase tracking-widest text-black/45">{label}</dt>
                    <dd className="text-sm leading-relaxed">{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 pb-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <SectionTitle subtitle="Where To Stay" title={`Vicoh Stays in ${name}`} />
          <div className={hotels.length === 1 ? "flex justify-center" : "grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"}>
            {hotels.map((hotel, index) => (
              <Reveal key={hotel.slug} variant="arch" delay={index * 0.1} className={hotels.length === 1 ? "w-full max-w-md" : "h-full"}>
                <HotelCard hotel={hotel} />
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      {hasDestinationContent && destinationCopy.howToReach && (
        Object.values(destinationCopy.howToReach).some(Boolean) && <>
          <SectionDivider variant="doors" />
          <Reveal as="section" variant="doors" className="bg-white px-6 py-20 md:px-12">
            <div className="mx-auto max-w-6xl">
              <SectionTitle title={`How To Reach ${name}`} />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["By Air", destinationCopy.howToReach.byAir],
                  ["By Rail", destinationCopy.howToReach.byRail],
                  ["By Road", destinationCopy.howToReach.byRoad],
                ].filter(([, value]) => value).map(([label, value]) => (
                  <div key={label} className="border border-[#E5DCC3] p-6">
                    <h3 className="mb-3 font-serif text-xl">{label}</h3>
                    <p className="text-sm leading-relaxed text-[#1C1C1C]/70">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </>
      )}

      {hasDestinationContent && destinationCopy.nearbyAttractions?.length > 0 && (
        <>
          <SectionDivider variant="arch" />
          <Reveal as="section" variant="arch" className="px-6 py-20 md:px-12">
            <div className="mx-auto max-w-5xl">
              <SectionTitle title={`Things To Do Near ${name}`} />
              <ul className="grid gap-4 sm:grid-cols-2">
                {destinationCopy.nearbyAttractions.map((attraction) => (
                  <li key={attraction} className="flex items-start gap-3 border border-[#E5DCC3] bg-white p-5 text-sm leading-relaxed">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    {attraction}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </>
      )}

      {hasDestinationContent && destinationCopy.bestTimeToVisit && (
        <>
          <SectionDivider variant="doors" />
          <Reveal as="section" variant="doors" className="bg-white px-6 py-16 md:px-12">
            <div className="mx-auto max-w-4xl text-center">
              <SectionTitle title="Best Time To Visit" />
              <p className="text-base leading-relaxed text-[#1C1C1C]/70">{destinationCopy.bestTimeToVisit}</p>
            </div>
          </Reveal>
        </>
      )}

      {hasDestinationContent && otherDestinations.length > 0 && (
        <>
          <SectionDivider variant="arch" />
          <Reveal as="section" variant="arch" className="px-6 py-20 md:px-12">
            <div className="mx-auto max-w-7xl">
              <SectionTitle title="Other Destinations" />
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {otherDestinations.map((item, index) => (
                  <Reveal key={item.slug} variant="arch" delay={index * 0.08}>
                    <DestinationCard destination={item} />
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </>
      )}

      {destinationCopy?.faqs?.length > 0 && (
        <FAQSection eyebrow="Need Help?" title={`${name} Hotel FAQs`} data={destinationCopy.faqs} />
      )}

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="px-6 py-20 text-center md:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">Your Next Stay</p>
          <h2 className="mb-6 font-serif text-3xl font-light md:text-5xl">Plan Your Stay in {name}</h2>
          <p className="mx-auto mb-9 max-w-2xl leading-relaxed text-[#1C1C1C]/70">
            Tell us your dates and group size, and we'll help you pick the right stay.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-[#1C1C1C] px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-all hover:bg-[#D4AF37]">
            Enquire Now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </main>
  );
}
