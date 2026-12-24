/** The rules of the puzzle. `pegs` holds three stacks of disk numbers from the bottom to the top; disk 1 is the smallest. */
export const GOAL = 2;
export const tower = (n) => [Array.from({ length: n }, (_, i) => n - i), [], []];
export const topOf = (pegs, peg) => pegs[peg].at(-1);
export const legal = (pegs, from, to) => pegs[from].length > 0 && (pegs[to].length === 0 || topOf(pegs, to) > topOf(pegs, from));

/** The fewest moves for n disks: the n − 1 smaller ones go aside, disk n moves, and the smaller ones come back. */
export const fewest = (n) => (n === 0 ? 0 : 2 * fewest(n - 1) + 1);

/** The shortest way to bring every disk to the goal from any legal position, as [from, to] pairs. */
export function plan(pegs) {
  const at = [];
  pegs.forEach((disks, peg) => disks.forEach((d) => { at[d] = peg; }));
  const moves = [];
  const bring = (n, to) => {
    if (n === 0) return;
    if (at[n] !== to) {
      bring(n - 1, 3 - at[n] - to); // aside, to the third peg
      moves.push([at[n], to]);
      at[n] = to;
    }
    bring(n - 1, to);
  };
  bring(at.length - 1, GOAL);
  return moves;
}

/** What has to happen next: the largest disk that is not at the goal, the peg where the smaller ones must wait, and whether they do. */
export function nextGoal(pegs) {
  const disk = Math.max(0, ...pegs.flatMap((disks, peg) => (peg === GOAL ? [] : disks)));
  if (!disk) return null;
  const from = pegs.findIndex((disks) => disks.includes(disk)), aside = 3 - from - GOAL;
  return { disk, from, aside, free: pegs[aside].filter((d) => d < disk).length === disk - 1 };
}
