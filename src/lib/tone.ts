export const toneList = ['petrol', 'orange', 'crimson', 'amber', 'plum'] as const;
export type Tone = (typeof toneList)[number];
export const toneClass: Record<Tone, string> = {
    petrol: 'tone-petrol',
    orange: 'tone-orange',
    crimson: 'tone-crimson',
    amber: 'tone-amber',
    plum: 'tone-plum',
};