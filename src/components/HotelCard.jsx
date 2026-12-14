import { ArrowRight, BedDouble, MapPin, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { getImageSrcSet, getOptimizedImageUrl } from "../utils/cloudinaryImage";

const FALLBACK_IMAGE = "/images/Banner/Vicoh Our hotel banner.webp";

export default function HotelCard({ hotel, shortDescription = hotel.shortDescription, tag = hotel.category, location = hotel.location, onEnquire }) {
  const hasAccommodation = Boolean(hotel.rooms);
  const experienceCount = hotel.dining?.length || 0;
  const hasExperiences = experienceCount > 0;
  const hasRating = Number(hotel.rating) > 0 && Number(hotel.reviews) > 0;
  const hasPrice = Number(hotel.price) > 0;

  return (
    <div className="group flex h-full flex-col overflow-hidden border border-[#E5DCC3] bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
      <div className="relative h-72 overflow-hidden">
        <img
          src={getOptimizedImageUrl(hotel.heroImage || FALLBACK_IMAGE, 900)}
          srcSet={getImageSrcSet(hotel.heroImage || FALLBACK_IMAGE, [480, 768, 900, 1200])}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          alt={hotel.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
          width={1200}
          height={800}
        />
        {tag && (
          <div className="absolute left-4 top-4">
            <span className="bg-white/95 px-3 py-1.5 text-xs font-medium tracking-wide text-[#1C1C1C] shadow-sm">
              {tag}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {location && (
            <div className="mb-2 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                {location}
              </span>
            </div>
          )}

          <h3 className="mb-3 font-serif text-2xl text-[#1C1C1C]">{hotel.name}</h3>
          {shortDescription && (
            <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-[#1C1C1C]/70">
              {shortDescription}
            </p>
          )}

          {(hasAccommodation || hasExperiences) && (
            <div className="mb-6 grid grid-cols-2 gap-3">
              {hasAccommodation && (
                <div className="border border-[#E5DCC3] p-3">
                  <BedDouble className="mb-2 h-4 w-4 text-[#D4AF37]" />
                  <p className="text-xs uppercase tracking-wider text-[#1C1C1C]/50">
                    Accommodation
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1C1C1C]">{hotel.rooms}</p>
                </div>
              )}
              {hasExperiences && (
                <div className="border border-[#E5DCC3] p-3">
                  <Sparkles className="mb-2 h-4 w-4 text-[#D4AF37]" />
                  <p className="text-xs uppercase tracking-wider text-[#1C1C1C]/50">
                    Experiences
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1C1C1C]">{experienceCount}</p>
                </div>
              )}
            </div>
          )}

          {(hasRating || hasPrice) && (
            <div className="mb-6 flex items-center justify-between">
              {hasRating && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-[#1C1C1C] px-2.5 py-1 text-white">
                    <Star className="h-3 w-3 fill-[#D4AF37] text-[#D4AF37]" />
                    <span className="text-xs font-semibold">{hotel.rating}</span>
                  </div>
                  <span className="text-xs text-[#1C1C1C]/60">{hotel.reviews} reviews</span>
                </div>
              )}
              {hasPrice && (
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wider text-[#1C1C1C]/50">Starting from</p>
                  <p className="font-serif text-lg font-medium text-[#1C1C1C]">
                    {hotel.currency}{Number(hotel.price).toLocaleString("en-IN")}
                    <span className="font-sans text-xs font-normal text-[#1C1C1C]/60"> / night</span>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          <Link
            to={`/our-hotels/${hotel.slug}`}
            className="inline-flex items-center gap-2 bg-[#1C1C1C] px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#D4AF37]"
          >
            Discover Hotel
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          {onEnquire ? <button type="button" onClick={onEnquire} className="border border-[#1C1C1C]/30 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-[#1C1C1C] transition-colors hover:border-[#1C1C1C] hover:bg-[#1C1C1C]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8941F]">Enquire</button> : <Link
            to="/contact"
            className="border border-[#1C1C1C]/30 px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-[#1C1C1C] transition-colors hover:border-[#1C1C1C] hover:bg-[#1C1C1C]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8941F]"
          >
            Enquire
          </Link>}
        </div>
      </div>
    </div>
  );
}
