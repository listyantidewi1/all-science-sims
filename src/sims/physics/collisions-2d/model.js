// Smooth disks of radius 0.15 m. Positive y points up. Express travel time
// relative to first contact so a frame can never tunnel through the collision.
export function impact({speed,mass,offset,e},progress) {
  const ny=-offset/0.3, nx=Math.sqrt(1-ny*ny);
  const impulse=(1+e)*speed*nx/(1+1/mass);
  const ax=speed-impulse*nx, ay=-impulse*ny;
  const bx=impulse*nx/mass, by=impulse*ny/mass;
  const t=(progress-0.5)*2.4/speed;
  const start=[-0.3*nx,offset];
  const A=[start[0]+(t<0?speed:ax)*t,start[1]+ay*Math.max(t,0)];
  const B=[bx*Math.max(t,0),by*Math.max(t,0)];
  const energy=0.5*(ax**2+ay**2+mass*(bx**2+by**2));
  return {ax,ay,bx,by,t,A,B,start,energy,loss:0.5*speed**2-energy};
}
