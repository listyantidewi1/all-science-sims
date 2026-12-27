export const LAMP = 40; // cm, width of the part of the mirror that sends light to the screen
export const REACH = 600; // cm, how far the screen can be moved

/**
 * A curved mirror for rays near the axis; all lengths in cm. `image` is positive in front of the mirror (real), negative
 * behind it (virtual) and null when the reflected rays are parallel. A point of the object becomes a spot on a screen
 * `screen` cm in front of the mirror: the cone of light is LAMP wide at the mirror and closes in the image.
 */
export function mirror({ type, f, object, height, screen }) {
  const focal = type === 'concave' ? f : -f;
  const image = object === focal ? null : (object * focal) / (object - focal);
  const m = image === null ? null : -image / object;
  const spot = LAMP * Math.abs(1 - (image === null ? 0 : screen / image));
  const real = image !== null && image > 0;
  return { focal, image, m, real, spot, sharp: real && spot <= 0.7, tall: m === null ? null : m * height };
}
