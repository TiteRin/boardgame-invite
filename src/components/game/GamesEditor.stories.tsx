import {expect} from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import GamesEditor from "./GamesEditor.tsx";
import {sampleEvening} from "#/components/pages/sample.ts";

const meta = preview.meta({
    title: "Design System/Composants/Éditeur de jeux",
    component: GamesEditor,
    decorators: [(Story) => <div className="max-w-xl"><Story/></div>],
});

export const Vide = meta.story({});

export const Rempli = meta.story({
    args: {games: sampleEvening.games},
});

export const TitreEnDirect = meta.story({
    name: "Le titre suit la saisie",
    play: async ({canvas, userEvent}) => {
        await expect(canvas.getByRole("heading", {name: "Jeu 1"})).toBeVisible();
        await userEvent.type(canvas.getByRole("textbox", {name: "Nom du jeu"}), "Azul");
        await expect(canvas.getByRole("heading", {name: "Azul"})).toBeVisible();
    },
});

export const AjoutEtRetrait = meta.story({
    name: "Ajouter et retirer un jeu",
    args: {games: sampleEvening.games.slice(0, 2)},
    play: async ({canvas, userEvent}) => {
        const add = canvas.getByRole("button", {name: "Ajouter un jeu"});

        await userEvent.click(add);
        const names = canvas.getAllByRole("textbox", {name: "Nom du jeu"});
        await expect(names).toHaveLength(3);
        await expect(names[2]).toHaveFocus();
        await userEvent.type(names[2], "Dixit");

        await userEvent.click(canvas.getAllByRole("button", {name: "Retirer ce jeu"})[0]);
        await expect(canvas.getAllByRole("heading").map((heading) => heading.textContent)).toEqual(["Azul", "Dixit"]);
        await expect(add).toHaveFocus();
    },
});

export const AjoutDeLien = meta.story({
    name: "Ajouter un lien",
    play: async ({canvas, userEvent}) => {
        await userEvent.click(canvas.getByRole("button", {name: "Ajouter un lien"}));
        await expect(canvas.getByRole("group", {name: "Lien 2"})).toBeInTheDocument();
    },
});
