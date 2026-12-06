/* Paper versus digital business cards for a team, per year. Pure, so
   Scripts/tools/tests can pin it. The digital side is the NFC.cool Business
   Card for Teams seat price from /prices/prices.json (before VAT or sales
   tax), so it always says what Checkout charges; the paper side is whatever
   the visitor types in. Nothing here is a guess dressed up as a fact. */

export const MIN_SEATS = 2;

/* Typical price of one box (200 to 250 cards) at an online printer, shipping
   included, rounded. Checked 2026-12-06: Vistaprint standard about $20 for
   250; Vistaprint premium matte or soft touch about $40 to $50; MOO Original
   about $78 for 200 and Vistaprint Ultra Thick about $82 for 250. */
export const QUALITY_PRICES = { basic: 25, mid: 50, high: 80 };

/** The preset a box price matches, or 'custom'. */
export function qualityFor(boxPrice) {
  const hit = Object.entries(QUALITY_PRICES).find(([, p]) => p === Number(boxPrice));
  return hit ? hit[0] : 'custom';
}

const clampInt = (n, min, max) => Math.min(max, Math.max(min, Math.round(Number(n) || 0)));
const clampNum = (n, min, max) => Math.min(max, Math.max(min, Number(n) || 0));

/** The inputs as numbers within sane bounds. */
export function normalize(f) {
  return {
    people: clampInt(f.people, MIN_SEATS, 10000),
    boxes: clampNum(f.boxes, 0, 100),
    boxPrice: clampNum(f.boxPrice, 0, 100000),
    reprints: clampInt(f.reprints, 0, 100000),
  };
}

/** Paper per year: every box anyone orders, reprints included. */
export function paperPerYear({ people, boxes, boxPrice, reprints }) {
  return round2((people * boxes + reprints) * boxPrice);
}

/** Digital per year for `people` seats, from a seat's yearly or monthly price. */
export function digitalPerYear(people, seat, interval) {
  const perSeat = interval === 'month' ? seat.month * 12 : seat.year;
  return round2(Math.max(MIN_SEATS, people) * perSeat);
}

/** The whole comparison, plus the break-even point in boxes per person. */
export function compare(fields, seat, interval) {
  const f = normalize(fields);
  const paper = paperPerYear(f);
  const digital = digitalPerYear(f.people, seat, interval);
  const perSeat = interval === 'month' ? seat.month * 12 : seat.year;
  return {
    ...f,
    paper,
    digital,
    saving: round2(paper - digital),
    saving3: round2((paper - digital) * 3),
    // Boxes a person would have to go through a year for paper to cost what a seat costs.
    breakEvenBoxes: f.boxPrice > 0 ? round2(perSeat / f.boxPrice) : null,
  };
}

function round2(n) {
  return Math.round(n * 100) / 100;
}
