// Arms in cm, measured from the fulcrum. `side` is 1 when load and effort are on the same side of it.
export const LEVERS = {
  class1: { loadArm: 30, from: 15, to: 90, arm: 60, load: 200, side: -1 },
  class2: { loadArm: 40, from: 55, to: 140, arm: 130, load: 200, side: 1 },
  class3: { loadArm: 200, from: 20, to: 80, arm: 40, load: 20, side: 1 },
  forearm: { loadArm: 35, from: 2, to: 12, arm: 4, load: 50, side: 1 },
};
export const TILT = 8 * Math.PI / 180;

/** A light, stiff bar. It lifts when effort × effort arm reaches load × load arm; `rise` and `move` are the paths in cm. */
export function lever({ lever: id, load, effort, arm }) {
  const { loadArm } = LEVERS[id], lifts = effort * arm >= load * loadArm - 1e-9, turn = lifts ? Math.sin(TILT) : 0;
  return { loadArm, lifts, rise: loadArm * turn, move: arm * turn };
}
