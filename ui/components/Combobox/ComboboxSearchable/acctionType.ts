type SearchItemsResult =
  | { ok: true; items: { value: string; label: string }[] }
  | { ok: false; error: string };
export type {SearchItemsResult}