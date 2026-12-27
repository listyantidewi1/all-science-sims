const SYNAPSE_MS = 0.7;   // chemical synaptic delay
const NMJ_MS = 1.0;       // neuromuscular junction + start of muscle activation

// Illustrative path lengths (m) used for the timing; drawing is schematic.
export const SCENES = {
  knee: {
    name: { en: 'Knee-jerk reflex', id: 'Refleks lutut' },
    sensoryLen: 0.6, motorLen: 0.6, cordToBrain: 0.7, synapses: 1,
    stimulus: { en: 'Hammer taps the patellar tendon', id: 'Palu mengetuk tendon patela' },
    receptor: { en: 'Receptor: muscle spindle (stretch)', id: 'Reseptor: gelendong otot (regangan)' },
    effector: { en: 'Effector: quadriceps (kick)', id: 'Efektor: kuadriseps (tendangan)' },
  },
  hand: {
    name: { en: 'Hot-plate withdrawal', id: 'Tarik tangan dari pelat panas' },
    sensoryLen: 0.8, motorLen: 0.8, cordToBrain: 0.3, synapses: 2,
    stimulus: { en: 'Fingertip touches the hot plate', id: 'Ujung jari menyentuh pelat panas' },
    receptor: { en: 'Receptor: heat/pain nerve ending', id: 'Reseptor: ujung saraf panas/nyeri' },
    effector: { en: 'Effector: biceps (arm flexes)', id: 'Efektor: bisep (lengan menekuk)' },
  },
};

export const C = {
  bg: '#0b1220', panel: 'rgba(255,255,255,0.05)', text: '#e5e7eb', dim: '#94a3b8',
  sensory: '#f59e0b', motor: '#22d3ee', inter: '#a78bfa', brain: '#f9a8d4', cord: '#64748b',
  skin: '#fcd9a8', ok: '#22c55e', warn: '#ef4444',
};

// Build the timed stage list for one pulse. Speeds are frozen at firing time.
export function buildStages(params,viaBrain) {
  const sc = SCENES[params.scene];
  const vs = Math.max(0.1, params.vSens), vm = Math.max(0.1, params.vMotor);
  const sMs = sc.sensoryLen / vs * 1000, mMs = sc.motorLen / vm * 1000;
  const upMs = sc.cordToBrain / vs * 1000, downMs = sc.cordToBrain / vm * 1000;
  const st = [];
  st.push({ kind: 'travel', path: 'sensory', dur: sMs, label: ['Sensory neuron', 'Neuron sensorik'], color: C.sensory, d: sc.sensoryLen, v: vs });
  if (viaBrain) {
    st.push({ kind: 'wait', at: 'synapse', dur: SYNAPSE_MS, label: ['Synapse (relay)', 'Sinapsis (relai)'], color: C.inter });
    st.push({ kind: 'travel', path: 'ascend', dur: upMs, label: ['Up the spinal cord', 'Naik sumsum tulang belakang'], color: C.inter, d: sc.cordToBrain, v: vs });
    st.push({ kind: 'wait', at: 'brainIn', dur: params.brainMs, label: ['Brain processing', 'Pemrosesan otak'], color: C.brain, aware: true });
    st.push({ kind: 'travel', path: 'descend', dur: downMs, label: ['Down the spinal cord', 'Turun sumsum tulang belakang'], color: C.inter, d: sc.cordToBrain, v: vm });
    st.push({ kind: 'wait', at: 'motorCell', dur: SYNAPSE_MS, label: ['Synapse on motor neuron', 'Sinapsis ke neuron motorik'], color: C.inter });
  } else if (sc.synapses === 1) {
    st.push({ kind: 'wait', at: 'synapse', dur: SYNAPSE_MS, label: ['Synapse', 'Sinapsis'], color: C.inter });
  } else {
    st.push({ kind: 'wait', at: 'synapse', dur: SYNAPSE_MS, label: ['Synapse 1', 'Sinapsis 1'], color: C.inter });
    st.push({ kind: 'travel', path: 'inter', dur: 0.3, label: ['Interneuron', 'Interneuron'], color: C.inter });
    st.push({ kind: 'wait', at: 'motorCell', dur: SYNAPSE_MS, label: ['Synapse 2', 'Sinapsis 2'], color: C.inter });
  }
  st.push({ kind: 'travel', path: 'motor', dur: mMs, label: ['Motor neuron', 'Neuron motorik'], color: C.motor, d: sc.motorLen, v: vm });
  st.push({ kind: 'wait', at: 'effector', dur: NMJ_MS, label: ['Neuromuscular junction', 'Sambungan neuromuskular'], color: C.ok });
  let t = 0; let awareAt = null;
  for (const s of st) { s.start = t; t += s.dur; if (s.aware) awareAt = s.start; }
  const dist = st.reduce((a, s) => a + (s.d || 0), 0);
  return { stages: st, total: t, done: false, awareAt, dist, synapses: st.filter((s) => s.kind === 'wait' && s.at !== 'effector' && !s.aware).length };
}
