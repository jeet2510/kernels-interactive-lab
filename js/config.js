// Site settings: built-in defaults < /config.json (site-wide) < localStorage (this browser, set from /admin/).
export const KEY = 'kx-config';
export const SECTION_TITLES = ['The shop', 'Geometry', 'Kernel lab', 'Higher dimensions', 'AI: SVM', 'The picture'];
export const DEFAULTS = {
  siteOn: true, showCredentials: true, showQuizzes: true, showNarration: true,
  sections: [true, true, true, true, true, true],
  profile: { name: 'Jeet Pandya', programme: 'M Tech AI & DS (Specialization in Cyber Security)', enrolment: '260103007019',
    course: 'MTAI26-PC-101 Mathematical Foundation for Artificial Intelligence', faculty: 'Dr Himesh Patel', university: 'National Forensic Sciences University, Gandhinagar' },
};
const merge = (a, b) => ({ ...a, ...b,
  sections: DEFAULTS.sections.map((d, i) => (b.sections ?? a.sections)[i] ?? d),
  profile: { ...a.profile, ...(b.profile || {}) } });
export async function loadConfig() {
  let c = DEFAULTS;
  try { const r = await fetch(new URL('../config.json', import.meta.url), { cache: 'no-cache' }); if (r.ok) c = merge(DEFAULTS, await r.json()); } catch (e) {}
  try { const s = localStorage.getItem(KEY); if (s) c = merge(c, JSON.parse(s)); } catch (e) {}
  return c;
}
export const CFG = await loadConfig();
