const gamma=1.4;
export function gas({path,target},fraction) {
  const ratio=1+(target/100-1)*fraction;
  const V=path==='isochoric'?10:10*ratio;
  const P={isobaric:100,isochoric:100*ratio,isothermal:100/ratio,adiabatic:100/ratio**gamma}[path];
  // kPa times litre gives joules. The initial state fixes nR = 1000/300 J/K.
  const T=0.3*P*V;
  const dU=(P*V-1000)/(gamma-1);
  const W={isobaric:100*(V-10),isochoric:0,isothermal:1000*Math.log(ratio),adiabatic:-dU}[path];
  return {P,V,T,dU,W,Q:dU+W};
}
