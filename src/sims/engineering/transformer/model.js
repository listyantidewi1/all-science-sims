// Ideal transformer, sinusoidal source, resistive load. Voltage and current are peaks.
export function transformer({ N1, N2, V1, R }) {
  const ratio = N2/N1, V2 = V1*ratio;
  const I2 = V2/R, I1 = I2*ratio;
  return { ratio,V2,I1,I2,P1:V1*I1/2,P2:V2*I2/2 };
}
