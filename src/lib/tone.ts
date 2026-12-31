export const toneList = ['petrol', 'amber', 'crimson', 'orange', 'plum'] as const;
export type Tone = (typeof toneList)[number];
export const toneClass: Record<Tone, string> = {
    petrol: 'tone-petrol',
    orange: 'tone-orange',
    crimson: 'tone-crimson',
    amber: 'tone-amber',
    plum: 'tone-plum',
};

/** Le ton du n-ième jeu ou de la n-ième soirée : on reprend au début après le cinquième. */
export const toneAt = (index: number): Tone => toneList[index % toneList.length];
