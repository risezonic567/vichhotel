import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check, Car, Plane, Train, X } from "lucide-react";
import DestinationCard from "../components/DestinationCard";
import FAQSection from "../components/FAQSection";
import HotelCard from "../components/HotelCard";
import Reveal from "../components/Reveal";
import SectionDivider from "../components/SectionDivider";
import SectionTitle from "../components/SectionTitle";
import EnquiryForm from "../components/EnquiryForm";
import { ourHotelsData } from "../data/hospitalityData";
import { siteConfig } from "../data/siteConfig";
import { destinationsData } from "../data/destinationsData";
import { getCloudinaryImageUrl } from "../utils/cloudinaryImage";
import { getDestinations } from "../utils/slug";

const allDestinations = getDestinations();
const FALLBACK_IMAGE = "/images/Banner/Vicoh Our hotel banner.webp";
const goaThingsToDo = [
  ["North Goa Beaches", "Anjuna for sunsets, Vagator for cliffs and views, Ashwem and Morjim when you want sand without crowds."],
  ["Mapusa Market", "The real local market, busiest on Fridays. Go for cashews, spices, Goan sausages and kokum."],
  ["Chapora Fort", "A short climb for the best sunset view in North Goa. Yes, it's the Dil Chahta Hai fort."],
  ["Anjuna Flea Market", "Every Wednesday during the season. Clothes, jewellery, music and plenty of bargaining."],
];
const goaOtherDestinationCopy = {
  corbett: "Jungle safaris, river walks and forest all around. A complete change of scene from the coast.",
  dehradun: "A calm city at the foothills with green spaces and easy day trips to Mussoorie.",
  jaipur: "Forts, palaces and busy bazaars that give the Pink City its own rhythm.",
};

export default function Destination() {
  const { slug } = useParams();
  const current = allDestinations.find((item) => item.slug === slug);
  const destinationCopy = destinationsData[slug];
  const isGoa = slug === "goa";
  const isManali = slug === "manali";
  const isJaipur = slug === "jaipur";
  const isUdaipur = slug === "udaipur";
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const name = destinationCopy?.name || current?.name || slug
    ?.split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
  const hotels = ourHotelsData.filter((hotel) => hotel.destination?.toLowerCase() === name?.toLowerCase());
  const heroImage = getCloudinaryImageUrl(
    destinationCopy?.heroImage || hotels.find((hotel) => hotel.heroImage)?.heroImage || FALLBACK_IMAGE,
    2000,
  );
  const otherDestinations = isJaipur || isUdaipur
    ? ["corbett", "dehradun", "goa"].map((destinationSlug) => allDestinations.find((item) => item.slug === destinationSlug)).filter(Boolean)
    : isManali
    ? ["corbett", "dehradun", "goa"].map((destinationSlug) => allDestinations.find((item) => item.slug === destinationSlug)).filter(Boolean)
    : slug === "corbett"
    ? ["dehradun", "goa", "jaipur"].map((destinationSlug) => allDestinations.find((item) => item.slug === destinationSlug)).filter(Boolean)
    : isGoa
    ? Object.keys(goaOtherDestinationCopy).map((destinationSlug) => allDestinations.find((item) => item.slug === destinationSlug)).filter(Boolean)
    : allDestinations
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
  const quickFacts = destinationCopy?.quickFacts ? destinationCopy.quickFacts.map((fact) => ({ ...fact, value: fact.value === "count" ? hotels.length : fact.value })) : [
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
            {destinationCopy?.hero?.eyebrow || (isGoa ? "VICOH Hotels in" : "Vicoh Hotels in")}
          </p>
          <h1 className="mb-5 font-serif text-5xl font-light md:text-7xl">{destinationCopy?.hero?.h1 || (isGoa ? "Hotels in Goa" : `Hotels in ${name}`)}</h1>
          <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-white md:text-xl">
            {destinationCopy?.hero?.subheading || (isGoa ? "Private pool villas in North Goa, made for slow mornings, long lunches and beach days on your own schedule." : destinationCopy?.shortDescription || `Explore Vicoh stays in ${name}.`)}
          </p>
          <nav aria-label="Breadcrumb" className="mt-8 flex items-center justify-center gap-2 text-sm text-white/80">
            <Link to="/" className="transition-colors hover:text-[#D4AF37]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/destinations" className="transition-colors hover:text-[#D4AF37]">Destinations</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{isGoa ? "Goa" : name}</span>
          </nav>
        </div>
      </section>

      <SectionDivider variant="doors" />
      <Reveal as="section" variant="doors" className="px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <div className="mb-8">
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#666]">
                {destinationCopy?.intro?.eyebrow || (isGoa ? "Discover Goa" : <>DISCOVER <span className="font-bold text-[#1C1C1C]">{name}</span></>)}
              </p>
              <h2 className="font-serif text-3xl font-normal tracking-wide text-[#1C1C1C] md:text-5xl">
                {destinationCopy?.intro?.heading || (isGoa ? "Sun, Sand and Serenity" : destinationCopy?.introHeading || `Stay in ${name}`)}
              </h2>
            </div>
            {(destinationCopy?.intro?.paragraphs || destinationCopy?.description)?.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-[#1C1C1C]/70">
                {paragraph}
              </p>
            ))}
          </div>
          {!isGoa && quickFacts.length > 0 && (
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
          <SectionTitle subtitle={destinationCopy?.stays?.eyebrow || (isGoa ? "Where to Stay" : "Where To Stay")} title={destinationCopy?.stays?.heading || (isGoa ? "VICOH Stays in Goa" : `Vicoh Stays in ${name}`)} />
          {destinationCopy?.stays?.intro && <p className="mx-auto mb-8 max-w-3xl text-center text-sm leading-7 text-[#666]">{destinationCopy.stays.intro}</p>}
          {isGoa && <p className="mx-auto mb-8 max-w-3xl text-center text-sm leading-7 text-[#666]">Every VICOH stay in Goa is a private villa. No shared pools, no corridors, no neighbours on the other side of the wall.</p>}
          <div className="mx-auto grid w-full max-w-[1030px] grid-cols-1 justify-center gap-6 md:grid-cols-2">
            {hotels.map((hotel, index) => {
              const stayCopy = destinationCopy?.stays?.cards?.find((card) => card.hotelSlug === hotel.slug);
              const isCenteredLastCard = hotels.length === 1 || (hotels.length % 2 === 1 && index === hotels.length - 1);
              return <Reveal key={hotel.slug} variant="arch" delay={index * 0.1} className={`flex h-full w-full max-w-[500px] ${isCenteredLastCard ? "md:col-span-2 md:justify-self-center" : ""}`}>
                <HotelCard hotel={(isJaipur || isUdaipur) ? { ...hotel, currency: "₹" } : hotel} shortDescription={stayCopy?.cardText || stayCopy?.shortDescription} descriptions={stayCopy?.sectionText} detailDescription={(isJaipur || isUdaipur) ? stayCopy?.sectionText?.[0] : undefined} fullDescription={isUdaipur} tag={stayCopy?.tag} location={stayCopy?.location} accommodationLabel={isUdaipur ? "Rooms" : undefined} roomText={isUdaipur ? "28 keys / rooms" : undefined} priceLabel={isJaipur ? "From just" : "Starting from"} onEnquire={destinationCopy?.stays?.cards ? () => setEnquiryOpen(true) : undefined} />
              </Reveal>;
            })}
          </div>
        </div>
      </Reveal>

      {destinationCopy?.reasonsToStay && <><SectionDivider variant="doors" /><Reveal as="section" variant="doors" className="bg-white px-6 py-20 md:px-12"><div className="mx-auto max-w-6xl"><SectionTitle title={destinationCopy.reasonsToStay.heading} /><div className="grid gap-5 md:grid-cols-3">{destinationCopy.reasonsToStay.items.map(({ title, text }) => <article key={title} className="border border-[#E5DCC3] p-6"><h3 className="mb-3 font-serif text-xl">{title}</h3><p className="text-sm leading-relaxed text-[#1C1C1C]/70">{text}</p></article>)}</div></div></Reveal></>}

      {destinationCopy?.bookingTips && <><SectionDivider variant="doors" /><Reveal as="section" variant="doors" className="px-6 py-20 md:px-12"><div className="mx-auto max-w-5xl">
        <SectionTitle title={destinationCopy.bookingTips.heading} />
        <p className="mb-8 text-center text-base leading-7 text-[#1C1C1C]/70">{destinationCopy.bookingTips.intro}</p>
        <ul className="grid gap-4 sm:grid-cols-2">{destinationCopy.bookingTips.checklist.map((item) => <li key={item} className="flex items-start gap-3 border border-[#E5DCC3] bg-white p-5 text-sm leading-relaxed"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />{item}</li>)}</ul>
        <p className="mt-8 border-l-2 border-[#D4AF37] bg-white p-5 text-sm leading-7 text-[#1C1C1C]/70">{destinationCopy.bookingTips.note}</p>
      </div></Reveal></>}

      {destinationCopy?.safariZones && <><SectionDivider variant="arch" /><Reveal as="section" variant="arch" className="px-6 py-20 md:px-12"><div className="mx-auto max-w-5xl"><SectionTitle title={destinationCopy.safariZones.heading} /><p className="mb-8 text-center text-base leading-7 text-[#1C1C1C]/70">{destinationCopy.safariZones.intro}</p><ul className="grid gap-4 sm:grid-cols-3">{destinationCopy.safariZones.list.map((item) => <li key={item} className="flex items-start gap-3 border border-[#E5DCC3] bg-white p-5 text-sm leading-relaxed"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />{item}</li>)}</ul><p className="mt-7 border-l-2 border-[#D4AF37] bg-white p-5 text-sm leading-7 text-[#1C1C1C]/70">{destinationCopy.safariZones.note}</p></div></Reveal></>}

      {isUdaipur && destinationCopy?.familiesCouples && <><SectionDivider variant="arch" /><Reveal as="section" variant="arch" className="px-6 py-20 md:px-12"><div className="mx-auto max-w-4xl"><SectionTitle title={destinationCopy.familiesCouples.heading} /><div className="space-y-5 text-base leading-8 text-[#1C1C1C]/70">{destinationCopy.familiesCouples.items.map(({ title, text }) => <article key={title}><h3 className="mb-1 font-serif text-xl text-[#1C1C1C]">{title}</h3><p>{text}</p></article>)}</div></div></Reveal></>}

      {Array.isArray(destinationCopy?.howToReach) && <><SectionDivider variant="doors" /><Reveal as="section" variant="doors" className="bg-white px-6 py-20 md:px-12"><div className="mx-auto max-w-6xl"><SectionTitle title={destinationCopy.howToReachHeading || `How to Reach ${name}`} /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{destinationCopy.howToReach.map(({ mode, text }) => <article key={mode} className="border border-[#E5DCC3] bg-white p-6">{{ "By Air": <Plane aria-hidden="true" className="mb-4 h-5 w-5 text-[#D4AF37]" />, "By Rail": <Train aria-hidden="true" className="mb-4 h-5 w-5 text-[#D4AF37]" />, "By Road": <Car aria-hidden="true" className="mb-4 h-5 w-5 text-[#D4AF37]" /> }[mode]}<h3 className="mb-3 font-serif text-xl">{mode}</h3><p className="text-sm leading-relaxed text-[#1C1C1C]/70">{text}</p></article>)}</div></div></Reveal></>}

      {!Array.isArray(destinationCopy?.howToReach) && hasDestinationContent && destinationCopy.howToReach && (
        Object.values(destinationCopy.howToReach).some(Boolean) && <>
          <SectionDivider variant="doors" />
          <Reveal as="section" variant="doors" className="bg-white px-6 py-20 md:px-12">
            <div className="mx-auto max-w-6xl">
              <SectionTitle title={isGoa ? "How to Reach Goa" : isJaipur ? "How To Reach Jaipur" : `How To Reach ${name}`} />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["By Air", destinationCopy.howToReach.byAir],
                  ["By Rail", destinationCopy.howToReach.byRail],
                  ["By Road", destinationCopy.howToReach.byRoad],
                ].filter(([, value]) => value).map(([label, value]) => (
                  <div key={label} className="border border-[#E5DCC3] p-6">
                    {isGoa && ({ "By Air": <Plane className="mb-4 h-5 w-5 text-[#D4AF37]" />, "By Rail": <Train className="mb-4 h-5 w-5 text-[#D4AF37]" />, "By Road": <Car className="mb-4 h-5 w-5 text-[#D4AF37]" /> }[label])}
                    <h3 className="mb-3 font-serif text-xl">{label}</h3>
                    <p className="text-sm leading-relaxed text-[#1C1C1C]/70">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </>
      )}

      {destinationCopy?.thingsToDo?.length > 0 && <><SectionDivider variant="arch" /><Reveal as="section" variant="arch" className="px-6 py-20 md:px-12"><div className="mx-auto max-w-6xl"><SectionTitle title={destinationCopy.thingsToDoHeading || `Things To Do Near ${name}`} /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{destinationCopy.thingsToDo.map(({ title, text }) => <article key={title} className="border border-[#E5DCC3] bg-white p-6"><span aria-hidden="true" className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#8A6B16]"><Check className="h-4 w-4" /></span><h3 className="mb-3 font-serif text-xl">{title}</h3><p className="text-sm leading-relaxed text-[#1C1C1C]/70">{text}</p></article>)}</div></div></Reveal></>}

      {!destinationCopy?.thingsToDo?.length && hasDestinationContent && destinationCopy.nearbyAttractions?.length > 0 && (
        <>
          <SectionDivider variant="arch" />
          <Reveal as="section" variant="arch" className="px-6 py-20 md:px-12">
            <div className="mx-auto max-w-5xl">
              <SectionTitle title={isGoa ? "Things to Do in North Goa" : `Things To Do Near ${name}`} />
              {isGoa ? <div className="grid gap-5 sm:grid-cols-2">{goaThingsToDo.map(([title, text]) => <article key={title} className="border border-[#E5DCC3] bg-white p-6"><h3 className="mb-3 font-serif text-xl">{title}</h3><p className="text-sm leading-relaxed text-[#1C1C1C]/70">{text}</p></article>)}</div> : <ul className="grid gap-4 sm:grid-cols-2">
                {destinationCopy.nearbyAttractions.map((attraction) => (
                  <li key={attraction} className="flex items-start gap-3 border border-[#E5DCC3] bg-white p-5 text-sm leading-relaxed">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    {attraction}
                  </li>
                ))}
              </ul>}
            </div>
          </Reveal>
        </>
      )}

      {Array.isArray(destinationCopy?.bestTime) && <><SectionDivider variant="doors" /><Reveal as="section" variant="doors" className="bg-white px-6 py-16 md:px-12"><div className="mx-auto max-w-6xl"><SectionTitle title={destinationCopy.bestTimeHeading || `Best Time To Visit${isJaipur ? "" : ` ${name}`}`} />{destinationCopy.bestTimeIntro && <p className="mb-8 text-center text-base leading-relaxed text-[#1C1C1C]/70">{destinationCopy.bestTimeIntro}</p>}<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{destinationCopy.bestTime.map(({ period, text }) => <article key={period} className="border border-[#E5DCC3] bg-[#FAF9F6] p-6"><h3 className="mb-3 font-serif text-xl">{period}</h3><p className="text-sm leading-relaxed text-[#1C1C1C]/70">{text}</p></article>)}</div>{destinationCopy.bestTimeOutro && <p className="mx-auto mt-8 max-w-4xl text-center text-base leading-relaxed text-[#1C1C1C]/70">{destinationCopy.bestTimeOutro}</p>}{isJaipur && <p className="mx-auto max-w-4xl text-center text-base leading-relaxed text-[#1C1C1C]/70">{destinationCopy.bestTime[0].text}</p>}</div></Reveal></>}

      {!Array.isArray(destinationCopy?.bestTime) && hasDestinationContent && destinationCopy.bestTimeToVisit && (
        <>
          <SectionDivider variant="doors" />
          <Reveal as="section" variant="doors" className="bg-white px-6 py-16 md:px-12">
            <div className="mx-auto max-w-4xl text-center">
              <SectionTitle title={isGoa ? "Best Time to Visit Goa" : "Best Time To Visit"} />
              <p className="text-base leading-relaxed text-[#1C1C1C]/70">{destinationCopy.bestTimeToVisit}</p>
            </div>
          </Reveal>
        </>
      )}

      {destinationCopy?.faqs?.length > 0 && (
        <FAQSection key={slug} eyebrow="Need Help?" title={isGoa ? "Goa Hotel FAQs" : `${name} Hotel FAQs`} data={destinationCopy.faqs.map((faq) => {
          const question = faq.q || faq.question;
          const answer = faq.a || faq.answer;
          if (!isUdaipur || question !== "How do I make an Udaipur hotel booking with Vicoh?") return { question, answer };
          return {
            question,
            answer: answer.split(/(book@vicohhotel\.com|\+91 93105 40905)/g).map((part, index) => part === "book@vicohhotel.com"
              ? <a key={index} href="mailto:book@vicohhotel.com" className="underline underline-offset-4">{part}</a>
              : part === "+91 93105 40905"
                ? <a key={index} href="tel:+919310540905" className="underline underline-offset-4">{part}</a>
                : part)
          };
        })} defaultOpenFirst={isGoa} />
      )}

      {hasDestinationContent && otherDestinations.length > 0 && (
        <>
          <SectionDivider variant="arch" />
          <Reveal as="section" variant="arch" className="px-6 py-20 md:px-12">
            <div className="mx-auto max-w-7xl">
              <SectionTitle title="Other Destinations" />
              {isGoa && <p className="mb-8 text-center text-sm text-[#666]">Had enough sun? Here&apos;s where else you&apos;ll find VICOH.</p>}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {otherDestinations.map((item, index) => (
                  <Reveal key={item.slug} variant="arch" delay={index * 0.08}>
                    <DestinationCard countInBrackets={isManali || slug === "corbett" || isJaipur} titleCaseCount={isJaipur} destination={destinationCopy?.otherDestinationDescriptions?.[item.slug] ? { ...item, shortDescription: destinationCopy.otherDestinationDescriptions[item.slug] } : isGoa ? { ...item, shortDescription: goaOtherDestinationCopy[item.slug] } : item} />
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </>
      )}

      <SectionDivider variant="bloom" />
      <Reveal as="section" variant="bloom" className="px-6 py-20 text-center md:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">{destinationCopy?.finalCta?.eyebrow || "Your Next Stay"}</p>
          <h2 className="mb-6 font-serif text-3xl font-light md:text-5xl">{destinationCopy?.finalCta?.heading || (isGoa ? "Plan Your Stay in Goa" : `Plan Your Stay in ${name}`)}</h2>
          <p className="mx-auto mb-9 max-w-2xl leading-relaxed text-[#1C1C1C]/70">
            {destinationCopy?.finalCta?.text || (isGoa ? "Tell us your dates and how many of you are coming. We'll tell you which villa suits your group and check what's free for those dates." : "Tell us your dates and group size, and we'll help you pick the right stay.")}
          </p>
          {destinationCopy?.finalCta ? <div className="flex flex-col items-center gap-5"><button type="button" onClick={() => setEnquiryOpen(true)} className="inline-flex items-center gap-2 bg-[#1C1C1C] px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-all hover:bg-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8941F]">{destinationCopy.finalCta.button}<ArrowRight className="h-4 w-4" /></button><div className="flex flex-col items-center gap-2 text-sm sm:flex-row sm:gap-6"><a className="underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8941F]" href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a><a className="underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8941F]" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div></div> : <Link to="/contact" className="inline-flex items-center gap-2 bg-[#1C1C1C] px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-all hover:bg-[#D4AF37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8941F]">Enquire Now <ArrowRight className="h-4 w-4" /></Link>}
        </div>
      </Reveal>
      {enquiryOpen && <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/60 p-4 pt-10 sm:items-center sm:pt-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setEnquiryOpen(false); }} onKeyDown={(event) => { if (event.key === "Escape") setEnquiryOpen(false); }}><div role="dialog" aria-modal="true" aria-labelledby="destination-enquiry-title" className="relative my-4 w-full max-w-3xl bg-[#FAF9F6] p-5 shadow-2xl sm:p-8"><button type="button" aria-label="Close enquiry form" onClick={() => setEnquiryOpen(false)} className="absolute right-4 top-4 p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8941F]"><X aria-hidden="true" className="h-5 w-5" /></button><h2 id="destination-enquiry-title" className="mb-5 pr-10 font-serif text-3xl">Enquire</h2><EnquiryForm initialEnquiryType="A stay" /></div></div>}
    </main>
  );
}
