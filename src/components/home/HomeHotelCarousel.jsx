import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { getImageSrcSet, getOptimizedImageUrl } from '../../utils/cloudinaryImage';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function HomeHotelCarousel({ hotels = [], SectionTitle }) {
  // Infinite loop tabhi jab slides kaafi hon, warna rewind (last ke baad wapas first)
  const canLoop = hotels.length >= 6;

  return (
    <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={fadeInUp}
      >
        <SectionTitle
          subtitle="OUR PROPERTIES"
          title="Hotels & Villas Across India"
          paragraph="Wildlife trips, beach holidays and mountain breaks. Find a stay in the destination you love, with the comfort you'd expect from premium hotels in India."
        />
      </m.div>

      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={containerVariants}
        className="mt-12 relative"
      >
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={32}
          slidesPerView={1}
          speed={350} // Pehle 700 tha — kam value = fast slide transition
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 1800, // Pehle 3500 tha — kam delay = jaldi next slide
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={canLoop}
          rewind={!canLoop}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!pb-12"
        >
          {hotels.map((hotel) => (
            <SwiperSlide key={hotel.slug} className="!h-auto">
              <m.div
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="group h-full bg-white border border-[#E5DCC3] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={getOptimizedImageUrl(hotel.heroImage, 900)}
                    srcSet={getImageSrcSet(hotel.heroImage, [480, 768, 900])}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={800}
                  />
                </div>

                <div className="p-6">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold block mb-1">
                    {hotel.location}
                  </span>
                  <h3 className="text-lg font-serif text-[#1C1C1C] mb-3">{hotel.name}</h3>
                  <p className="text-xs text-[#555] leading-relaxed mb-6 line-clamp-2">
                    {hotel.description}
                  </p>

                  <div className="flex items-center justify-between mb-6">
                    <p className="font-serif text-lg text-[#1C1C1C]">
                      From ₹{hotel.price} / night
                    </p>
                  </div>

                  <Link
                    to={`/our-hotels/${hotel.slug}`}
                    className="text-xs uppercase tracking-widest text-[#1C1C1C] font-semibold cursor-pointer border-b border-[#1C1C1C] pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors inline-block"
                  >
                    Discover Hotel {'\u2192'}
                  </Link>
                </div>
              </m.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </m.div>
    </section>
  );
}