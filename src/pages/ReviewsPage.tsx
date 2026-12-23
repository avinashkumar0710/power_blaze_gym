import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { GYM_PROFILE, REVIEW_THEMES } from '../data/gymProfile';
import { trackEvent } from '../utils/analytics';
import {
  createMathChallenge,
  recordFormSubmission,
  sanitizeTextInput,
  validateAntiSpam,
} from '../utils/spamProtection';

export interface LocalMemberReview {
  id: string;
  author: string;
  topic: string;
  rating: number;
  date: string;
  comment: string;
}

interface ReviewsPageProps {
  localReviews: LocalMemberReview[];
  onAddReview: (review: LocalMemberReview) => void;
}

const TOPICS = ['Equipment', 'Trainers', 'Cleanliness & AC', 'Timing'] as const;

export function ReviewsPage({ localReviews, onAddReview }: ReviewsPageProps) {
  const [author, setAuthor] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [challenge, setChallenge] = useState(() => createMathChallenge());
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const formStartedAtRef = useRef<number>(Date.now());
  const [error, setError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanAuthor = sanitizeTextInput(author, 60);
    const cleanComment = sanitizeTextInput(comment, 400);

    if (cleanAuthor.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (cleanComment.length < 10) {
      setError('Please share at least a short sentence about your experience.');
      return;
    }

    const spamCheck = validateAntiSpam({
      formKey: 'member_review',
      honeypotValue: honeypot,
      startedAtMs: formStartedAtRef.current,
      challenge,
      challengeAnswer,
      textFields: [cleanAuthor, cleanComment],
    });
    if (!spamCheck.allowed) {
      setError(spamCheck.reason ?? 'Submission blocked by spam protection.');
      return;
    }

    setError('');
    recordFormSubmission('member_review');
    trackEvent('review_submitted', { topic, rating });

    onAddReview({
      id: `local-rev-${Date.now()}`,
      author: cleanAuthor,
      topic,
      rating,
      date: 'Just now',
      comment: cleanComment,
    });
    setAuthor('');
    setComment('');
    setChallenge(createMathChallenge());
    setChallengeAnswer('');
    formStartedAtRef.current = Date.now();
    setSubmittedNotice(true);
  };

  return (
    <div className="mx-auto max-w-[1380px] space-y-8 px-4 py-10 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold text-blue-700">
            Reviews · Google Maps Listing &amp; Member Feedback
          </p>
          <h1
            className="mt-1.5 font-display font-bold leading-[1.02] tracking-tight text-slate-950"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
          >
            Member Reviews &amp; Floor Feedback
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Read verified member impressions on Google Maps or share your own training
            note below.
          </p>
        </div>

        <a
          href={GYM_PROFILE.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
        >
          <span>Read &amp; Write on Google Maps</span>
          <ArrowUpRight className="h-4 w-4 text-yellow-200" aria-hidden="true" />
        </a>
      </div>

      {/* Visitor Submitted Reviews (localStorage) */}
      {localReviews.length > 0 ? (
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Your Submitted Feedback
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {localReviews.map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold tabular-nums text-amber-700">
                      {rev.rating}.0 / 5 · {rev.topic}
                    </span>
                    <span className="text-slate-500">{rev.date}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-800">
                    {rev.comment}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-900">
                  {rev.author} · Saved locally
                </p>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {/* 2-Column Split: Verified Themes Ledger + Write a Review Form */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <p className="font-mono text-xs font-semibold text-blue-700">
            Key Highlights in Reviews
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-slate-950">
            What Members Consistently Mention
          </h2>

          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {REVIEW_THEMES.map((item) => (
              <div
                key={item.index}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-amber-700 sm:col-span-1">
                  {item.index}
                </span>
                <h3 className="text-sm font-bold text-slate-950 sm:col-span-4">
                  {item.theme}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 sm:col-span-7">
                  {item.context}
                </p>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5"
        >
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Share Your Floor Experience
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Add a quick note about Power Blaze Gym (saved locally on this device).
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="rev-name" className="block text-xs font-semibold text-slate-800">
                Your Name
              </label>
              <input
                id="rev-name"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g., Ankit Sharma"
                className="mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="rev-topic" className="block text-xs font-semibold text-slate-800">
                  Topic
                </label>
                <select
                  id="rev-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-950"
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="rev-rating" className="block text-xs font-semibold text-slate-800">
                  Rating
                </label>
                <select
                  id="rev-rating"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="mt-1.5 block min-h-10 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-950"
                >
                  <option value={5}>5 / 5 Stars</option>
                  <option value={4}>4 / 5 Stars</option>
                  <option value={3}>3 / 5 Stars</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="rev-comment" className="block text-xs font-semibold text-slate-800">
                Review
              </label>
              <textarea
                id="rev-comment"
                rows={3}
                maxLength={400}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Mention the machines, trainers, AC floor, or timings..."
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-950"
              />
            </div>

            {/* Hidden anti-spam honeypot field */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
            >
              <label htmlFor="rev-website">Website</label>
              <input
                id="rev-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="rev-security-check"
                className="block text-xs font-semibold text-slate-800"
              >
                Quick Spam Check: What is {challenge.prompt}?
              </label>
              <input
                id="rev-security-check"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={challengeAnswer}
                onChange={(e) => setChallengeAnswer(e.target.value)}
                placeholder="Enter sum"
                className="mt-1.5 block min-h-10 w-full max-w-[160px] rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums text-slate-950"
              />
            </div>

            {error ? (
              <p role="alert" className="text-xs font-semibold text-rose-600">
                {error}
              </p>
            ) : null}

            {submittedNotice ? (
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                <Check className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>Review added above.</span>
              </p>
            ) : null}

            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer"
            >
              Post Review
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
