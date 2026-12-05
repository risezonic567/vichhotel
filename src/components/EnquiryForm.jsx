import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { siteConfig } from '../data/siteConfig';
import { getDestinations } from '../utils/slug';

const enquiryTypes = [
  'A stay',
  'A wedding',
  'A conference or offsite',
  'Something else',
];

const destinations = [
  ...getDestinations().map(({ name, slug }) => ({ name, slug })),
  { name: "Haven't decided", slug: null },
];

const emptyForm = { name: '', email: '', phone: '', message: '' };

const EnquiryForm = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [enquiryType, setEnquiryType] = useState('');
  const [selectedDestinations, setSelectedDestinations] = useState([]);
  const [status, setStatus] = useState('idle'); 

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const toggleDestination = (destination) => {
    setSelectedDestinations((current) => {
      if (destination === "Haven't decided") {
        return current.includes(destination) ? [] : [destination];
      }

      const withoutUndecided = current.filter((item) => item !== "Haven't decided");
      return withoutUndecided.includes(destination)
        ? withoutUndecided.filter((item) => item !== destination)
        : [...withoutUndecided, destination];
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');

    const templateParams = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim() || 'Not provided',
      enquiry_type: enquiryType || 'General enquiry',
      place: selectedDestinations.join(', ') || 'Not selected',
      message: formData.message.trim() || 'No message added',
      time: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    try {
      await emailjs.send(
       'service_z9umfei',
        'template_8pf4jm8',
        templateParams,
        { publicKey: 'P8hAPgwG5-LzHZvim' }
      );

      setStatus('success');
      setFormData(emptyForm);
      setEnquiryType('');
      setSelectedDestinations([]);
    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('error');
    }
  };

  const chipClass = (selected) =>
    `cursor-pointer rounded-full border px-4 py-2 text-xs transition-colors focus-within:ring-2 focus-within:ring-[#B8941F] ${
      selected
        ? 'border-[#1C1C1C] bg-[#1C1C1C] text-white'
        : 'border-[#E5DCC3] bg-white text-[#555] hover:border-[#B8941F]'
    }`;

  const isSending = status === 'sending';

  return (
    <div className="border border-[#E5DCC3] bg-white p-6 shadow-sm md:p-9">
      <form onSubmit={handleSubmit} className="space-y-8">
        <fieldset>
          <legend className="mb-4 font-serif text-xl">What can we help you with?</legend>
          <div className="flex flex-wrap gap-2">
            {enquiryTypes.map((type) => (
              <label key={type} className={chipClass(enquiryType === type)}>
                <input
                  type="radio"
                  name="enquiryType"
                  value={type}
                  checked={enquiryType === type}
                  onChange={() => setEnquiryType(type)}
                  className="sr-only"
                />
                {type}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-4 font-serif text-xl">Which place?</legend>
          <div className="flex flex-wrap gap-2">
            {destinations.map(({ name, slug }) => (
              <div key={name} className="flex items-center gap-2">
                <label className={chipClass(selectedDestinations.includes(name))}>
                  <input
                    type="checkbox"
                    name="destinations"
                    value={name}
                    checked={selectedDestinations.includes(name)}
                    onChange={() => toggleDestination(name)}
                    className="sr-only"
                  />
                  {name}
                </label>
                {slug && (
                  <Link to={`/destinations/${slug}`} className="text-[10px] uppercase tracking-wider text-[#B8941F] underline underline-offset-2">
                    Explore
                  </Link>
                )}
              </div>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="enquiry-name" className="mb-2 block text-xs font-medium text-[#555]">
              Name *
            </label>
            <input
              id="enquiry-name"
              type="text"
              required
              autoComplete="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full border border-[#E5DCC3] bg-[#FAF9F6] px-4 py-3 text-sm focus:border-[#B8941F] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="enquiry-email" className="mb-2 block text-xs font-medium text-[#555]">
              Email *
            </label>
            <input
              id="enquiry-email"
              type="email"
              required
              autoComplete="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full border border-[#E5DCC3] bg-[#FAF9F6] px-4 py-3 text-sm focus:border-[#B8941F] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="enquiry-phone" className="mb-2 block text-xs font-medium text-[#555]">
              Phone number
            </label>
            <input
              id="enquiry-phone"
              type="tel"
              autoComplete="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 93105 40905"
              className="w-full border border-[#E5DCC3] bg-[#FAF9F6] px-4 py-3 text-sm focus:border-[#B8941F] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="enquiry-message" className="mb-2 block text-xs font-medium text-[#555]">
              Message
            </label>
            <textarea
              id="enquiry-message"
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Dates, number of guests, anything you want us to know. A rough idea is fine."
              className="w-full resize-y border border-[#E5DCC3] bg-[#FAF9F6] p-4 text-sm focus:border-[#B8941F] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSending}
          className="w-full bg-[#1C1C1C] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#B8941F] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSending ? 'Sending...' : 'Send Message'}
        </button>
        <p className="text-center text-xs leading-5 text-[#777]">
          We&apos;ll only use your details to reply to you.
        </p>

        {status === 'success' && (
          <p role="status" className="border border-[#D4AF37]/40 bg-[#FAF9F6] p-4 text-center text-sm leading-6 text-[#1C1C1C]">
            Thank you. Your message has been sent, and someone from our team will get back to you soon.
          </p>
        )}

        {status === 'error' && (
          <p role="alert" className="border border-red-200 bg-red-50 p-4 text-center text-sm leading-6 text-red-700">
            Sorry, your message could not be sent. Please try again, or call us on{' '}
            <a className="underline underline-offset-4" href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>
              {siteConfig.phone}
            </a>{' '}
            or email{' '}
            <a className="underline underline-offset-4" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            .
          </p>
        )}
      </form>
    </div>
  );
};

export default EnquiryForm;