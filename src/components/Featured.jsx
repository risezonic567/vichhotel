import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Star,
  ArrowRight,
  Wifi,
  Utensils,
  Waves,
  BedDouble,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import { getImageSrcSet, getOptimizedImageUrl } from "../utils/cloudinaryImage";
import Reveal from "./Reveal";
import { themeFor } from "../config/sectionThemes";

export default function FeaturedHotel({ hotel, homePage = false, copy }) {

  if (!hotel) return null;

  return (
    <Reveal as="section" variant={themeFor("Featured Hotel")} className="bg-[#FAF9F6] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <SectionTitle
          subtitle={copy?.eyebrow || (homePage ? "Featured Property" : "Featured Hotel")}
          title={copy?.title || "A Mountain Escape Worth the Journey"}
        />

        {/* Hotel Card */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 bg-white overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.06)]">

          {/* Image */}
          <div className="relative h-[420px] md:h-[520px] lg:h-[600px] overflow-hidden group">

            <img
              src={getOptimizedImageUrl(hotel.heroImage, 1400)}
              srcSet={getImageSrcSet(hotel.heroImage, [768, 1200, 1400])}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt={hotel.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy" decoding="async" width={1200} height={800} />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            {/* Featured Badge */}
            <div className="absolute top-6 left-6">
              <span className="bg-[#D4AF37] text-white px-5 py-2 text-[10px] uppercase tracking-[0.25em]">
                {copy?.badge || "Featured Property"}
              </span>
            </div>

            {/* Image Content */}
            <div className="absolute bottom-8 left-7 md:left-9 text-white">

              {!copy && <p className="text-[10px] uppercase tracking-[0.3em] mb-2">
                {homePage ? "Manali, Himachal Pradesh" : "Vibe Collective Hospitality"}
              </p>}

              {!copy && <h3 className="text-3xl md:text-4xl font-serif">
                {homePage ? "Sparklyn View, Manali" : hotel.name}
              </h3>}

            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">

            {/* Location */}
            {!copy && <div className="flex items-center gap-2 text-[#666] text-xs uppercase tracking-wider">
              <MapPin
                size={16}
                strokeWidth={1.5}
                className="text-[#D4AF37]"
              />

              <span>{homePage ? "Manali, Himachal Pradesh" : hotel.location}</span>
            </div>}

            {/* Hotel Name */}
            {!copy && <h3 className="mt-5 text-4xl md:text-5xl font-serif text-[#1C1C1C] leading-[1.1]">
              {homePage ? "Sparklyn View, Manali" : hotel.name}
            </h3>}

            {/* Category */}
            {!copy && <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              {homePage ? "Mountain Retreat" : hotel.category}
            </p>}

            {copy ? null : homePage ? null : <div className="flex items-center gap-3 mt-6">
              <div className="flex gap-1">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={14} className="fill-[#D4AF37] text-[#D4AF37]" />)}</div>
              <span className="text-xs text-[#555]">{hotel.rating}</span>
              <span className="text-xs text-[#777]">{hotel.reviews}+ Reviews</span>
            </div>}

            {/* Description */}
            <p className="mt-7 text-sm text-[#555] leading-7">
              {copy?.description || (homePage ? "Sparklyn View is a quiet hotel in Manali with warm wooden interiors and centrally heated rooms, which you'll appreciate once the evening cold sets in. Each room has its own balcony. Sit out with a cup of tea and you get the valley below and the snow peaks beyond. It suits couples, families, and anyone who wants a few slow days in the hills." : hotel.shortDescription)}
            </p>

            {/* Hotel Details */}
            {copy ? (
              <p className="mt-8 border-y border-[#E5E5E5] py-7 text-sm leading-relaxed text-[#555]">{copy.highlights}</p>
            ) : <div className="grid grid-cols-2 gap-y-5 mt-8 py-7 border-y border-[#E5E5E5]">

              <div className="flex items-center gap-3">
                <BedDouble
                  size={17}
                  strokeWidth={1.5}
                  className="text-[#D4AF37]"
                />

                <span className="text-xs text-[#555]">
                  {homePage ? "17 Keys / Rooms" : hotel.rooms}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Wifi
                  size={17}
                  strokeWidth={1.5}
                  className="text-[#D4AF37]"
                />

                <span className="text-xs text-[#555]">
                  Complimentary Wi-Fi
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Utensils
                  size={17}
                  strokeWidth={1.5}
                  className="text-[#D4AF37]"
                />

                <span className="text-xs text-[#555]">
                  Fine Dining
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Waves
                  size={17}
                  strokeWidth={1.5}
                  className="text-[#D4AF37]"
                />

                <span className="text-xs text-[#555]">
                  Swimming Pool
                </span>
              </div>

            </div>}

            <div className={`mt-8 flex flex-col sm:flex-row sm:items-center ${homePage ? "justify-end" : "justify-between"} gap-6`}>

              {!homePage && <div>
                {!copy && <p className="text-[10px] uppercase tracking-[0.2em] text-[#777]">Starting From</p>}
                {copy ? <div className="mt-1 text-lg font-serif text-[#1C1C1C]">{copy.price}</div> : <div className="mt-1"><span className="text-3xl font-serif text-[#1C1C1C]">{hotel.currency}{hotel.price.toLocaleString("en-IN")}</span><span className="text-xs text-[#777] ml-2">/ night</span></div>}
              </div>}

              <Link
                to={`/our-hotels/${hotel.slug}`}
                className="group inline-flex items-center justify-center gap-3 bg-[#1C1C1C] text-white px-7 py-4 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#D4AF37]"
              >
                {copy?.buttonText || "Explore Hotel"}

                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

            </div>

          </div>
        </div>
      </div>
    </Reveal>
  );
}
