export function circuit({E,r,R1,R2,probe}) {
  const load=R1*R2/(R1+R2);
  const I=E/(r+load), U=I*load, loss=I*r;
  return {I,U,loss,I1:U/R1,I2:U/R2,meter:probe==='loss'?loss:U};
}
