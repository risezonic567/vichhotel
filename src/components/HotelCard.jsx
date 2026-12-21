import { ArrowRight, BedDouble, MapPin, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { getImageSrcSet, getOptimizedImageUrl } from "../utils/cloudinaryImage";

const FALLBACK_IMAGE = "/images/Banner/Vicoh Our hotel banner.webp";

export default function HotelCard({ hotel, shortDescription = hotel.shortDescription, descriptions = [], detailDescription, fullDescription = false, tag = hotel.category, location = hotel.location, onEnquire, priceLabel = "Starting from", accommodationLabel = "Accommodation", roomText = hotel.rooms }) {
  const hasAccommodation = Boolean(hotel.rooms);
  const experienceCount = hotel.dining?.length || 0;
  const hasExperiences = experienceCount > 0;
  const hasRating = Number(hotel.rating) > 0 && Number(hotel.reviews) > 0;
  const hasPrice = Number(hotel.price) > 0;
  const rawCardDescription = shortDescription || descriptions[0] || hotel.shortDescription || '';
  const cardDescription = fullDescription ? rawCardDescription : rawCardDescription.match(/^[\s\S]*?[.!?](?=\s|$)/)?.[0] || rawCardDescription;

  return (
    <div className="group flex h-full flex-col overflow-hidden border border-[#E5DCC3] bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
      <div className="relative h-[180px] overflow-hidden sm:h-[190px]">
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

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-1 flex-col">
          {location && (
            <div className="mb-1 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
                {location}
              </span>
            </div>
          )}

          <h3 className="mb-3 font-serif text-xl text-[#1C1C1C]">{hotel.name}</h3>
          {(hasAccommodation || hasExperiences) && (
            <div className="mb-3 grid grid-cols-2 gap-2">
              {hasAccommodation && (
                <div className="flex h-[68px] min-w-0 flex-col justify-center border border-[#E5DCC3] p-2">
                  <p className="flex min-w-0 items-center gap-1 text-[10px] uppercase tracking-wide text-[#1C1C1C]/50">
                    <BedDouble className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                    {accommodationLabel}
                  </p>
                  <p className="mt-1 truncate text-xs font-medium text-[#1C1C1C]">{roomText}</p>
                </div>
              )}
              {hasExperiences && (
                <div className="flex h-[68px] min-w-0 flex-col justify-center border border-[#E5DCC3] p-2">
                  <p className="flex min-w-0 items-center gap-1 text-[10px] uppercase tracking-wide text-[#1C1C1C]/50">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                    Experiences
                  </p>
                  <p className="mt-1 truncate text-xs font-medium text-[#1C1C1C]">{experienceCount}</p>
                </div>
              )}
            </div>
          )}

          <div className="mb-3 flex min-h-[42px] items-center justify-between gap-2">
            {hasRating ? (
              <div className="flex min-w-0 items-center gap-1.5">
                <div className="flex shrink-0 items-center gap-1 bg-[#1C1C1C] px-2 py-1 text-white">
                  <Star className="h-3 w-3 fill-[#D4AF37] text-[#D4AF37]" />
                  <span className="text-xs font-semibold">{hotel.rating}</span>
                </div>
                <span className="truncate text-[11px] text-[#1C1C1C]/60">{hotel.reviews} reviews</span>
              </div>
            ) : <span aria-hidden="true" className="min-w-0 flex-1" />}
            {hasPrice && (
              <div className="shrink-0 text-right">
                <p className="text-[10px] uppercase tracking-wider text-[#1C1C1C]/50">{priceLabel}</p>
                <p className="font-serif text-base font-medium text-[#1C1C1C]">
                  {hotel.currency}{Number(hotel.price).toLocaleString("en-IN")}
                  <span className="font-sans text-[10px] font-normal text-[#1C1C1C]/60"> / night</span>
                </p>
              </div>
            )}
          </div>

          {cardDescription && <p className={`mb-3 max-w-full text-sm leading-[1.6] text-[#1C1C1C]/70 ${fullDescription ? "" : "line-clamp-1 text-ellipsis"}`}>{cardDescription}</p>}
          {detailDescription && <p className="mb-3 text-sm leading-7 text-[#1C1C1C]/70">{detailDescription}</p>}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <Link
            to={`/our-hotels/${hotel.slug}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#1C1C1C] px-3 py-2 text-[11px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#D4AF37]"
          >
            Discover Hotel
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          {onEnquire ? <button type="button" onClick={onEnquire} className="whitespace-nowrap border border-[#1C1C1C]/30 px-3 py-2 text-[11px] font-medium uppercase tracking-wider text-[#1C1C1C] transition-colors hover:border-[#1C1C1C] hover:bg-[#1C1C1C]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8941F]">Enquire</button> : <Link
            to="/contact"
            className="whitespace-nowrap border border-[#1C1C1C]/30 px-3 py-2 text-[11px] font-medium uppercase tracking-wider text-[#1C1C1C] transition-colors hover:border-[#1C1C1C] hover:bg-[#1C1C1C]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8941F]"
          >
            Enquire
          </Link>}
        </div>
      </div>
    </div>
  );
}
