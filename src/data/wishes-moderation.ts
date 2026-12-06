/**
 * Moderation for the frozen guestbook (src/data/wishes.json stays an untouched export).
 *
 * The old site showed every submission. Ids listed below are hidden; delete an id to show it again.
 */

/** Prank guestbook submissions, including the partial Skip Forplay entry. */
export const hiddenPranks = new Set([
  'Km8BA459q3jRLH47bXTQ', // Hugh Jass
  '9J69DMZXOzPsKEsGt2Mh', // Bob Bobarker
  '37l4pplq9sidsWfatWP2', // Ben Dover
  'WGUawskP64ntA5iH13sd', // Mike Oxbig
  'xLVcU7KzfvPrAQLbodGe', // Amanda Butkis
  'eXLiYGCKI5d8JBY1HPzR', // Mike Unhertz
  'LC2LiTzqDoDkqIL9efYu', // Duey Tickle
  'HRskHltmWDs7EwNLmuJj', // Mike Litoris
  'CXRk7aZNlyCSYHqL9QOm', // Howie Feltersnatch
  'J5s841FLuwMtE7mWLEjm', // Skip
  'GmvJKrdDyi2iYqfFRCNx', // Skip Forplay
  'eIPD98TBaILA6zOj9e7F', // Sandy Vaghertz
  'gtHyK4nVQTH3Xt3f4Hwt', // Harry Nadsac
  'guWqDX0k0wELxhGhmnSK', // Anita Weiner
  'epeL56YXzGIKOWGPHk27', // Wilma Schlongfit
  'niB9SWd1gYPjcjAX9ucy', // Peg Myarse
  'Eow7CH8nUC4ak8kylOAj', // Justin Yerbum
]);

/** Accidental partial submissions that were re-sent in full right after. */
export const hiddenFragments = new Set([
  'iQxtGgEgHLrY6aweM3rq', // Rick Sheffe: "Jimmy, when you getn" (full message follows)
  'lCgpAaGfJH3Z1GkNcQgp', // Victoria Baselice: first half of a message split in two
]);

/** Display fixes, keyed by id. */
export const messageOverrides: Record<string, string> = {
  // Victoria's message arrived as "THE TIME C" + "AS COME - no luck needed. You got this".
  '9lisesUQTFy1GfHxqAAp': 'THE TIME HAS COME - no luck needed. You got this',
};
