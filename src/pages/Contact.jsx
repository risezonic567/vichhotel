import React, { useState } from 'react';
import { Building2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SectionDivider from '../components/SectionDivider';
import EnquiryForm from '../components/EnquiryForm';
import { siteConfig } from '../data/siteConfig';
import { getDestinations } from '../utils/slug';

const destinationDescriptions = {
  manali: 'Snow on the peaks, pine forests outside the window and chai that tastes better in the cold.',
  goa: 'Beach mornings, long lunches and evenings with nowhere to be. Good for families and friend groups alike.',
  corbett: 'Jungle safaris, river walks and nights so quiet you\'ll hear the forest. A proper break from city noise.',
  jaipur: 'Forts, bazaars, dal baati and the kind of evening light that makes the whole city glow pink.',
  udaipur: 'Lakeside sunsets, old havelis and narrow lanes made for slow walks. Easily one of India\'s most romantic cities.',
  delhi: 'Old monuments, new cafés, street food in every lane. Easy for business trips and quick city breaks.',
  dehradun: 'Calm, green and close to the hills. A handy base for Mussoorie and day trips up the mountains.',
  ranikhet: 'Pine air, open Himalayan views and hardly any crowds. Ideal when you want quiet, not a checklist.',
};

const places = getDestinations().filter((place) => destinationDescriptions[place.slug]);

const nextSteps = [
  'Someone from our team reads your message. A real person, not an auto-reply.',
  'We call or message you back, usually the same day.',
  'We talk through dates, the place and what you need, then hold the rooms for you.',
];

const Contact = () => {
  const [enquiryType, setEnquiryType] = useState('');
  const [formVersion, setFormVersion] = useState(0);

  const scrollToEnquiry = () => {
    setEnquiryType('A wedding');
    setFormVersion((version) => version + 1);
    document.getElementById('contact-enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#FAF9F6] text-[#1C1C1C]">
      <section className="contact-banner relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-cover bg-center px-6 py-20 text-center text-white md:h-[550px]">
        <div className="absolute inset-0 bg-black/40" />
        <Reveal variant="arch" className="relative z-10">
          <div className="mx-auto max-w-4xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#D4AF37]">Get in Touch</p>
            <h1 className="font-serif text-4xl font-light leading-tight md:text-6xl">Contact VICOH Hotel &amp; Resorts</h1>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/90 md:text-base">Planning a stay, a wedding or a team trip? Tell us a little and we&apos;ll take it from there.</p>
          </div>
        </Reveal>
      </section>

      <SectionDivider variant="arch" />
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:py-24">
        <Reveal variant="arch">
          <div id="contact-enquiry" className="scroll-mt-28">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B8941F]">Send Us a Note</p>
            <h2 className="mb-4 font-serif text-3xl md:text-4xl">Room Booking Enquiry, Weddings or Something Else</h2>
            <p className="mb-8 text-sm leading-7 text-[#666]">Fill this in the way you&apos;d text a friend. Half-made plans are welcome. Most people who write to us haven&apos;t picked dates yet, and that&apos;s exactly where we help.</p>
            <EnquiryForm key={formVersion} initialEnquiryType={enquiryType} />
          </div>
        </Reveal>

        <Reveal variant="arch">
          <aside className="space-y-8">
            <div className="border border-[#E5DCC3] bg-white p-7 md:p-9">
              <h3 className="font-serif text-2xl">Easier to Talk?</h3>
              <p className="mt-3 text-sm leading-7 text-[#666]">Call or WhatsApp us on {siteConfig.phone}. Tell us your dates and how many of you are coming, and we&apos;ll check what&apos;s free right now.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="tel:+919310540905" className="inline-flex items-center gap-2 bg-[#1C1C1C] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#B8941F]"><Phone size={15} />Call</a>
                <a href="https://wa.me/919310540905" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-[#1C1C1C] px-5 py-3 text-xs font-semibold uppercase tracking-widest transition-colors hover:border-[#B8941F] hover:text-[#B8941F]"><MessageCircle size={15} />WhatsApp</a>
              </div>
            </div>
            <div className="border-t border-[#E5DCC3] pt-7">
              <h3 className="font-serif text-2xl">What Happens Next</h3>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((step, index) => <li key={step} className="flex gap-4 text-sm leading-6 text-[#666]"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D4AF37] text-xs font-semibold text-[#B8941F]">{index + 1}</span>{step}</li>)}
              </ol>
            </div>
          </aside>
        </Reveal>
      </section>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-3xl md:text-5xl">Vicoh Hotel Contact Details</h2>
          <p className="mt-4 text-sm text-[#666]">Prefer to write or drop by? Here&apos;s where to find us.</p>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            <div className="border border-[#E5DCC3] bg-white p-6"><Mail className="mb-4 text-[#B8941F]" size={20} /><h3 className="font-serif text-xl">Booking &amp; Enquiries</h3><a className="mt-2 inline-block text-sm text-[#666] underline underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div>
            <div className="border border-[#E5DCC3] bg-white p-6"><Phone className="mb-4 text-[#B8941F]" size={20} /><h3 className="font-serif text-xl">Phone / WhatsApp</h3><a className="mt-2 inline-block text-sm text-[#666] underline underline-offset-4" href="tel:+919310540905">{siteConfig.phone}</a></div>
            <div className="border border-[#E5DCC3] bg-white p-6"><Building2 className="mb-4 text-[#B8941F]" size={20} /><h3 className="font-serif text-xl">Office</h3><address className="mt-2 text-sm not-italic leading-6 text-[#666]">RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No. 3, Palam Dwarka Road, Delhi 110045</address></div>
          </div>
          <p className="mt-7 max-w-4xl text-sm leading-7 text-[#666]">For weddings and conferences, it helps to mention a rough guest count and month in your first message. Banquet halls and group room blocks fill up months ahead, especially between November and February, so the earlier we know, the more options you&apos;ll have.</p>
        </div>
      </Reveal>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#B8941F]">Find Your Kind of Place</p>
            <h2 className="font-serif text-3xl md:text-5xl">Our Destinations</h2>
            <p className="mt-4 text-sm text-[#666]">Not sure where to go yet? Here&apos;s a quick feel for each one.</p>
          </div>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {places.map((place) => {
              const image = place.heroImage || place.hotels?.find((hotel) => hotel.heroImage)?.heroImage;
              return <li key={place.slug} className="overflow-hidden border border-[#E5DCC3] bg-white">
                <Link to={`/destinations/${place.slug}`} className="group block h-full">
                  {image && <img src={image} alt={`${place.name} destination scenery`} className="h-44 w-full object-cover" loading="lazy" decoding="async" />}
                  <div className="p-5"><h3 className="font-serif text-xl transition-colors group-hover:text-[#D4AF37]">{place.name}</h3><p className="mt-2 text-sm leading-6 text-[#666]">{destinationDescriptions[place.slug]}</p></div>
                </Link>
              </li>;
            })}
          </ul>
        </div>
      </Reveal>

      <section className="bg-[#1C1C1C] px-6 py-16 text-center text-white md:px-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-3xl md:text-5xl">Planning a Wedding or Conference?</h2>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/80 md:text-base">From a 20-person team offsite to a 300-guest wedding, send us your wedding and conference enquiry with rough dates and numbers. We&apos;ll suggest the property, check halls and rooms, and share a plan you can actually work with.</p>
          <button type="button" onClick={scrollToEnquiry} className="mt-8 bg-[#D4AF37] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C1C1C] transition-colors hover:bg-white">Send an Enquiry</button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
