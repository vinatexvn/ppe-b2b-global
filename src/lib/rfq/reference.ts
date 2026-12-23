/**
 * RFQ reference IDs: RFQ-YYYYMMDD-XXXXXXXX (UTC date + 8 Crockford base32 characters, 40 random bits).
 * Short enough to read over the phone, no I/L/O/U so it is never misread.
 */
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const RANDOM_CHARS = 8;

export const RFQ_REFERENCE = /^RFQ-\d{8}-[0-9A-HJKMNP-TV-Z]{8}$/;

export type RandomBytes = (length: number) => Uint8Array;

const cryptoBytes: RandomBytes = (n) => crypto.getRandomValues(new Uint8Array(n));

export function generateRfqReference(now: Date, random: RandomBytes = cryptoBytes): string {
  const date = now.toISOString().slice(0, 10).replaceAll("-", "");
  const bytes = random(RANDOM_CHARS);
  if (bytes.length < RANDOM_CHARS) throw new Error("random source returned too few bytes");
  let suffix = "";
  // 256 is a multiple of 32, so masking to 5 bits is unbiased
  for (let i = 0; i < RANDOM_CHARS; i++) suffix += ALPHABET[(bytes[i] ?? 0) & 31];
  return `RFQ-${date}-${suffix}`;
}

export function isRfqReference(v: unknown): v is string {
  return typeof v === "string" && RFQ_REFERENCE.test(v);
}
