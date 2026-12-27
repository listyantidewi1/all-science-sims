// Fictional daily assay readings in arbitrary units. Interpolate only between
// the chosen anchors. The assay recognises A and ignores antibodies against B.
const first = [[0,0],[4,0],[6,2],[8,5],[12,10],[16,7],[20,4]];
const recall = [[0,0],[1,0],[2,4],[4,21],[6,32],[8,29],[12,22],[16,16],[20,12]];
function assay(table, day) {
  const i = table.findIndex(([t])=>t>=day);
  if (i===0) return table[0][1];
  const [t0,a] = table[i-1], [t1,b] = table[i];
  return a + (b-a)*(day-t0)/(t1-t0);
}
export function response({history}, progress) {
  const matched = history==='same' || history==='vaccine';
  const baseline = matched ? 2 : 0;
  const points = Array.from({length:21},(_,day)=>{
    const added = assay(matched ? recall : first,day);
    return {day,added,total:baseline+added};
  });
  const index = Math.round(progress*20);
  const observed = points.slice(0,index+1);
  const peak = observed.reduce((max,x)=>x.added>max.added?x:max);
  const lag = observed.find(p=>p.added>=2)?.day ?? null;
  return {points,index,baseline,lag,peak,...points[index]};
}
