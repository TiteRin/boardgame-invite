export const toneList = ['petrol', 'amber', 'crimson', 'orange', 'plum'] as const;
export type Tone = (typeof toneList)[number];
export const toneClass: Record<Tone, string> = {
    petrol: 'tone-petrol',
    orange: 'tone-orange',
    crimson: 'tone-crimson',
    amber: 'tone-amber',
    plum: 'tone-plum',
};