// Angles in degrees, viewed from ecliptic north. Earth's projected north
// axis points along +x. At longitude zero it is the December solstice.
export const YEAR = 365.25, MONTH = 27.32166, TILT = 23.44, INCLINATION = 5.145;
export const RAD = Math.PI / 180;
export const wrap = x => ((x % 360) + 360) % 360;
const sin = x => Math.sin(x * RAD);
const cos = x => Math.cos(x * RAD);
const clean = x => Math.abs(x) < 1e-10 ? 0 : x;

export function advance({earth, angle}, days) {
  return {
    earth: wrap(earth + 360 * days / YEAR),
    angle: wrap(angle + 360 * days * (1 / MONTH - 1 / YEAR)),
  };
}

export function sky({earth, angle, node, hemi}) {
  // A circular inclined orbit specified by ecliptic longitude. Playback
  // approximates longitude by its mean rate. The illustration uses parallel rays.
  const sun = wrap(earth + 180), moon = wrap(sun + angle);
  const latitude = clean(Math.atan(Math.tan(INCLINATION * RAD) * sin(moon - node)) / RAD);
  const projection = Math.max(-1, Math.min(1, cos(latitude) * cos(angle)));
  const lit = 50 * (1 - projection);
  const separation = Math.acos(Math.abs(projection)) / RAD;
  // Centre-line alignment only. This does not model disc sizes or shadows.
  const alignment = separation < 0.01 ? (projection > 0 ? 'solar' : 'lunar') : 'off';
  const declination = clean(-Math.asin(sin(TILT) * cos(earth)) / RAD);
  const season = (Math.floor(wrap(earth) / 90) + (hemi === 'south' ? 2 : 0)) % 4;
  // Planar, equilibrium semidiurnal forcing in lunar units, no coastal lag.
  const x = cos(2 * moon) + 0.46 * cos(2 * sun);
  const y = sin(2 * moon) + 0.46 * sin(2 * sun);
  return {sun, moon, latitude, lit, alignment, declination, season,
    index: Math.round(wrap(angle) / 45) % 8,
    amplitude: Math.hypot(x,y), direction: Math.atan2(y,x) / 2};
}
