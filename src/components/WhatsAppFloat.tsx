import { motion, useReducedMotion } from 'motion/react';
import { GYM_PROFILE } from '../data/gymProfile';
import { trackEvent } from '../utils/analytics';

const WHATSAPP_DIGITS = GYM_PROFILE.phone.replace(/\D/g, '');
const WHATSAPP_MESSAGE = encodeURIComponent(
  `Hi ${GYM_PROFILE.name}, I would like to inquire about membership plans and a floor trial visit at ${GYM_PROFILE.landmark}, ${GYM_PROFILE.area}.`
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_DIGITS}?text=${WHATSAPP_MESSAGE}`;

export function WhatsAppFloat() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="fixed right-5 bottom-5 z-40 sm:right-6 sm:bottom-6">
      {/* Subtle radiating pulse ring behind floating WhatsApp action */}
      {!prefersReducedMotion ? (
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.42], opacity: [0.48, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />
      ) : null}

      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { placement: 'floating_button' })}
        aria-label={`Chat with ${GYM_PROFILE.name} on WhatsApp`}
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72, y: 20 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                scale: [1, 1.05, 1],
                y: [0, -8, 0],
                rotate: [0, -5, 5, -3, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.25 }
            : {
                opacity: { duration: 0.4, ease: 'easeOut' },
                scale: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                rotate: {
                  duration: 3.6,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: 'easeInOut',
                },
              }
        }
        whileHover={
          prefersReducedMotion
            ? undefined
            : { scale: 1.1, y: -3, rotate: 0, transition: { type: 'spring', stiffness: 360, damping: 18 } }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
        className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg ring-2 ring-white/85 transition-colors duration-200 hover:bg-[#1EBE5D] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] will-change-transform"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.29.6 4.53 1.74 6.5L3 29l6.67-1.75A12.94 12.94 0 0 0 16.04 29C23.22 29 29.04 23.18 29.04 16S23.22 3 16.04 3zm0 23.72a10.7 10.7 0 0 1-5.46-1.5l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.67 10.67 0 0 1-1.64-5.77c0-5.91 4.81-10.72 10.72-10.72 2.86 0 5.56 1.12 7.58 3.14a10.65 10.65 0 0 1 3.14 7.58c0 5.91-4.81 10.72-10.8 10.72zm5.88-8.03c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.37.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.61-1.91-1.8-2.23-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.62c-.21 0-.56.08-.86.4-.29.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.21 2.26 3.45 5.48 4.84.77.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37z" />
        </svg>
        <span className="hidden pr-1 text-xs font-bold tracking-wide whitespace-nowrap sm:group-hover:inline">
          WhatsApp
        </span>
      </motion.a>
    </div>
  );
}
