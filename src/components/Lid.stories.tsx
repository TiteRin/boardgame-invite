import preview from "../../.storybook/preview.tsx";
import Lid from "./Lid.tsx";

const meta = preview.meta({
    title: "Design System/Composants/En-tête",
    component: Lid,
    parameters: {layout: "fullscreen"},
    decorators: [(Story) => <div className="pb-12"><Story/></div>],
});

export const Invitation = meta.story({
    args: {
        title: "La revanche du samedi",
        intro: "Camille t’invite à jouer",
    },
});

export const Admin = meta.story({
    args: {
        title: "Prépare ta soirée",
        tone: "petrol",
    },
});

export const Accueil = meta.story({
    args: {
        title: "On joue\u00a0?",
        intro: "Prépare ta soirée jeux de société et envoie une seule page à tes invités.",
        tone: "amber",
        wordmark: true,
    },
});

export const TitreLong = meta.story({
    name: "Titre long",
    args: {
        title: "Soirée jeux de société du Nouvel An chez Camille, avec les cousins, les voisins et tous les copains",
        intro: "Camille t’invite à jouer",
    },
});
