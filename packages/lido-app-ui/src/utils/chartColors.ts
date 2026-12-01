/** Default chart series colours, in order, as `var(--lido-app-ui-color-chart-NN)`; overriding the tokens in CSS changes them. For SVG/CSS-based charts. */
export const chartColors = Array.from(
  { length: 12 },
  (_, index) =>
    `var(--lido-app-ui-color-chart-${String(index + 1).padStart(2, '0')})`,
)

/** The same defaults as hex, for canvas-based charts that cannot read CSS variables. Identical in light and dark themes. */
export const chartColorValues = [
  '#0085ff',
  '#00c6a2',
  '#9747ff',
  '#ffb020',
  '#f53696',
  '#5046e5',
  '#85d448',
  '#ff7160',
  '#46bfff',
  '#009daa',
  '#d04ce0',
  '#94a3b8',
]
