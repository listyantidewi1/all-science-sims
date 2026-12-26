// Thin lenses, paraxial slopes. Distances in centimetres. The final image is
// at infinity for a relaxed eye. An objective, when present, makes a real image.
export function optics({kind,eye,objective,micro}) {
  const scope=kind==='telescope', single=kind==='loupe';
  const f=scope?objective:micro;
  const image=scope?f:16;
  const object=single?eye:scope?0:f*image/(image-f);
  const first=scope?6:object;
  const last=single?first:first+image+eye;
  const height=single?0.35:scope?-0.035*f:-0.8;
  const objectHeight=single?height:scope?0:-height*object/image;
  const power=single?25/eye:scope?-f/eye:-image/object*25/eye;
  const rays=[-0.45,0,0.45].map(y=>{
    const a=scope?-0.035:(y-objectHeight)/first;
    const b=a-y/(single?eye:f);
    const z=single?y:y+b*(image+eye);
    const c=single?b:b-z/eye;
    const path=[[0,y-a*first],[first,y]];
    if(!single) path.push([last,z]);
    path.push([last+5,z+5*c]);
    return {path,slope:c};
  });
  return {first,last,object,height,objectHeight,power,rays,f,gap:last-first};
}
