import preview from "../../../.storybook/preview.tsx";
import GameCard from "./GameCard.tsx";
import {toneList} from "#/lib/tone.ts";

const meta = preview.meta({
    title: "Design System/Composants/Carte de jeu",
    component: GameCard,
    args: {
        tone: "petrol",
        title: "Les Aventuriers du Rail",
        minPlayers: 2,
        maxPlayers: 5,
        duration: 60,
        description: "On relie des villes en posant des wagons, et on croise les doigts pour que personne ne prenne notre ligne.",
        links: [
            {id: 1, category: "rules", url: "https://example.com/regles.pdf", label: null},
            {id: 2, category: "tutorial", url: "https://example.com/video", label: null},
            {id: 3, category: "other", url: "https://www.example.com/avis", label: null},
        ],
    },
});

export const Complete = meta.story({name: "Complète"});

export const Minimale = meta.story({
    args: {
        title: "Dixit",
        minPlayers: null,
        maxPlayers: null,
        duration: null,
        description: null,
        links: [],
    },
});

export const TextesLongs = meta.story({
    name: "Textes longs",
    args: {
        tone: "orange",
        title: "Donaudampfschifffahrtsgesellschaft, l’extension de l’extension du jeu de base",
        minPlayers: 3,
        maxPlayers: null,
        links: [
            {id: 1, category: "rules", url: "https://example.com/regles.pdf", label: "Les règles complètes traduites en français par la communauté"},
            {id: 2, category: "other", url: "https://un-sous-domaine-vraiment-tres-long.example-de-site.com", label: null},
        ],
    },
});

export const Tons = meta.story({
    render: (args) => (
        <div className="flex flex-col gap-4">
            {toneList.map((tone) => <GameCard key={tone} {...args} tone={tone}/>)}
        </div>
    ),
});
