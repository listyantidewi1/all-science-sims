export const BED = 20; // cm of soft ground on a hard floor

/** The area slider runs over powers of ten; the area is rounded to two digits so that it can be read and used. */
export const area = (power) => Number((10 ** power).toPrecision(2)); // cm²

/** Soft ground that gives way by the same distance for every kilopascal. Force in N, firmness in kPa per cm. */
export function press({ power, force, firmness }) {
  const A = area(power), pressure = (force * 10) / A; // kPa
  const depth = Math.min(BED, pressure / firmness);
  return { A, pressure, depth, bottom: pressure / firmness >= BED };
}
