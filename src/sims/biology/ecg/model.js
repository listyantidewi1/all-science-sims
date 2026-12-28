// One schematic lead, relative voltage. Include every landmark even on slow displays.
export const WINDOW = 6;
export const peaks = { P: .085, QRS: .23, T: .475 };
export const duration = period => Math.min(.8, period * .95 / .55);
export const wave = [[0,0]];
function arch(start, width, height) {
  for(let i=0;i<=20;i++) wave.push([start+width*i/20,height*Math.sin(Math.PI*i/20)]);
}
arch(.05,.07,.15);
wave.push([.2,0],[.21,-.15],[.23,1],[.25,-.2],[.28,0]);
arch(.4,.15,.3);

export function rhythm(bpm, chance, random = Math.random) {
  const period = 60/bpm, span = duration(period);
  // A missed slot follows a conducted beat, giving a single two-period gap.
  // Pre-fill the strip so a paused lesson starts with a readable trace.
  const beats = [0];
  let now = Math.ceil(WINDOW/period)*period + peaks.QRS*span;
  function advance(seconds) {
    now += seconds;
    while (beats.at(-1)+period <= now+1e-10) {
      const previous = beats.at(-1);
      beats.push(previous+period*(random()<chance?2:1));
    }
    while (beats.length>2 && beats[1]<now-WINDOW) beats.shift();
    const start = beats.at(-1)>now+1e-10 ? beats.at(-2) : beats.at(-1);
    const elapsed = now-start;
    const phase = elapsed/span;
    const event = elapsed>=period ? 'gap'
      : phase>=.05 && phase<=.12 ? 'P'
      : phase>=.2 && phase<=.28 ? 'QRS'
      : phase>=.4 && phase<=.55 ? 'T' : 'flat';
    return { beats, now, span, period, phase, event };
  }
  function nextWave() {
    const current = advance(0);
    const start = current.now-current.phase*span;
    for(const peak of Object.values(peaks)) {
      if(peak>current.phase+1e-8) return advance((peak-current.phase)*span);
    }
    // The next beat may be skipped. Resolve that before jumping to its P peak.
    advance(Math.max(0,start+period-now));
    return advance(beats.at(-1)+peaks.P*span-now);
  }
  return { advance, nextWave };
}
