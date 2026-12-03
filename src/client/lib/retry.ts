/**
 * Bounded retries for flaky networks (a school's shared Wi-Fi): a failed request is tried again a few times with growing
 * pauses, never forever.
 */

/** Pause before retry number `attempt` (1-based): doubling from `base`, at most `cap` ms. */
export function backoff(attempt: number, base = 1000, cap = 30_000): number {
  return Math.min(cap, base * 2 ** Math.max(0, attempt - 1));
}

/** An HTTP failure, with the pause the server asked for (Retry-After), if any. */
export interface HttpError extends Error { status: number; retryAfter?: number }

export function httpError(what: string, status: number, retryAfter?: string | null): HttpError {
  const secs = retryAfter != null && /^\d+$/.test(retryAfter.trim()) ? Number(retryAfter) * 1000 : undefined;
  return Object.assign(new Error(`${what}: HTTP ${status}`), { status, retryAfter: secs });
}

/** Worth trying again: the server is busy or briefly down (429, 5xx). Offline, timeouts and 4xx are not. */
export function transient(e: unknown): boolean {
  const s = (e as Partial<HttpError> | null)?.status;
  return typeof s === 'number' && (s === 429 || s === 408 || (s >= 500 && s <= 599));
}

export interface RetryOpts {
  /** total attempts, including the first */
  tries: number;
  base?: number;
  cap?: number;
  retryable?: (e: unknown) => boolean;
  /** waits `ms` (tests pass a fake) */
  sleep?: (ms: number) => Promise<void>;
}

/** Runs `fn`; a failure `retryable` accepts is retried after a backoff (or the server's Retry-After, capped). */
export async function retrying<T>(fn: () => Promise<T>, o: RetryOpts): Promise<T> {
  const sleep = o.sleep ?? ((ms: number) => new Promise<void>(r => setTimeout(r, ms)));
  const cap = o.cap ?? 30_000;
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (e) {
      if (attempt >= o.tries || !(o.retryable ?? transient)(e)) throw e;
      const asked = (e as Partial<HttpError>).retryAfter;
      await sleep(Math.min(cap, asked ?? backoff(attempt, o.base, cap)));
    }
  }
}
