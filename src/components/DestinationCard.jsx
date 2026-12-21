import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getCloudinaryImageUrl } from "../utils/cloudinaryImage";

const FALLBACK_IMAGE = "/images/Banner/Vicoh Our hotel banner.webp";

export default function DestinationCard({ destination, countInBrackets = false, titleCaseCount = false }) {
  const image =
    destination.heroImage ||
    destination.hotels?.find((hotel) => hotel.heroImage)?.heroImage ||
    FALLBACK_IMAGE;

  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className="group flex h-full flex-col overflow-hidden border border-[#E5DCC3] bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
    >
      <div className="h-64 overflow-hidden">
        <img
          src={getCloudinaryImageUrl(image, 900)}
          alt={destination.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
          width={1200}
          height={800}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="font-serif text-2xl text-[#1C1C1C]">{destination.name}</h3>
          <span className="shrink-0 text-xs uppercase tracking-wider text-[#D4AF37]">
            {countInBrackets ? `(${destination.hotelCount} ${destination.hotelCount === 1 ? (titleCaseCount ? "Hotel" : "hotel") : (titleCaseCount ? "Hotels" : "hotels")})` : `${destination.hotelCount} ${destination.hotelCount === 1 ? "Hotel" : "Hotels"}`}
          </span>
        </div>
        <p className="mb-6 flex-1 text-sm leading-relaxed text-[#1C1C1C]/70">
          {destination.shortDescription || `Explore Vicoh stays in ${destination.name}.`}
        </p>
        <span className="inline-flex items-center gap-2 self-start bg-[#1C1C1C] px-5 py-3 text-xs font-medium uppercase tracking-widest text-white transition-colors group-hover:bg-[#D4AF37]">
          Explore
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
