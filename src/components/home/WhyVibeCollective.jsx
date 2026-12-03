import React from 'react';
import SectionTitle from '../SectionTitle';
import { BedDouble, UtensilsCrossed, Sparkles } from 'lucide-react';
import Reveal from '../Reveal';
import { Link } from 'react-router-dom';

const whyUsFeatures = [
  {
    icon: <BedDouble className="w-8 h-8 text-[#D4AF37]" />,
    title: "Comfortable Rooms",
    desc: "A clean bed, a quiet room and a place to put your feet up. We keep our rooms and villas well maintained, so you can unpack once and actually relax. Comfortable hotel rooms sound basic, but they're the part guests remember most."
  },
  {
    icon: <UtensilsCrossed className="w-8 h-8 text-[#D4AF37]" />,
    title: "Food Your Way",
    desc: "At our Goa villas you can ask for a private chef and cook up a plan with them, whether it's a family lunch or a late dinner. A barbecue evening by the pool can be added too. Just tell us when you book."
  },
  {
    icon: <Sparkles className="w-8 h-8 text-[#D4AF37]" />,
    title: "Easy Online Hotel Booking",
    desc: "Choose a destination, check your dates and book on the website. If something isn't clear, call us on +91 92667 30494 and a real person will help you sort it out."
  }
];

const WhyVibeCollective = () => {
  return (
    <Reveal as="section" variant="arch" className="py-20 text-[#1C1C1C] bg-[#FAF9F6] px-6 md:px-12 border-y border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          dark
          subtitle={null}
          title="Why Stay With Us"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
          {whyUsFeatures.map((feat, index) => (
            <Reveal
              key={index}
              variant="arch"
              delay={index * 0.12}
            >
            <Link to="/about-us" className="block text-center p-8 bg-[#FAF9F6] border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all duration-300">
              <div className="flex justify-center mb-6">
                {feat.icon}
              </div>

              <h3 className="text-xl font-serif text-black mb-4">
                {feat.title}
              </h3>

              <p className="text-sm text-black/70 leading-relaxed">
                {feat.desc}
              </p>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Reveal>
  );
};

export default WhyVibeCollective;
