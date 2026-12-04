import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Compass,
  Feather,
  Globe,
  Printer,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  Author,
  BRAND_INFO,
  JOURNAL_GUIDES,
  LEADERSHIP,
  LeadershipMember,
  OFFICIAL_IMPRINTS,
  PRINTING_PARTNERS,
  getAuthorById,
} from '../data/veritasData';

interface ThePressSectionProps {
  onSelectAuthor: (author: Author) => void;
}

const LeaderPortrait: React.FC<{ leader: LeadershipMember }> = ({ leader }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !leader.portraitImage) {
    return null;
  }

  return (
    <img
      src={leader.portraitImage}
      alt={leader.name}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-24 w-24 shrink-0 rounded-full border border-vph-border bg-vph-surface-muted object-cover object-top"
    />
  );
};

const JournalThumbnail: React.FC<{ src: string; alt: string }> = ({
  src,
  alt,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="aspect-[16/9] w-full bg-vph-surface-muted flex items-center justify-center px-4 text-center font-serif text-lg text-vph-muted">
        Veritas Journal
      </div>
    );
  }

  return (
    <div className="aspect-[16/9] w-full overflow-hidden rounded-t-sm border-b border-vph-border bg-vph-surface-muted">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
};

export const ThePressSection: React.FC<ThePressSectionProps> = ({
  onSelectAuthor,
}) => {
  const [aboutGraphicFailed, setAboutGraphicFailed] = useState(false);

  return (
    <section
      id="the-press"
      className="scroll-mt-24 border-b border-vph-border bg-vph-bg py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* About Veritas Editorial Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-sm border border-vph-border bg-vph-surface p-6 sm:p-10"
        >
          <div className="lg:col-span-7 space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-accent">
              About Veritas Publishing House
            </span>
            <h2 className="font-serif font-medium text-3xl sm:text-4xl lg:text-5xl leading-[1.03] text-vph-ink text-balance">
              Uniting the heart of creativity with the{' '}
              <em className="italic font-normal text-vph-accent">
                strength of strategy.
              </em>
            </h2>
            <p className="text-sm sm:text-base leading-[1.75] text-vph-ink max-w-prose first-letter:font-serif first-letter:text-[3.4rem] first-letter:font-medium first-letter:text-vph-accent first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.8]">
              {BRAND_INFO.aboutLead}
            </p>
            <p className="text-sm sm:text-base leading-[1.72] text-vph-muted max-w-prose">
              {BRAND_INFO.aboutDetail}
            </p>
            <blockquote className="border-y border-vph-border py-4 font-serif italic text-xl sm:text-2xl leading-snug text-vph-ink">
              “{BRAND_INFO.aboutClosing}”
            </blockquote>
          </div>

          <div className="lg:col-span-5">
            {!aboutGraphicFailed && (
              <figure className="overflow-hidden rounded-sm border border-vph-border bg-vph-surface-muted/70 p-3">
                <img
                  src={BRAND_INFO.heroImage}
                  alt="Author writing at desk for Veritas Publishing House"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setAboutGraphicFailed(true)}
                  className="w-full h-auto rounded-sm object-cover"
                />
                <figcaption className="mt-2.5 px-1 font-serif italic text-xs text-vph-muted">
                  Fig. 1 — From concept and manuscript development to global visibility.
                </figcaption>
              </figure>
            )}
          </div>
        </motion.div>

        {/* The Veritas Difference: 4-Card Asymmetric Bento Grid */}
        <div>
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-accent">
              The Veritas Difference
            </span>
            <h2 className="mt-2 font-serif font-medium text-3xl sm:text-4xl lg:text-5xl text-vph-ink text-balance">
              Personalized craft built around{' '}
              <em className="italic font-normal">author ownership.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Card 1 (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.36, delay: 0, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 rounded-sm border border-vph-border bg-vph-surface p-7 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.14em] text-vph-accent">
                  01. Author Family Partnership
                </span>
                <Users className="h-5 w-5 text-vph-accent" />
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-3xl text-vph-ink">
                  1-on-1 Author Family Partnership
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-vph-muted">
                  “{BRAND_INFO.philosophy}” Every author receives dedicated,
                  one-on-one editorial guidance from concept and manuscript
                  development through publication and launch.
                </p>
              </div>
            </motion.div>

            {/* Card 2 (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.36, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 rounded-sm border border-vph-border bg-vph-ink text-vph-bg p-7 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.14em] text-vph-bg/75">
                  02. Rights &amp; Ownership
                </span>
                <ShieldCheck className="h-5 w-5 text-vph-bg" />
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-3xl">
                  100% Author Copyright Retention
                </h3>
                <p className="mt-3 text-sm leading-relaxed opacity-85">
                  Writers never surrender creative control. Veritas Publishing House
                  ensures every author retains full copyright to their work.
                </p>
              </div>
            </motion.div>

            {/* Card 3 (5 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.36, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 rounded-sm border border-vph-border bg-vph-surface p-7 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.14em] text-vph-accent">
                  03. Strategic Frameworks
                </span>
                <Compass className="h-5 w-5 text-vph-accent" />
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-3xl text-vph-ink">
                  DNP Presents × The 4Ps Group
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-vph-muted">
                  Integrating DNP Presents creativity and design craft with Dr.
                  Trunnis Goggins II’s The 4Ps Group framework—Purpose, Plan,
                  Passion, and Persistence.
                </p>
              </div>
            </motion.div>

            {/* Card 4 (7 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.36, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 rounded-sm border border-vph-border bg-vph-surface-muted/75 p-7 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.14em] text-vph-accent">
                  04. Full-Spectrum Publishing
                </span>
                <Globe className="h-5 w-5 text-vph-accent" />
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-3xl text-vph-ink">
                  End-to-End Craft &amp; Global Reach across{' '}
                  {OFFICIAL_IMPRINTS.length} Imprints
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-vph-muted">
                  From manuscript development, editing, cover design, and interior
                  formatting to branding, podcast media, and global distribution
                  across North America and Veritas Oceania.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Founders & Leadership Bar with Real Portraits */}
        <div className="rounded-sm border border-vph-border bg-vph-surface p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-vph-border">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-accent">
                FOUNDERS &amp; EXECUTIVE LEADERSHIP
              </span>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-vph-ink">
                Stewards of the Veritas House
              </h3>
            </div>
            <Feather className="h-5 w-5 text-vph-muted hidden sm:block" />
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP.map((leader) => {
              const linkedAuthor = leader.authorId
                ? getAuthorById(leader.authorId)
                : undefined;

              return (
                <div
                  key={leader.name}
                  className="pt-4 border-t border-vph-border flex flex-col gap-4"
                >
                  <div className="flex items-center gap-4">
                    <LeaderPortrait leader={leader} />
                    <div className="min-w-0">
                      {linkedAuthor ? (
                        <button
                          type="button"
                          onClick={() => onSelectAuthor(linkedAuthor)}
                          className="text-left group"
                        >
                          <h4 className="font-serif text-2xl text-vph-ink group-hover:text-vph-accent transition-colors inline-flex items-center gap-1.5 leading-tight">
                            {leader.name}
                            <ArrowUpRight className="h-4 w-4 opacity-70 shrink-0" />
                          </h4>
                        </button>
                      ) : (
                        <h4 className="font-serif text-2xl text-vph-ink leading-tight">
                          {leader.name}
                        </h4>
                      )}
                      <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wider text-vph-accent leading-snug">
                        {leader.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-vph-muted">
                    {leader.bio}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Printing Partners Strip */}
        <div className="rounded-sm border border-vph-border bg-vph-surface p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-accent">
                PRODUCTION &amp; FULFILLMENT
              </span>
              <h3 className="mt-1 font-serif text-2xl text-vph-ink">
                Our Printing Partners
              </h3>
            </div>
            <Printer className="h-5 w-5 text-vph-muted hidden sm:block" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {PRINTING_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="h-20 rounded-sm bg-white border border-vph-border px-5 py-3 flex items-center justify-center"
              >
                <img
                  src={partner.logoImage}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="max-h-12 max-w-[160px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 6 Real Veritas Blog Articles & Guides */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-accent">
                Veritas Journal &amp; Blog
              </span>
              <h3 className="mt-1.5 font-serif font-medium text-3xl sm:text-4xl text-vph-ink">
                Author Guides &amp;{' '}
                <em className="italic font-normal">Publishing Education</em>
              </h3>
            </div>
            <a
              href={`${BRAND_INFO.domain}/index.php/blog/`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-vph-ink hover:text-vph-accent transition-colors whitespace-nowrap"
            >
              Read All on veritaspublishinghouse.com
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {JOURNAL_GUIDES.map((guide, idx) => (
              <motion.a
                key={guide.id}
                href={guide.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between rounded-sm border border-vph-border bg-vph-surface hover:border-vph-ink transition-colors duration-200"
              >
                <div>
                  <JournalThumbnail
                    src={guide.featuredImage}
                    alt={guide.title}
                  />
                  <div className="p-5 pb-3">
                    <span className="font-mono text-[10.5px] tracking-[0.14em] text-vph-accent tabular-nums">
                      {guide.date}
                    </span>
                    <h4 className="mt-2 font-serif font-medium text-[24px] leading-[1.14] text-vph-ink group-hover:text-vph-accent transition-colors">
                      {guide.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-vph-muted line-clamp-3">
                      {guide.excerpt}
                    </p>
                  </div>
                </div>
                <div className="mx-5 mt-2 py-3.5 border-t border-vph-border flex items-center justify-between text-xs font-medium text-vph-muted group-hover:text-vph-ink">
                  <span>Read Article</span>
                  <ArrowUpRight className="h-4 w-4 text-vph-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
