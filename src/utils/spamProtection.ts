export interface MathChallenge {
  a: number;
  b: number;
  prompt: string;
  answer: number;
}

export interface SpamCheckInput {
  formKey: string;
  honeypotValue: string;
  startedAtMs: number;
  challenge: MathChallenge;
  challengeAnswer: string;
  textFields: string[];
  cooldownMs?: number;
}

export interface SpamCheckResult {
  allowed: boolean;
  reason?: string;
}

const URL_SPAM_REGEX =
  /(https?:\/\/|www\.|\b[a-z0-9-]+\.(ru|xyz|top|click|info|biz)\b|bit\.ly|tinyurl)/i;

export function createMathChallenge(): MathChallenge {
  const a = Math.floor(Math.random() * 6) + 2; // 2..7
  const b = Math.floor(Math.random() * 5) + 1; // 1..5
  return {
    a,
    b,
    prompt: `${a} + ${b}`,
    answer: a + b,
  };
}

export function sanitizeTextInput(raw: string, maxLength: number): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function validateAntiSpam({
  formKey,
  honeypotValue,
  startedAtMs,
  challenge,
  challengeAnswer,
  textFields,
  cooldownMs = 25_000,
}: SpamCheckInput): SpamCheckResult {
  // 1. Hidden honeypot field must stay empty
  if (honeypotValue.trim().length > 0) {
    return {
      allowed: false,
      reason: 'Submission could not be verified. Please try again.',
    };
  }

  // 2. Minimum human interaction time (blocks instant bot posts)
  if (Date.now() - startedAtMs < 1500) {
    return {
      allowed: false,
      reason: 'Please take a moment to review your details before submitting.',
    };
  }

  // 3. Human math check
  const parsedAnswer = Number(challengeAnswer.trim());
  if (!challengeAnswer.trim() || !Number.isFinite(parsedAnswer) || parsedAnswer !== challenge.answer) {
    return {
      allowed: false,
      reason: `Please answer the quick security check (${challenge.prompt}).`,
    };
  }

  // 4. Reject obvious promotional link spam
  if (textFields.some((val) => URL_SPAM_REGEX.test(val))) {
    return {
      allowed: false,
      reason: 'Links and promotional URLs are not permitted in this form.',
    };
  }

  // 5. Rate-limit repeat submissions per form
  const storageKey = `pbg_rl_${formKey}`;
  try {
    const lastTs = Number(localStorage.getItem(storageKey) ?? '0');
    const elapsed = Date.now() - lastTs;
    if (lastTs > 0 && elapsed < cooldownMs) {
      const waitSec = Math.ceil((cooldownMs - elapsed) / 1000);
      return {
        allowed: false,
        reason: `Please wait ${waitSec}s before submitting again.`,
      };
    }
  } catch {
    // Ignore storage read errors
  }

  return { allowed: true };
}

export function recordFormSubmission(formKey: string): void {
  try {
    localStorage.setItem(`pbg_rl_${formKey}`, String(Date.now()));
  } catch {
    // Ignore storage write errors
  }
}
