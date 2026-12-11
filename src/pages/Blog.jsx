import React from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionDivider from "../components/SectionDivider";
import { blogData } from "../data/blogData";

export default function Blog() {
  return (
    <main className="bg-[#FAF9F6] text-[#1C1C1C]">
      <section className="relative flex min-h-[50vh] items-center justify-center overflow-hidden px-6 py-20 text-center md:min-h-[60vh]">
        <img
          src="/images/Banner/Image.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
          fetchPriority="high"
          loading="eager"
          width={1600}
          height={500}
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 max-w-3xl text-white">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#D4AF37]">
            Travel Blog · India
          </p>
          <h1 className="font-serif text-5xl font-light md:text-7xl">
            The VICOH Blog
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
            Where to go, when to go, and how to plan it without fifteen tabs open. Notes from the hills, the beaches and every town we call home.
          </p>
        </div>
      </section>

      <SectionDivider variant="arch" />
      <Reveal as="section" variant="arch" className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-5xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B8941F]">
              From the Blog
            </p>
            <h2 className="mt-4 font-serif text-3xl md:text-5xl">
              Stories for the Journey
            </h2>
            <div className="mt-6 space-y-5 text-left text-sm leading-8 text-[#666] md:text-base">
              <p>We started this blog because guests kept asking us the same things at check-in. Is December too cold for Manali? Which part of Goa stays quiet in peak season? Can you fit Jaipur and Udaipur into one long weekend? At some point it made more sense to write the answers down.</p>
              <p>So that's what this is: a travel blog for India trips, written by people who host travellers every single day. You'll find destination guides for India's mountain towns and coastal stretches, places to visit that are actually worth the detour, the best time to visit each one, and holiday planning tips we've picked up from thousands of guests at VICOH Hotel &amp; Resorts. Some posts are practical. Some are just us settling arguments. Both help.</p>
            </div>
          </div>

          {blogData.length === 0 ? (
            <p className="py-12 text-center leading-7 text-[#666]">
              Stories coming soon.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {blogData.map((blog, index) => (
                <Reveal key={blog.id} variant="arch" delay={index * 0.08}>
                  <article className="group h-full overflow-hidden border border-[#E5DCC3] bg-white transition-shadow duration-300 hover:shadow-lg">
                    <Link
                      to={`/blog/${blog.slug}`}
                      aria-label={`Read ${blog.title}`}
                      className="block overflow-hidden"
                    >
                      <img
                        src={blog.thumbnail}
                        alt={blog.title}
                        className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        decoding="async"
                        loading="lazy"
                        width={1600}
                        height={900}
                      />
                    </Link>
                    <div className="flex min-h-[16rem] flex-col p-7">
                      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-[#8A806B]">
                        <span className="text-[#B8941F]">{blog.category}</span>
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={13} aria-hidden="true" />
                          {blog.date}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl leading-snug">
                        <Link
                          to={`/blog/${blog.slug}`}
                          className="transition-colors hover:text-[#B8941F]"
                        >
                          {blog.title}
                        </Link>
                      </h3>
                      <p className="mt-4 flex-1 text-sm leading-7 text-[#666]">
                        {blog.metaDescription}
                      </p>
                      <Link
                        to={`/blog/${blog.slug}`}
                        className="mt-6 inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1C1C] transition-colors hover:text-[#B8941F]"
                      >
                        Read more
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Reveal>
    </main>
  );
}
