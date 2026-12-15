import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';

import Navbar from './components/Navbar';

import Footer from './components/Footer';

import ScrollToTop from './components/ScrollToTop';

import Seo from './components/Seo';
import RouteTracker from './components/RouteTracker';

import FloatingContact from './components/FloatingContact';

import Home from './pages/Home';
const About = lazy(() => import('./pages/About'));
const Weddings = lazy(() => import('./pages/Weddings'));
const WeddingDetails = lazy(() => import('./pages/WeddingDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const HotelDetails = lazy(() => import('./pages/HotelDetails'));
const Hotel = lazy(() => import('./pages/Hotel'));
const Destinations = lazy(() => import('./pages/Destinations'));
const Destination = lazy(() => import('./pages/Destination'));
const Conferences = lazy(() => import('./pages/Conferences'));
const ConferenceDetails = lazy(() => import('./pages/ConferenceDetails'));

const Offers = lazy(() => import('./pages/Offers'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Dining = lazy(() => import('./pages/Dining'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetails = lazy(() => import('./pages/BlogDetails'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Router>
      <RouteTracker />
      <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
      <Seo  />
      <div className="min-h-screen flex flex-col font-sans bg-[#FAF9F6] text-[#1C1C1C] antialiased">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow pt-[80px] md:pt-[92px]">
          <Suspense fallback={<div aria-hidden="true" className="min-h-[60vh]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<About />} />
            {/* <Route path="/holiday-packages" element={<HolidayPackages />} /> */}
            {/* <Route path="/holiday-packages/:slug" element={<PackageDetails />} /> */}
            {/* <Route path="/events" element={<Events />} /> */}
            {/* <Route path="/events/:slug" element={<EventDetails />} /> */}

            <Route path="/our-hotels" element={<Hotel />} />
            <Route path="/our-hotels/:slug" element={<HotelDetails />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:slug" element={<Destination />} />

            <Route path="/conferences" element={<Conferences />} />
            <Route path="/conferences/:slug" element={<ConferenceDetails />} />

            <Route path="/weddings" element={<Weddings />} />
            <Route path="/weddings/:slug" element={<WeddingDetails />} />
            
            <Route path='/offers' element={<Offers/>}/>

            <Route path="/contact" element={<Contact />} />
            <Route path="/dining" element={<Dining />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetails />} />

            <Route path='/terms-conditions' element={<TermsConditions/>}/>
            <Route path='/privacy-policy' element={<PrivacyPolicy/>}/>
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
        <FloatingContact />
      </div>
      </LazyMotion>
      </MotionConfig>
    </Router>
  );
}
