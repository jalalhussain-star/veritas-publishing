import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, CheckCircle2, Copy, Mail, RotateCcw, Send } from 'lucide-react';
import { BRAND_INFO, OFFICIAL_IMPRINTS } from '../data/veritasData';

interface SubmissionFormState {
  authorName: string;
  email: string;
  workingTitle: string;
  targetImprint: string;
  wordCount: string;
  overview: string;
}

interface SubmissionReceipt extends SubmissionFormState {
  referenceId: string;
  submittedAt: string;
  estimatedPages: number;
  wordCountNumeric: number;
}

const INITIAL_FORM: SubmissionFormState = {
  authorName: '',
  email: '',
  workingTitle: '',
  targetImprint: OFFICIAL_IMPRINTS[0].name,
  wordCount: '',
  overview: '',
};

function generateReferenceId(): string {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  return `VPH-2026-${randomCode}`;
}

export const SubmissionPortal: React.FC = () => {
  const [form, setForm] = useState<SubmissionFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof SubmissionFormState, string>>>({});
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);

  const parsedWordCount = useMemo(() => {
    const clean = Number(form.wordCount.replace(/,/g, '').trim());
    return Number.isFinite(clean) && clean > 0 ? Math.round(clean) : 0;
  }, [form.wordCount]);

  const estimatedPages = useMemo(() => {
    if (parsedWordCount <= 0) return 0;
    return Math.max(1, Math.round(parsedWordCount / 275));
  }, [parsedWordCount]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof SubmissionFormState, string>> = {};
    if (!form.authorName.trim()) {
      nextErrors.authorName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.workingTitle.trim()) {
      nextErrors.workingTitle = 'Please provide a working manuscript title.';
    }
    if (parsedWordCount <= 0) {
      nextErrors.wordCount = 'Please enter an approximate word count greater than 0.';
    }
    if (form.overview.trim().length < 20) {
      nextErrors.overview =
        'Please share a brief overview of your manuscript (at least 20 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const nextReceipt: SubmissionReceipt = {
      ...form,
      authorName: form.authorName.trim(),
      email: form.email.trim(),
      workingTitle: form.workingTitle.trim(),
      overview: form.overview.trim(),
      referenceId: generateReferenceId(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      estimatedPages,
      wordCountNumeric: parsedWordCount,
    };

    setReceipt(nextReceipt);
    setCopiedReceipt(false);
  };

  const buildMailtoHref = (r: SubmissionReceipt): string => {
    const subject = encodeURIComponent(
      `Manuscript Submission [${r.referenceId}]: ${r.workingTitle}`
    );
    const body = encodeURIComponent(
      `Veritas Publishing House — Editorial Submission\n` +
        `Reference ID: ${r.referenceId}\n` +
        `Date: ${r.submittedAt}\n\n` +
        `Author Name: ${r.authorName}\n` +
        `Reply Email: ${r.email}\n` +
        `Working Title: ${r.workingTitle}\n` +
        `Target Imprint: ${r.targetImprint}\n` +
        `Word Count: ${r.wordCountNumeric.toLocaleString()} words (~${r.estimatedPages} estimated printed pages at 275 words/page)\n\n` +
        `Manuscript Overview:\n${r.overview}\n`
    );
    return `mailto:${BRAND_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyReceipt = async () => {
    if (!receipt) return;
    const summary = [
      `Veritas Publishing House Submission Receipt`,
      `Reference ID: ${receipt.referenceId}`,
      `Author: ${receipt.authorName} (${receipt.email})`,
      `Working Title: ${receipt.workingTitle}`,
      `Target Imprint: ${receipt.targetImprint}`,
      `Word Count: ${receipt.wordCountNumeric.toLocaleString()} words (~${receipt.estimatedPages} est. pages)`,
      `Overview: ${receipt.overview}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedReceipt(true);
      window.setTimeout(() => setCopiedReceipt(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setReceipt(null);
  };

  return (
    <section
      id="submit"
      className="scroll-mt-24 border-b border-vph-border bg-vph-bg py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Framing Column */}
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-accent">
              Manuscript Submission Portal
            </span>
            <h2 className="font-serif font-medium text-3xl sm:text-4xl lg:text-5xl text-vph-ink leading-[1.03] text-balance">
              Begin a conversation with our{' '}
              <em className="italic font-normal text-vph-accent">
                editorial desk.
              </em>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-vph-muted">
              Prepare your submission dossier below to generate an instant
              editorial reference receipt and dispatch your manuscript details
              directly to Dr. Trunnis Goggins II and the Veritas Publishing House
              editorial desk.
            </p>

            <div className="rounded-sm border border-vph-border bg-vph-surface p-5 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-vph-muted">
                DIRECT EDITORIAL CONTACT
              </p>
              <p className="font-mono text-xs sm:text-sm text-vph-ink break-all">
                {BRAND_INFO.email}
              </p>
              <p className="text-xs leading-relaxed text-vph-muted">
                Authors retain full copyright throughout review and publication.
              </p>
              <div className="pt-2 border-t border-vph-border">
                <a
                  href={BRAND_INFO.contactFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-vph-accent hover:underline"
                >
                  Schedule a Veritas Book Chat →
                </a>
              </div>
            </div>
          </div>

          {/* Right Form or Receipt Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
            {receipt ? (
              <motion.div
                key="submission-receipt"
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-sm border border-vph-ink bg-vph-surface p-6 sm:p-8 shadow-archival space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-vph-border pb-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-vph-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-accent">
                        EDITORIAL SUBMISSION RECEIPT
                      </span>
                      <h3 className="mt-1 font-serif text-3xl text-vph-ink">
                        {receipt.workingTitle}
                      </h3>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-vph-muted block">
                      Reference ID
                    </span>
                    <span className="font-mono text-sm font-semibold text-vph-ink tabular-nums">
                      {receipt.referenceId}
                    </span>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="rounded-sm bg-vph-bg p-3.5 border border-vph-border">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-vph-muted">
                      Author
                    </dt>
                    <dd className="mt-1 font-medium text-vph-ink">
                      {receipt.authorName}
                    </dd>
                    <dd className="text-xs text-vph-muted">{receipt.email}</dd>
                  </div>

                  <div className="rounded-sm bg-vph-bg p-3.5 border border-vph-border">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-vph-muted">
                      Target Imprint
                    </dt>
                    <dd className="mt-1 font-medium text-vph-ink">
                      {receipt.targetImprint}
                    </dd>
                    <dd className="font-mono text-xs text-vph-muted tabular-nums">
                      {receipt.wordCountNumeric.toLocaleString()} words · ~
                      {receipt.estimatedPages} est. pages
                    </dd>
                  </div>
                </dl>

                <div className="rounded-sm bg-vph-bg p-4 border border-vph-border">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-vph-muted block">
                    Manuscript Overview
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-vph-ink">
                    {receipt.overview}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={buildMailtoHref(receipt)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm bg-vph-accent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-vph-accent-ink hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" />
                    Send Directly via Email
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyReceipt}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-vph-border px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-vph-ink hover:border-vph-ink transition-colors whitespace-nowrap"
                  >
                    {copiedReceipt ? (
                      <>
                        <Check className="h-4 w-4 text-vph-accent" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Summary
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-vph-border px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-vph-muted hover:text-vph-ink transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    New Submission
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="submission-form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSubmit}
                noValidate
                className="rounded-sm border border-vph-border bg-vph-surface p-6 sm:p-8 shadow-archival space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="vph-author-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-vph-ink mb-2"
                    >
                      Author Name *
                    </label>
                    <input
                      id="vph-author-name"
                      type="text"
                      value={form.authorName}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, authorName: e.target.value }))
                      }
                      placeholder="Full name"
                      className="w-full rounded-sm border border-vph-border bg-vph-bg px-3.5 py-2.5 text-sm text-vph-ink placeholder:text-vph-muted/70 focus:border-vph-accent focus:outline-none"
                    />
                    {errors.authorName && (
                      <p className="mt-1.5 text-xs text-vph-accent">
                        {errors.authorName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="vph-author-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-vph-ink mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="vph-author-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="you@domain.com"
                      className="w-full rounded-sm border border-vph-border bg-vph-bg px-3.5 py-2.5 text-sm text-vph-ink placeholder:text-vph-muted/70 focus:border-vph-accent focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-vph-accent">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="vph-working-title"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-vph-ink mb-2"
                  >
                    Working Title *
                  </label>
                  <input
                    id="vph-working-title"
                    type="text"
                    value={form.workingTitle}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, workingTitle: e.target.value }))
                    }
                    placeholder="Title of your manuscript"
                    className="w-full rounded-sm border border-vph-border bg-vph-bg px-3.5 py-2.5 text-sm text-vph-ink placeholder:text-vph-muted/70 focus:border-vph-accent focus:outline-none"
                  />
                  {errors.workingTitle && (
                    <p className="mt-1.5 text-xs text-vph-accent">
                      {errors.workingTitle}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="vph-target-imprint"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-vph-ink mb-2"
                    >
                      Target Imprint
                    </label>
                    <select
                      id="vph-target-imprint"
                      value={form.targetImprint}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          targetImprint: e.target.value,
                        }))
                      }
                      className="w-full rounded-sm border border-vph-border bg-vph-bg px-3.5 py-2.5 text-sm text-vph-ink focus:border-vph-accent focus:outline-none"
                    >
                      {OFFICIAL_IMPRINTS.map((imprint) => (
                        <option key={imprint.id} value={imprint.name}>
                          {imprint.name} — {imprint.focus}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor="vph-word-count"
                        className="font-mono text-[11px] uppercase tracking-[0.14em] text-vph-ink"
                      >
                        Word Count *
                      </label>
                      {estimatedPages > 0 && (
                        <span className="font-mono text-[11px] text-vph-accent tabular-nums">
                          ≈ {estimatedPages.toLocaleString()} printed pages
                        </span>
                      )}
                    </div>
                    <input
                      id="vph-word-count"
                      type="number"
                      min={1}
                      step={500}
                      value={form.wordCount}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, wordCount: e.target.value }))
                      }
                      placeholder="e.g. 55000"
                      className="w-full rounded-sm border border-vph-border bg-vph-bg px-3.5 py-2.5 font-mono text-sm tabular-nums text-vph-ink placeholder:text-vph-muted/70 focus:border-vph-accent focus:outline-none"
                    />
                    <p className="mt-1 font-mono text-[10px] text-vph-muted">
                      Estimated at ~275 words per printed page
                    </p>
                    {errors.wordCount && (
                      <p className="mt-1 text-xs text-vph-accent">
                        {errors.wordCount}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="vph-overview"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-vph-ink mb-2"
                  >
                    Manuscript Overview *
                  </label>
                  <textarea
                    id="vph-overview"
                    rows={4}
                    value={form.overview}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, overview: e.target.value }))
                    }
                    placeholder="Share your premise, target readers, and current manuscript status..."
                    className="w-full rounded-sm border border-vph-border bg-vph-bg px-3.5 py-2.5 text-sm text-vph-ink placeholder:text-vph-muted/70 focus:border-vph-accent focus:outline-none resize-y"
                  />
                  {errors.overview && (
                    <p className="mt-1.5 text-xs text-vph-accent">
                      {errors.overview}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-vph-muted">
                    Generates an instant receipt with one-click email dispatch.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-vph-ink px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-vph-bg hover:bg-vph-accent hover:text-vph-accent-ink active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Generate Submission Receipt
                  </button>
                </div>
              </motion.form>
            )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
