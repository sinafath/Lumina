type SearchItemsResult =
  | { ok: true; items: string[] }
  | { ok: false; error: string };
export type {SearchItemsResult}