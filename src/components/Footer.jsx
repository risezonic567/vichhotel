import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, ArrowUp } from "lucide-react";
import { FaInstagram, FaYoutube, FaPinterestP, FaFacebook } from "react-icons/fa";
import { siteConfig } from "../data/siteConfig";

const socialLinks = [
  { label: "Instagram", url: siteConfig.instagram, Icon: FaInstagram },
  { label: "Facebook", url: siteConfig.facebook, Icon: FaFacebook },
  { label: "Pinterest", url: siteConfig.pinterest, Icon: FaPinterestP },
  { label: "YouTube", url: siteConfig.youtube, Icon: FaYoutube },
].filter((item) => item.url);

const exploreLinks = [
  { label: "About Us", path: "/about-us" },
  { label: "Our Hotels", path: "/our-hotels" },
  { label: "Conferences", path: "/conferences" },
  { label: "Weddings", path: "/weddings" },
  { label: "Destinations", path: "/destinations" },
  { label: "Offers", path: "/offers" },
  { label: "Blog", path: "/blog" },
  { label: "Contact Us", path: "/contact" },
];

const headingClass =
  "text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF37] mb-6 border-b border-[#D4AF37]/20 pb-2 inline-block";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1C1C1C] text-[#FAF9F6] border-t border-[#D4AF37]/30 pt-16 pb-10 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
        {/* Brand */}
        <div className="space-y-4">
          <Link
            to="/"
            aria-label={`${siteConfig.brandName} Home`}
            className="inline-block focus:ring-1 focus:ring-[#D4AF37] rounded transition-transform duration-300 hover:scale-105"
          >
            <img
              src="/images/logo/logo.webp"
              alt={`${siteConfig.brandName} logo`}
              className="h-20 md:h-24 w-auto object-contain brightness-110"
              decoding="async"
              loading="lazy"
              width={170}
              height={192}
            />
          </Link>

          <p className="text-sm text-[#FAF9F6]/70 leading-relaxed max-w-sm font-light">
          VICOH Hotel & Resorts offers comfortable stays across India, with simple online booking and a team that's quick to help.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className={headingClass}>Explore</h4>

          <ul className="space-y-3 text-sm tracking-wide text-[#FAF9F6]/80">
            {exploreLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="inline-block hover:text-[#D4AF37] hover:translate-x-1.5 transition-all duration-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={headingClass}>Hotel Concierge</h4>

          <ul className="space-y-4 text-sm text-[#FAF9F6]/80 font-light">
            <li className="flex items-start space-x-3 group">
              <MapPin className="w-4 h-4 text-[#D4AF37] mt-1 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="leading-relaxed">{siteConfig.address}</span>
            </li>

            <li className="flex items-center space-x-3 group">
              <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-[#D4AF37] transition-colors"
              >
                {siteConfig.email}
              </a>
            </li>

            <li className="flex items-center space-x-3 group">
              <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform" />
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="hover:text-[#D4AF37] transition-colors"
              >
                {siteConfig.phone}
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className={headingClass}>Connect With Us</h4>

          <p className="text-sm text-[#FAF9F6]/70 mb-4 font-light">
            Follow our social channels for stories, updates and exclusive
            offers.
          </p>

          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ label, url, Icon }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.brandName} on ${label}`}
                title={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#D4AF37] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1C1C1C]"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-[#FAF9F6]/10 flex flex-col md:flex-row justify-between items-center text-xs text-[#FAF9F6]/60 gap-4">
        <p>
          © {currentYear} {siteConfig.brandName}. All rights reserved.
        </p>

        <div className="flex items-center space-x-6">
          <Link
            to="/privacy-policy"
            className="hover:text-[#D4AF37] transition-colors"
          >
            Privacy Policy
          </Link>
          <span className="text-[#D4AF37]/30">•</span>
          <Link
            to="/terms-conditions"
            className="hover:text-[#D4AF37] transition-colors"
          >
            Terms of Service
          </Link>
          <span className="text-[#D4AF37]/30">•</span>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex items-center cursor-pointer gap-1.5 hover:text-[#D4AF37] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
