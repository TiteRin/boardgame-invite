/** Une durée en minutes : « 45 min », « 1 h », « 1 h 30 ». */
export const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;

    if (hours === 0) return `${rest} min`;
    if (rest === 0) return `${hours} h`;
    return `${hours} h ${String(rest).padStart(2, "0")}`;
};

/** Le nombre de joueurs, en toutes lettres. `null` si on ne sait rien : la carte n'affiche alors pas la ligne. */
export const formatPlayers = (min: number | null, max: number | null): string | null => {
    const joueurs = (count: number) => (count > 1 ? `${count} joueurs` : `${count} joueur`);

    if (min === null) return max === null ? null : `Jusqu’à ${joueurs(max)}`;
    if (max === null) return `Dès ${joueurs(min)}`;
    if (min === max) return joueurs(min);
    return `${min} à ${joueurs(max)}`;
};
