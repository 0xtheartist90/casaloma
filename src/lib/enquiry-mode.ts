// Tripleseat's site public key for the embed (Roy ruled 17 Oct 2026: public, in code; the environment variable overrides
// it). A value that is not shaped like a key counts as missing.

const DEFAULT_PUBLIC_KEY = "71c5c91bce285dc64a92f7e8a8fb4c225df2611c";
const raw = (process.env.NEXT_PUBLIC_TRIPLESEAT_PUBLIC_KEY ?? "").trim() || DEFAULT_PUBLIC_KEY;

export const TS_KEY = /^[A-Za-z0-9]{20,64}$/.test(raw) ? raw : "";
