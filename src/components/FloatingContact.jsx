
const WHATSAPP_NUMBER = '919310540905'; // country code ke saath, bina + aur space ke
const WHATSAPP_MESSAGE = 'Hello, I want to know more about your hotels';
const EMAIL = 'book@vicohhotel.com';
const EMAIL_SUBJECT = 'Enquiry from website';

const WHATSAPP_ICON = '/images/icon/Luxury Green and Gold Contact Icons-2.webp';
const MAIL_ICON = '/images/icon/Luxury Green and Gold Contact Icons.webp';
// ======================================

const links = [
  {
    label: 'Chat on WhatsApp',
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    icon: WHATSAPP_ICON,
    alt: 'WhatsApp',
    external: true,
  },
  {
    label: 'Send us an email',
    href: `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`,
    icon: MAIL_ICON,
    alt: 'Email',
    external: false,
  },
];

export default function FloatingContact() {
  return (
    <div className="fixed bottom-24 right-3 z-50 flex flex-col gap-3 md:bottom-10 md:right-5">
      {links.map((item) => (
        <a
          key={item.label}
          href={item.href}
          aria-label={item.label}
          {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full  shadow-lg transition-transform duration-300 motion-safe:hover:scale-110 md:h-14 md:w-14"
        >
          <img
            src={item.icon}
            alt={item.alt}
            width="112"
            height="112"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
          />
        </a>
      ))}
    </div>
  );
}
