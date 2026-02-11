export const majorProgressions = {
  fourths: [
    'Dm7 — G7 — C Maj7',
    'Gm7 — C7 — F Maj7',
    'Cm7 — F7 — Bb Maj7',
    'Fm7 — Bb7 — Eb Maj7',
    'Bbm7 — Eb7 — Ab Maj7',
    'Ebm7 — Ab7 — Db Maj7',
    'Abm7 — Db7 — Gb Maj7',
    'C#m7 — F#7 — B Maj7',
    'F#m7 — B7 — E Maj7',
    'Bm7 — E7 — A Maj7',
    'Em7 — A7 — D Maj7',
    'Am7 — D7 — G Maj7',
  ],
  get fifths() {
    return [...this.fourths].reverse();
  },
  get random() {
    return [...this.fourths].sort(() => Math.random() - 0.5);
  },
};

export const minorProgressions = {
  fourths: [
    'Dm7(b5) — G7(b9) — Cm(Maj7)',
    'Gm7(b5) — C7(b9) — Fm(Maj7)',
    'Cm7(b5) — F7(b9) — Bbm(Maj7)',
    'Fm7(b5) — Bb7(b9) — Ebm(Maj7)',
    'Bbm7(b5) — Eb7(b9) — Abm(Maj7)',
    'Ebm7(b5) — Ab7(b9) — Dbm(Maj7)',
    'Abm7(b5) — Db7(b9) — Gbm(Maj7)',
    'D#m7(b5) — G#7(b9) — C#m(Maj7)',
    'G#m7(b5) — C#7(b9) — F#m(Maj7)',
    'C#m7(b5) — F#7(b9) — Bm(Maj7)',
    'F#m7(b5) — B7(b9) — Em(Maj7)',
    'Bm7(b5) — E7(b9) — Am(Maj7)',
  ],
  get fifths() {
    return [...this.fourths].reverse();
  },
  get random() {
    return [...this.fourths].sort(() => Math.random() - 0.5);
  },
};
