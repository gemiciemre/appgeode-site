/** The stock health gauge from the app: 41 ticks on a half circle, 28 of them lit (68 of 100). */
const parts: [string, number][] = [['out', 3], ['crit', 5], ['low', 6], ['ok', 12], ['over', 2], ['no', 13]];
const point = (r: number, i: number) => {
  const a = Math.PI * (1 - i / 40);
  return [(500 + r * Math.cos(a)).toFixed(1), (500 - r * Math.sin(a)).toFixed(1)];
};
export const ticks = parts.flatMap(([key, n]) => Array<string>(n).fill(key)).map((key, i) => {
  const [x1, y1] = point(338, i);
  const [x2, y2] = point(488, i);
  return { key, i, at: { x1, y1, x2, y2 } };
});
