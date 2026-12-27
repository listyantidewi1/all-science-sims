// Schematic relative scales, never concentrations. In the longer example
// four extra days precede the surge. No calendar prediction is implied.
const bell = (x,c,w) => Math.exp(-0.5*((x-c)/w)**2);
export function cycle(day, length=28, implant=false) {
  const ovulation = length-14;
  const d = day-ovulation;
  const supported = implant && d>=7;
  const fsh = 0.30 + 0.30*bell(day,3,2.5) - 0.08*bell(d,-4,2)
    + 0.22*bell(d,-0.5,0.9) - 0.12*Math.min(1,Math.max(0,d-1)/6)
    + (d>7 && !supported ? 0.15*bell(d,14,1.5)*(d-7)/7 : 0);
  const lh = 0.12 + 0.88*bell(d,-0.5,0.7);
  const late = supported ? Math.min(7.5,d) : d;
  const e2 = 0.12 + 0.78*bell(d,-1.8,1.9) + 0.42*bell(late,7.5,3.2);
  const p4 = 0.04 + 0.96*bell(late,7.5,3.4);
  const lining = day<=5 ? 10-2*(day-1)
    : d<=0 ? 2+6*(day-5)/(ovulation-5)
    : d<=10 ? 8+0.4*d : supported ? 12+0.2*(d-10) : 12-0.5*(d-10);
  return {day,ovulation,d,supported,fsh,lh,e2,p4,lining};
}
