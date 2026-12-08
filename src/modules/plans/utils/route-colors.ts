// One color per route, repeated if there are more routes than colors.
const ROUTE_COLORS = [
  "#2563eb",
  "#dc2626",
  "#16a34a",
  "#d97706",
  "#9333ea",
  "#0891b2",
  "#db2777",
  "#4b5563",
];

export const getRouteColor = (index: number): string =>
  ROUTE_COLORS[index % ROUTE_COLORS.length];
