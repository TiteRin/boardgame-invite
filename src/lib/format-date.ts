/** `2027-01-16` devient « samedi 16 janvier 2027 ». En UTC, pour que le jour ne dépende pas du fuseau du serveur. */
export const formatDate = (iso: string): string =>
    new Intl.DateTimeFormat("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(`${iso}T00:00:00Z`));
