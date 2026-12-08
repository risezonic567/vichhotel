import React from "react";
import { Link } from "react-router-dom";
import { Heart, UtensilsCrossed, Camera, Users, ArrowRight, MapPin } from "lucide-react";
import { weddingsData } from "../data/hospitalityData";
import SectionTitle from "../components/SectionTitle";
import FAQSection from "../components/FAQSection";
import { WeddingFaqData } from "../data/faqData";
import Reveal from "../components/Reveal";
import SectionDivider from "../components/SectionDivider";
import { siteConfig } from "../data/siteConfig";
import { getImageSrcSet, getOptimizedImageUrl } from "../utils/cloudinaryImage";

const weddingCopy = [
  {
    slug: "udaipur-destination-wedding",
    title: "Udaipur Destination Wedding",
    text: "A regal celebration in the City of Lakes, with palace architecture, candlelit ghats and evenings by the water. A destination wedding in Udaipur suits couples who want something grand and traditional with a romantic backdrop, and it photographs beautifully from almost every angle. Prefer Rajasthan's pink city? We can plan a destination wedding in Jaipur as well.",
    features: [
      ["Ceremonies by the Water", "Lake views for the pheras, the sangeet or the reception, wherever the property allows."],
      ["Rooms for Everyone", "Stays for your family and guests, planned around your dates."],
    ],
  },
  {
    slug: "goa-beachfront-wedding",
    title: "Goa Luxury Beachfront Nuptials",
    text: "Golden hour vows, relaxed beach evenings and a celebration that feels easy. A destination wedding in Goa works for couples who want sunsets, sea air and a lot of fun with friends. Our private pool villas in Saligao, Assagao and Anjuna also make a comfortable base for the family and for smaller functions like a haldi or a mehendi, with a private chef or barbecue on request.",
    features: [
      ["Sunset Ceremonies", "Vows and pheras timed for golden hour."],
      ["Villas for the Family", "Private pool villas where the family can stay together."],
    ],
  },
  {
    slug: "uttarakhand-himalayan-wedding",
    title: "Uttarakhand Himalayan & Riverside Weddings",
    text: "Misty mountain views, forest resorts and peaceful riverside settings for a wedding that feels calm and unforgettable. Whether you're looking at wedding resorts in Jim Corbett, a quiet hill town like Ranikhet, or Dehradun, which is easy for guests to reach, Uttarakhand lets the family slow down and enjoy the setting instead of rushing between functions.",
    features: [
      ["Nature as the Decor", "Forests, hills and rivers do most of the styling for you."],
      ["Stays in the Hills", "Resort stays for family and friends, with time to unwind between functions."],
    ],
  },
];

const experienceCards = [
  { icon: Heart, title: "Planning, Start to Finish", text: "One team to talk to, from your first call to the last day. Tell us your ideas, and we'll help turn them into a plan, from dates and guest count to the schedule for each function." },
  { icon: UtensilsCrossed, title: "Food Your Guests Will Remember", text: "Menus planned around your family's tastes, your guests' preferences and the traditions you want to keep. Tell us the dishes that matter, the dietary needs in the family, and what has to be on the table." },
  { icon: Camera, title: "Settings Made for Photographs", text: "Mountains, forests, lakes and beaches give you beautiful backdrops without much decor. Some of the best pictures come from the quiet moments in between, so we help you leave room for them." },
  { icon: Users, title: "Comfortable Guests", text: "A wedding is a happy occasion for everyone. We help with stays and the small details, so your guests feel looked after and you don't have to keep checking." },
];

const planningSteps = [
  ["Tell us about your wedding", "Share your preferred dates, guest count and the feel you want."],
  ["We suggest a destination", "We'll be upfront about which location suits your plans, the season and your budget."],
  ["Shape the details together", "Plan the food, stays and small things that matter to you. We'll also go through destination wedding packages that fit your plans."],
  ["Enjoy your celebration", "Our team looks after the arrangements so you can enjoy the day."],
];

const inlineLinkClass = "text-[#1C1C1C] underline underline-offset-4 hover:text-[#B8941F]";

const Weddings = () => (
  <div className="bg-[#FAF9F6] text-[#1C1C1C]">
    <section className="wedding-banner relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-cover bg-center md:h-[550px] md:bg-fixed">
      <div className="absolute inset-0 bg-black/25" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Weddings at Vicoh</p>
        <h1 className="mb-6 font-serif text-5xl font-light md:text-7xl">Destination Weddings with Vicoh</h1>
        <p className="mx-auto max-w-2xl text-[20px] leading-7 text-white">Mountains, forests, lakes, rivers and beaches. Tell us what the two of you have in mind, and we'll help you find the right destination wedding venue in India.</p>
      </div>
    </section>

    <SectionDivider variant="bloom" />
    <Reveal as="section" variant="bloom" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">Get Married Where It Feels Like a Holiday</p>
        <h2 className="mb-6 mt-4 font-serif text-3xl md:text-5xl">Destination Weddings</h2>
        <div className="space-y-5 text-sm leading-8 text-[#666] md:text-base">
          <p>A wedding doesn't have to mean a banquet hall in your home city. Plenty of couples would rather get married somewhere that feels like a holiday, with the family around for a few days instead of a few hours.</p>
          <p>That's what a destination wedding gives you. The mehendi can happen on a lawn, the pheras at sunset, and the sangeet can run late without anyone watching the clock. Guests get time to actually enjoy each other, which is a big reason people remember these weddings for years.</p>
          <p>Vicoh Hotel &amp; Resorts plans destination weddings across India, from the lakes of Udaipur to the beaches of Goa and the hills and forests of Uttarakhand. If you're comparing destination wedding venues in India, it helps to start with the feeling you want and pick the place after. So we begin by listening, then suggest the destination that fits your guest list, your season and your style.</p>
        </div>
      </div>
    </Reveal>

    <SectionDivider variant="bloom" />
    <Reveal as="section" variant="bloom" className="px-6 pb-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionTitle subtitle="Pick the Setting That Feels Like You" title="Our Wedding Destinations" />
        <div className="mt-16 space-y-20">
          {weddingCopy.map((copy, index) => {
            const wedding = weddingsData.find((item) => item.slug === copy.slug);
            if (!wedding) return null;
            return (
              <Reveal key={wedding.id} variant="arch" delay={index * 0.12}>
                <Link to={`/weddings/${wedding.slug}`} className={`group grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
                  <div className={`relative overflow-hidden ${index % 2 !== 0 ? "lg:order-2" : ""}`}>
                    {wedding.heroImage ? <div className="h-[420px] md:h-[500px]"><img src={getOptimizedImageUrl(wedding.heroImage, 1200)} srcSet={getImageSrcSet(wedding.heroImage, [480, 768, 1200, 1600])} sizes="(min-width: 768px) 50vw, 100vw" alt={copy.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" decoding="async" loading="lazy" width={1200} height={800} /></div> : null}
                    <div className="absolute bottom-5 left-5 bg-white px-5 py-4"><div className="flex items-center gap-2 text-[#D4AF37]"><MapPin size={14} /><span className="text-[10px] font-semibold uppercase tracking-widest">{wedding.destination}</span></div></div>
                  </div>
                  <div className={index % 2 !== 0 ? "lg:order-1" : ""}>
                    <h3 className="mb-5 mt-3 font-serif text-3xl md:text-4xl">{copy.title}</h3>
                    <p className="mb-8 text-sm leading-7 text-[#666]">{copy.text}</p>
                    <ul className="mb-2 grid gap-5 sm:grid-cols-2">
                      {copy.features.map(([label, description]) => <li key={label} className="border-t border-[#E5DCC3] pt-4"><h4 className="mb-2 font-serif text-sm font-semibold">{label}</h4><p className="text-xs leading-relaxed text-[#777]">{description}</p></li>)}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Reveal>

    <SectionDivider variant="bloom" />
    <Reveal as="section" variant="bloom" className="bg-[#1C1C1C] px-6 py-24 text-white md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionTitle subtitle="The Little Things We Take Care Of" title="The Vicoh Wedding Experience" light />
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {experienceCards.map(({ icon: Icon, title, text }, index) => <Reveal key={title} variant="arch" delay={index * 0.12}><article className="h-full border border-white/10 p-7 transition-colors hover:border-[#D4AF37]/60"><Icon size={28} strokeWidth={1.3} className="mb-6 text-[#D4AF37]" /><h3 className="mb-3 font-serif text-xl">{title}</h3><p className="text-xs leading-6 text-white/60">{text}</p></article></Reveal>)}
        </div>
      </div>
    </Reveal>

    <SectionDivider variant="bloom" />
    <Reveal as="section" variant="bloom" className="px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionTitle title="How Planning a Wedding With Us Works" />
        <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {planningSteps.map(([title, text], index) => <Reveal key={title} variant="arch" delay={index * 0.08}><li className="flex h-full gap-5 border-t border-[#E5DCC3] pt-6"><span className="font-serif text-3xl text-[#D4AF37]">{index + 1}</span><div><h3 className="mb-3 font-serif text-xl">{title}</h3><p className="text-sm leading-7 text-[#666]">{text}</p></div></li></Reveal>)}
        </ol>
      </div>
    </Reveal>

    <SectionDivider variant="bloom" />
    <Reveal as="section" variant="bloom" className="px-6 py-24 text-center md:px-12">
      <div className="mx-auto max-w-3xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">Let's Plan Your Wedding Together</p>
        <h2 className="mb-6 mt-4 font-serif text-3xl md:text-5xl">Start Your Party</h2>
        <p className="mb-8 text-sm leading-7 text-[#666]">Tell us your dates, a rough guest count and the kind of wedding you have in mind, and we'll help you choose the destination. Would you rather talk it through? Call us on <a href="tel:+919310540905" className={inlineLinkClass}>{siteConfig.phone}</a> or <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer" className={inlineLinkClass}>WhatsApp us</a>.</p>
        <Link to="/contact" className="inline-flex items-center gap-3 bg-[#1C1C1C] px-8 py-4 text-xs uppercase tracking-widest text-white transition-colors hover:bg-[#D4AF37]">Plan Your Wedding<ArrowRight size={15} /></Link>
      </div>
    </Reveal>

    <SectionDivider variant="bloom" />
    <FAQSection eyebrow="Need Help?" title="Wedding FAQs" data={WeddingFaqData} />
  </div>
);

export default Weddings;
