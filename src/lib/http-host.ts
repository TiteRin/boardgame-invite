/** Le domaine d'une adresse http(s), sans « www. ». `null` si l'adresse est invalide ou d'un autre type (`javascript:`…). */
export const httpHost = (url: string): string | null => {
    if (!URL.canParse(url)) return null;

    const {protocol, hostname} = new URL(url);
    if (protocol !== "http:" && protocol !== "https:") return null;

    return hostname.replace(/^www\./, "");
};
