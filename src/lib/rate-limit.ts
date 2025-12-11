const hits = new Map<string, { count: number; expires: number }>();

export function assertWithinRateLimit(identifier: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const existing = hits.get(identifier);
  if (!existing || existing.expires < now) {
    hits.set(identifier, { count: 1, expires: now + windowMs });
    return;
  }
  if (existing.count >= limit) {
    throw new Error("Rate limit exceeded. Please retry in a minute.");
  }
  existing.count += 1;
  hits.set(identifier, existing);
}
