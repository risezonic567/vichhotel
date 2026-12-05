import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Calendar,
  Users,
  Search,
  Building2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import SectionTitle from '../components/SectionTitle';
import WhyVibeCollective from '../components/home/WhyVibeCollective';
import Testimonials from '../components/home/Testimonials';
import LocationMap from '../components/home/LocationMap';

import { weddingsData, galleryData, ourHotelsData } from '../data/hospitalityData';
import FeaturedHotel from '../components/Featured';
import DiningExperience from '../components/DiningExperience';
import { getCloudinaryImageUrl } from '../utils/cloudinaryImage';
import FAQSection from '../components/FAQSection';
import { HomeFaqData } from '../data/faqData';
import SectionDivider from '../components/SectionDivider';
import { getDestinations } from '../utils/slug';

// Framer Motion Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function Home() {
  const navigate = useNavigate();

  // Dropdown States
  const [isGuestOpen, setIsGuestOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [showAllGallery, setShowAllGallery] = useState(false);
  const [activeTab, setActiveTab] = useState('Hotel');

  // Form State
  const [formData, setFormData] = useState({
    destination: '',
    checkIn: null,
    checkOut: null,
    adults: 2,
    children: 0,
    rooms: 1,
  });

  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Component Refs for Outside Click Handling
  const calendarRef = useRef(null);
  const guestDropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setIsCalendarOpen(false);
      }
      if (guestDropdownRef.current && !guestDropdownRef.current.contains(event.target)) {
        setIsGuestOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatDate = (date) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isTodayOrFuture = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(date);
    target.setHours(0, 0, 0, 0);
    return target >= today;
  };

  const handleDateClick = (date) => {
    if (!isTodayOrFuture(date)) return;

    if (!formData.checkIn || (formData.checkIn && formData.checkOut)) {
      setFormData((prev) => ({ ...prev, checkIn: date, checkOut: null }));
    } else if (date < formData.checkIn) {
      setFormData((prev) => ({ ...prev, checkIn: date, checkOut: null }));
    } else {
      setFormData((prev) => ({ ...prev, checkOut: date }));
      setIsCalendarOpen(false);
    }
  };

  const renderCalendarMonth = (year, month) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthName = new Date(year, month).toLocaleString('en-US', {
      month: 'long',
      year: 'numeric',
    });

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-9 w-9 sm:h-8 sm:w-8" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const disabled = !isTodayOrFuture(date);

      const isCheckIn = formData.checkIn && date.getTime() === formData.checkIn.getTime();
      const isCheckOut = formData.checkOut && date.getTime() === formData.checkOut.getTime();
      const isInRange =
        formData.checkIn &&
        formData.checkOut &&
        date > formData.checkIn &&
        date < formData.checkOut;

      let btnStyle = 'hover:bg-[#D4AF37]/20 text-gray-800';
      if (disabled) {
        btnStyle = 'text-gray-300 cursor-not-allowed hover:bg-transparent';
      } else if (isCheckIn || isCheckOut) {
        btnStyle = 'bg-[#D4AF37] text-white font-bold rounded-full shadow-md';
      } else if (isInRange) {
        btnStyle = 'bg-[#D4AF37]/25 text-gray-900 rounded-none';
      }

      days.push(
        <button
          key={day}
          type="button"
          disabled={disabled}
          onClick={() => handleDateClick(date)}
          className={`h-9 w-9 sm:h-8 sm:w-8 text-xs flex items-center justify-center transition-all ${btnStyle}`}
        >
          {day}
        </button>
      );
    }

    return (
      <div className="p-2 sm:p-3 w-full max-w-[320px] sm:w-64 mx-auto">
        <div className="text-center font-serif text-sm font-semibold text-gray-800 mb-2">
          {monthName}
        </div>
        <div className="grid grid-cols-7 text-center text-[11px] sm:text-[10px] font-bold text-gray-400 mb-1">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1 place-items-center">{days}</div>
      </div>
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const searchParams = new URLSearchParams();
    const formatQueryDate = (date) => {
      if (!date) return '';
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    if (formData.checkIn) searchParams.set('checkin', formatQueryDate(formData.checkIn));
    if (formData.checkOut) searchParams.set('checkout', formatQueryDate(formData.checkOut));
    if (formData.adults != null) searchParams.set('adults', String(formData.adults));
    if (formData.children != null) searchParams.set('children', String(formData.children));
    if (formData.rooms != null) searchParams.set('rooms', String(formData.rooms));

    const query = searchParams.toString();
    navigate(`/destinations/${formData.destination}${query ? `?${query}` : ''}`);
  };

  const destinations = getDestinations().sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
  );

  const featuredHotel = ourHotelsData.find(
    (hotel) => hotel.slug === "sparklyn-view-manali"
  );
  const homePropertyCopy = [
    { slug: 'cielorra-villas-goa', name: 'Cielorra Heritage Villa', location: 'Anjuna, North Goa', description: "This villa is a 130-year-old Portuguese-style home, so it has more character than a typical holiday rental. Three bedrooms, a private pool and room for up to 6 guests. Good for families, or for friends who'd like a house to themselves instead of a hotel corridor.", price: '18,000' },
    { slug: 'cielorra-villas-assagao', name: 'Cielorra Villas \u2013 Assagao', location: 'Assagao, North Goa', description: "A peaceful 3-bedroom villa with a private pool, in one of the most sought-after parts of North Goa. Anjuna, Calangute and Candolim are a short drive away, so you can go out for the day and come back to your own quiet corner. Sleeps up to 6 guests.", price: '17,000' },
    { slug: 'onyxx-nature-resort', name: 'Onyxx Nature Resort', location: 'Choii, Ramnagar, Uttarakhand', description: 'A 6-acre resort with open green space around it. It has 54 suites and pool villas, and a multi-cuisine restaurant on site. A sensible base for a Jim Corbett trip, and large enough for a family gathering, a wedding or a team offsite.', price: '7,500' },
  ].map((copy) => ({ ...ourHotelsData.find((hotel) => hotel.slug === copy.slug), ...copy }));
  const homeWeddingCopy = [
    { title: 'Udaipur Destination Wedding', destination: 'Udaipur', shortDesc: 'Udaipur is already a wedding city, with lakes, palaces and candlelit ghats. We help you plan around that setting so the ceremony feels royal without feeling over-staged.' },
    { title: 'Goa Luxury Beachfront Nuptials', destination: 'Goa', shortDesc: "Vows at golden hour, bohemian decor, and a celebration that spills onto the sand. Goa weddings work best when they feel relaxed, and that's how we plan them." },
    { title: 'Uttarakhand Himalayan & Riverside Weddings', destination: 'Uttarakhand', shortDesc: "Misty mountains, forest surroundings and a river close by. It's a calm setting for a wedding where guests can breathe, talk and enjoy it." },
  ];

  return (
    <div className="bg-[#FAF9F6] overflow-x-clip">
      {/* Hero Section */}
      <section className="relative h-auto min-h-[600px] lg:h-[600px] flex items-end pb-12 lg:pb-16 justify-center">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/Sunset Infinity Pool Retreat (1).png"

            sizes="100vw"
            alt=""
            fetchPriority="high"
            loading="eager"
            width={1600}
            height={500}
            decoding="async"
            className="w-full h-full object-cover filter brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/70 via-[#1C1C1C]/20 to-black/20" />
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6">
          <div className="w-full">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white font-semibold mb-6 drop-shadow-md">
              Hotels and Resorts in India by VICOH
            </h1>

            <p className="text-md sm:text-base mb-3 text-white/90 max-w-2xl drop-shadow-md">
              Hill views in Manali, private pool villas in Goa, a nature resort near Jim Corbett. Pick the kind of holiday you want and book it online in a few minutes.
            </p>

            <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar mb-0 max-w-max">
              {[{ name: 'Hotel', icon: Building2 }].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.name;
                return (
                  <button
                    key={tab.name}
                    type="button"
                    onClick={() => setActiveTab(tab.name)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg text-xs sm:text-sm font-medium transition-all duration-300 ${isActive
                      ? 'bg-white/95 text-[#D4AF37] shadow-lg backdrop-blur-md font-semibold'
                      : 'bg-black/40 text-white/80 hover:bg-black/60 hover:text-white backdrop-blur-sm'
                      }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative bg-white/90 backdrop-blur-md rounded-b-md rounded-tr-md border border-[#D4AF37]/30 shadow-2xl p-4 sm:p-6 lg:p-4">
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-0 lg:divide-x lg:divide-gray-300/60 items-center"
              >
                <div className="lg:col-span-4 px-3 h-12 flex flex-col justify-center">
                  <label className="text-[11px] font-semibold tracking-wider uppercase text-[#D4AF37] mb-0.5 flex items-center gap-1.5 leading-none">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Destination
                  </label>
                  <select
                    name="destination"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    required
                    className={`w-full bg-transparent ${formData.destination ? 'text-gray-900' : 'text-gray-400'} font-serif text-sm sm:text-base border-none p-0 leading-tight cursor-pointer focus:outline-none`}
                  >
                    <option value="" disabled>Select Destination</option>
                    {destinations.map((destination) => (
                      <option key={destination.slug} value={destination.slug}>
                        {destination.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div
                  className="lg:col-span-4 px-3 h-12 flex flex-col justify-center relative cursor-pointer"
                  onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                >
                  <label className="text-[11px] font-semibold tracking-wider uppercase text-[#D4AF37] mb-0.5 flex items-center gap-1.5 leading-none">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Check in - Check out
                  </label>
                  <div className="text-sm sm:text-base font-serif text-gray-900 leading-tight">
                    {formData.checkIn ? (
                      <span>
                        {formatDate(formData.checkIn)}
                        {formData.checkOut ? ` - ${formatDate(formData.checkOut)}` : ' - Select Check-out'}
                      </span>
                    ) : (
                      <span className="text-gray-400">Select Dates</span>
                    )}
                  </div>

                  {/* Calendar Dropdown Animation */}
                  <AnimatePresence>
                    {isCalendarOpen && (
                      <motion.div
                        ref={calendarRef}
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-3 bg-white rounded-xl shadow-2xl border border-[#D4AF37]/20 z-[100] w-[min(320px,calc(100vw-2rem))] sm:w-[min(520px,calc(100vw-2rem))]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-between px-4 pt-4">
                          <button
                            type="button"
                            onClick={() =>
                              setCurrentMonth(
                                new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
                              )
                            }
                            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setCurrentMonth(
                                new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
                              )
                            }
                            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-center">
                          {renderCalendarMonth(
                            currentMonth.getFullYear(),
                            currentMonth.getMonth()
                          )}

                          <div className="hidden sm:block">
                            {renderCalendarMonth(
                              currentMonth.getFullYear(),
                              currentMonth.getMonth() + 1
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="lg:col-span-2 px-3 h-12 flex flex-col justify-center relative" ref={guestDropdownRef}>
                  <label className="text-[11px] font-semibold tracking-wider uppercase text-[#D4AF37] mb-0.5 flex items-center gap-1.5 leading-none">
                    <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Guests &amp; Rooms
                  </label>

                  <button
                    type="button"
                    onClick={() => setIsGuestOpen(!isGuestOpen)}
                    className="w-full text-left cursor-pointer bg-transparent text-gray-900 font-serif text-sm leading-tight truncate"
                  >
                    {formData.adults} Adults · {formData.children} Children · {formData.rooms} Room
                    {formData.rooms > 1 ? 's' : ''}
                  </button>

                  {/* Guest Dropdown Animation */}
                  <AnimatePresence>
                    {isGuestOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-3 w-[min(280px,calc(100vw-2rem))] bg-white rounded-xl shadow-2xl border border-[#D4AF37]/20 p-5 z-50"
                      >
                        <div className="flex items-center justify-between py-3 border-b border-gray-100">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Adults</p>
                            <p className="text-[11px] text-gray-400">Age 13+</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setFormData({
                                  ...formData,
                                  adults: Math.max(1, formData.adults - 1),
                                })
                              }
                              className="w-8 h-8 rounded-full cursor-pointer border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
                            >
                              −
                            </button>
                            <span className="w-5 text-center text-sm font-medium">{formData.adults}</span>
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, adults: formData.adults + 1 })}
                              className="w-8 h-8 rounded-full cursor-pointer border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between py-3 border-b border-gray-100">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Children</p>
                            <p className="text-[11px] text-gray-400">Age 0–12</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setFormData({
                                  ...formData,
                                  children: Math.max(0, formData.children - 1),
                                })
                              }
                              className="w-8 h-8 rounded-full cursor-pointer border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
                            >
                              −
                            </button>
                            <span className="w-5 text-center text-sm font-medium">{formData.children}</span>
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, children: formData.children + 1 })}
                              className="w-8 h-8 rounded-full cursor-pointer border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between py-3">
                          <div>
                            <p className="text-sm font-medium text-gray-900">Rooms</p>
                            <p className="text-[11px] text-gray-400">Number of rooms</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                setFormData({
                                  ...formData,
                                  rooms: Math.max(1, formData.rooms - 1),
                                })
                              }
                              className="w-8 h-8 rounded-full border cursor-pointer border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
                            >
                              −
                            </button>
                            <span className="w-5 text-center text-sm font-medium">{formData.rooms}</span>
                            <button
                              type="button"
                              onClick={() => setFormData({ ...formData, rooms: formData.rooms + 1 })}
                              className="w-8 h-8 rounded-full cursor-pointer border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() => setIsGuestOpen(false)}
                          className="w-full mt-3 py-2.5 bg-[#D4AF37] text-gray-900 text-xs font-semibold uppercase tracking-widest rounded hover:bg-[#C5A028] transition"
                        >
                          Done
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="lg:col-span-2 px-2 h-12 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full h-full bg-[#D4AF37] hover:bg-[#C5A028] text-gray-950 font-semibold tracking-widest text-xs uppercase rounded transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <Search className="w-4 h-4 transition-transform group-hover:scale-110" />
                    <span>Search</span>
                  </motion.button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider variant="arch" />

      {/* Welcome Section */}
      {/* TODO: client verify homepage property and location claims in this welcome copy. */}
      <section className="py-10 px-4 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
          className="max-w-5xl mx-auto text-center"
        >
          <SectionTitle subtitle="WELCOME TO VICOH" title="Stays Made for Slowing Down" />

          <p className="text-slate-600 mt-5 leading-relaxed max-w-4xl mx-auto">
            Most of us don't need a packed itinerary. We need a few days where nobody is rushing us. That's the idea behind VICOH Hotel & Resorts.
          </p>
          <p className="text-slate-600 mt-4 leading-relaxed max-w-4xl mx-auto">
            We run hotels and resorts in India across very different places: the mountains of Manali, the beach villages of North Goa, the forests around Jim Corbett National Park, and the old cities of Jaipur and Udaipur. The rooms are comfortable, the staff are easy to talk to, and booking doesn't take a long form or three phone calls. Choose a destination, pick your dates, and our team handles the rest.
          </p>

          <motion.button
            whileHover={{ x: 5 }}
            onClick={() => navigate(`/about-us`)}
            className="text-sm uppercase tracking-widest text-[#1C1C1C] font-semibold cursor-pointer border-b border-[#1C1C1C] mt-6 text-center mx-auto flex items-center pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
          >
            Our Story {'\u2192'}
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mt-10 flex justify-center"
        >
          <img
            src="https://res.cloudinary.com/vax63czu/image/upload/v1790580914/room6.jpg"
            alt="A guest room at Sparklyn View, Manali"
            className="w-full max-w-4xl h-[300px] md:h-[400px] object-cover rounded-2xl shadow-lg transition-transform duration-500 hover:scale-[1.02]" decoding="async" loading="lazy" width={1200} height={800} />
        </motion.div>
      </section>

      <SectionDivider variant="arch" />
      <WhyVibeCollective />

      <SectionDivider variant="arch" />
      <FeaturedHotel hotel={featuredHotel} homePage />

      {/* Our Hotels Grid */}
      <SectionDivider variant="doors" />
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <SectionTitle subtitle="OUR PROPERTIES" title="Hotels & Villas Across India" paragraph="Wildlife trips, beach holidays and mountain breaks. Find a stay in the destination you love, with the comfort you'd expect from premium hotels in India." />
        </motion.div>

        <motion.div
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
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseHover: true }}
            loop={ourHotelsData.slice(1, 4).length > 3}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-12"
          >
            {homePropertyCopy.map((hotel) => (
              <SwiperSlide key={hotel.id} className="!h-auto">
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  className="group h-full bg-white border border-[#E5DCC3] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img
                      src={getCloudinaryImageUrl(hotel.heroImage, 900)}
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
                      <div className="text-right">
                        <p className="font-serif text-lg text-[#1C1C1C]">
                          From &#8377;{hotel.price} / night
                        </p>
                      </div>
                    </div>

                    <Link
                      to={`/our-hotels/${hotel.slug}`}
                      className="text-xs uppercase tracking-widest text-[#1C1C1C] font-semibold cursor-pointer border-b border-[#1C1C1C] pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors inline-block"
                    >
                      Discover Hotel {'\u2192'}
                    </Link>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </section>

      {/* <SectionDivider variant="doors" /> */}
      <SectionDivider variant="cloche" />

      <DiningExperience homePage />
      <SectionDivider variant="bloom" />

      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <SectionTitle subtitle="WEDDINGS & CONFERENCES" title="Celebrations and Meetings, All in One Place" paragraph="A wedding and a conference are very different events, but both need the same things: a good venue, a team that plans ahead, and people who stay calm on the day. VICOH hosts both across our destinations, with one team looking after setup, food and guest comfort." />

        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
        >
          {weddingsData.slice(0, 3).map((sourceWedding, weddingIndex) => {
            const wedding = { ...sourceWedding, ...homeWeddingCopy[weddingIndex] };
            return (
              <motion.div
                key={wedding.id}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="group bg-white border border-[#E5DCC3] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={wedding.heroImage}
                    alt={wedding.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" decoding="async" loading="lazy" width={1200} height={800} />
                </div>
                <div className="p-6">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold block mb-1">
                    {wedding.destination}
                  </span>
                  <h3 className="text-lg font-serif text-[#1C1C1C] mb-3">{wedding.title}</h3>
                  <p className="text-xs text-[#555] leading-relaxed mb-6 line-clamp-2">
                    {wedding.shortDesc}
                  </p>
                  <Link
                    to={`/weddings/${wedding.slug}`}
                    className="text-xs uppercase tracking-widest text-[#1C1C1C] cursor-pointer font-semibold border-b border-[#1C1C1C] pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors inline-block"
                  >
                    Explore Package {'\u2192'}
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Gallery Section */}
      <SectionDivider variant="bloom" />
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={fadeInUp}
        >
          <SectionTitle subtitle="VISUAL STORYTELLING" title="A Glimpse Into Luxury" paragraph="Rooms, balconies, wedding decor and evening lights. A small look at what a stay with VICOH feels like." />
        </motion.div>

        <motion.div
          layout
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12"
        >
          <AnimatePresence>
            {(showAllGallery ? galleryData : galleryData.slice(0, 6)).map((img, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={img.url || idx}
                className="group relative h-72 overflow-hidden shadow-md cursor-pointer"
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" decoding="async" loading="lazy" width={1200} height={800} />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                    {img.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {galleryData.length > 6 && (
          <div className="flex justify-center mt-12">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => setShowAllGallery(!showAllGallery)}
              className="px-8 py-3 border border-[#D4AF37] cursor-pointer text-[#1C1C1C] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#D4AF37] transition-all duration-300"
            >
              {showAllGallery ? 'Show Less' : 'Show More'}
            </motion.button>
          </div>
        )}
      </section>

      <SectionDivider variant="arch" />
      <Testimonials />

      <SectionDivider variant="arch" />
      <FAQSection subtitle={null} title='Hotel FAQs' data={HomeFaqData} />

      <SectionDivider variant="arch" />
      <LocationMap />
    </div>
  );
}
