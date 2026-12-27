// Spanish has no tones, so the engine's tone tools (from the Thai course) stay switched off: check() never finds
// a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that differ in one sound a
// Brazilian Portuguese speaker easily mixes up, and KINDS, their labels.
//   { key, kind, title, words: [[Spanish, pronunciation, meaning], ...] }
(function () {
  const SOUNDS = [
    { key: 'r-1', kind: 'r', title: 'r ou rr', words: [['pero', 'PÊ-rô', 'mas'], ['perro', 'PÊ-rrô', 'cachorro']] },
    { key: 'r-2', kind: 'r', title: 'r ou rr', words: [['caro', 'KA-rô', 'caro'], ['carro', 'KA-rrô', 'carro']] },
    { key: 'r-3', kind: 'r', title: 'r ou rr', words: [['cero', 'SÊ-rô', 'zero'], ['cerro', 'SÊ-rrô', 'morro']] },
    { key: 'j-1', kind: 'j', title: 'j ou rr', words: [['jota', 'HÔ-ta', 'a letra j'], ['rota', 'RRÔ-ta', 'quebrada']] },
    { key: 'j-2', kind: 'j', title: 'j ou rr', words: [['jamón', 'ha-MÔN', 'presunto'], ['Ramón', 'rra-MÔN', 'Ramón, um nome']] },
    { key: 'j-3', kind: 'j', title: 'j ou rr', words: [['jugo', 'HU-gô', 'suco'], ['rugo', 'RRU-gô', 'eu rujo']] },
    { key: 'l-1', kind: 'l', title: 'l ou u', words: [['alto', 'AL-tô', 'alto'], ['auto', 'AU-tô', 'carro']] },
    { key: 'l-2', kind: 'l', title: 'l ou u', words: [['calza', 'KAL-sa', 'ele calça'], ['causa', 'KAU-ssa', 'causa']] },
    { key: 't-1', kind: 't', title: 't ou ch', words: [['tía', 'TI-a', 'tia'], ['chía', 'TCHI-a', 'chia, a semente']] },
    { key: 't-2', kind: 't', title: 't ou ch', words: [['tino', 'TI-nô', 'tino, juízo'], ['chino', 'TCHI-nô', 'chinês; cacheado']] },
    { key: 'stress-1', kind: 'stress', title: 'qual é a sílaba forte?', words: [['papa', 'PA-pa', 'batata'], ['papá', 'pa-PA', 'papai']] },
    { key: 'stress-2', kind: 'stress', title: 'qual é a sílaba forte?', words: [['hablo', 'A-blô', 'eu falo'], ['habló', 'a-BLÔ', 'ele falou']] },
  ];
  const KINDS = { r: 'r ou rr', j: 'j ou rr', l: 'l ou u', t: 't ou ch', stress: 'Sílaba forte' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    // what the engine expects of a language with tones or stress marks, empty:
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
