// Maps between the app's internal view-mode state and the URL hash slug used
// for shareable / resumable deep links (e.g. #jornada/fs_c opens the Jornada
// tab with that node's detail modal already open).
export const TAB_HASH = {
  interactive: 'jornada',
  presentation: 'slides',
  minigame: 'simulador',
  bom: 'bom',
};

export const HASH_TAB = Object.fromEntries(
  Object.entries(TAB_HASH).map(([mode, slug]) => [slug, mode])
);

export const parseHash = () => {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [tabSlug, subId] = raw.split('/');
  return { tabSlug, subId: subId || null };
};
