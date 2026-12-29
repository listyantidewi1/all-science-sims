export function equilibrium({ Tamb, P, Rtheta }) {
  return Tamb + P*Rtheta;
}

// Exact solution over a step with fixed settings, including a change of ambient temperature.
export function evolve(T, dt, params) {
  return T + (equilibrium(params)-T)*(-Math.expm1(-dt/(params.C*params.Rtheta)));
}
