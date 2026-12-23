import { useState } from 'react';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import { GYM_FAQS, GYM_PROFILE, type FaqItem, type PageId } from '../data/gymProfile';

interface FaqPageProps {
  onNavigate: (page: PageId) => void;
}

type FaqFilter = 'All' | FaqItem['category'];

const FAQ_CATEGORIES: readonly FaqFilter[] = [
  'All',
  'Location & Access',
  'Hours & Sessions',
  'Equipment & Trainers',
];

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [category, setCategory] = useState<FaqFilter>('All');
  const [openId, setOpenId] = useState<string | null>(GYM_FAQS[0].id);

  const visibleFaqs =
    category === 'All'
      ? GYM_FAQS
      : GYM_FAQS.filter((item) => item.category === category);

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold text-blue-700">
            FAQ · Quick Answers Before You Visit
          </p>
          <h1
            className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
          >
            Frequently Asked Questions
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Clear answers about finding AR Tower at A Chowk, opening hours, equipment,
            air conditioning, and on-floor trainers.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter FAQs by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-xs"
        >
          {FAQ_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-slate-950 text-yellow-200'
                    : 'text-slate-600 hover:bg-blue-50 hover:text-blue-900'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-6 shadow-xs">
        {visibleFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-blue-700">
                    {faq.category}
                  </span>
                  <p className="mt-0.5 text-base font-bold text-slate-950">
                    {faq.question}
                  </p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-blue-700' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen ? (
                <div className="pb-5 pr-8 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Contact Strip */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold text-slate-950">
            Have another question about memberships or timings?
          </p>
          <p className="mt-0.5 text-xs text-slate-600">
            Call the desk at {GYM_PROFILE.phone} or book a walk-in visit on our Location
            page.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={GYM_PROFILE.phoneHref}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-semibold tabular-nums text-slate-950 transition-colors hover:bg-blue-50 whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            <span>{GYM_PROFILE.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('location')}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap cursor-pointer"
          >
            <span>Go to Location &amp; Trial Form</span>
            <ArrowRight className="h-3.5 w-3.5 text-yellow-200" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
