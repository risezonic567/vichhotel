import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { getDestinations } from '../utils/slug';

const destinations = getDestinations();

export default function WhereYouCanStayWithUs() {
  return (
    <Reveal
      as="section"
      variant="arch"
      className="bg-[#FAF9F6] px-6 py-20 md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Our Destinations"
          title="Where You Can Stay With Us"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination, index) => (
            <Reveal
              key={destination.name}
              variant="arch"
              delay={index * 0.06}
            >
              <Link
                to={`/destinations/${destination.slug}`}
                className="group flex h-full flex-col border border-[#D4AF37]/30 bg-[#FAF9F6] p-6 transition-colors hover:border-[#D4AF37] focus-visible:outline-[#D4AF37]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <MapPin
                    aria-hidden="true"
                    className="h-5 w-5 text-[#D4AF37]"
                  />
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 text-[#D4AF37] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
                <h3 className="mb-3 font-serif text-2xl text-[#1C1C1C]">
                  {destination.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#555]">
                  {destination.shortDescription || `Explore Vicoh stays in ${destination.name}.`}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
