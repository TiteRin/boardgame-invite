import type {Evening} from "#/lib/evening.ts";

/** De fausses données, pour les stories seulement. */
export const sampleEvening: Evening = {
    title: "La revanche du samedi",
    hostName: "Camille",
    date: "2027-01-16",
    place: "Chez Camille, 12 rue des Lilas, 2e étage",
    tools: [{category: "items", url: "https://example.com/liste"}],
    games: [
        {
            id: 1,
            title: "Les Aventuriers du Rail",
            minPlayers: 2,
            maxPlayers: 5,
            duration: 60,
            description: "On relie des villes en posant des wagons, et on croise les doigts pour que personne ne prenne notre ligne.",
            links: [
                {id: 1, category: "rules", url: "https://example.com/regles.pdf", label: null},
                {id: 2, category: "tutorial", url: "https://example.com/video", label: null},
            ],
        },
        {
            id: 2,
            title: "Azul",
            minPlayers: 2,
            maxPlayers: 4,
            duration: 45,
            description: "On compose une mosaïque, tuile par tuile. Joli, calme, et plus sournois qu’il n’en a l’air.",
            links: [{id: 3, category: "tutorial", url: "https://example.com/video", label: null}],
        },
        {
            id: 3,
            title: "Dixit",
            minPlayers: 3,
            maxPlayers: 6,
            duration: 30,
            description: "Une carte, une phrase mystérieuse, et tout le monde essaie de deviner. Parfait pour finir la soirée.",
            links: [{id: 4, category: "other", url: "https://example.com/dixit", label: null}],
        },
    ],
};

export const emptyEvening: Evening = {
    title: "La revanche du samedi",
    hostName: null,
    date: null,
    place: null,
    tools: [],
    games: [],
};
