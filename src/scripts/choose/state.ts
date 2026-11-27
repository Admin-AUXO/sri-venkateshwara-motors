export const state = { use: '', story: '', body: 'any', power: 'any', model: document.querySelector<HTMLElement>('[data-choose]')?.dataset.default ?? '' };

export const shared = { badged: new Set<string>(), refreshCalc: () => {} };
