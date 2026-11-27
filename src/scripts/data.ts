export type M = { id: string; name: string; body: string; power: string; uses: string[]; from: number; engine: string; economy: string; kmpl: number | null; kwh: number | null; pitch: string; thumb: string | null; big: string | null; official: string; colours: { name: string; thumb: string; big: string; detail: boolean }[]; specs: { l: string; v: string; n: string | null; s: string | null }[]; vars: { name: string; price: number }[]; full: { g: string; rows: [string, string][] }[] };
type D = { lang: string; models: M[]; hours: { days: number[]; open: string; close: string }[]; t: Record<string, string>; wa: string };

export const data: D = JSON.parse(document.getElementById('page-data')!.textContent!);
export const byId = (id: string) => data.models.find((m) => m.id === id);
