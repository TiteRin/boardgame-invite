import preview from "../../../.storybook/preview.tsx";
import EveningList from "./EveningList.tsx";
import EveningRow from "./EveningRow.tsx";
import Footer from "./Footer.tsx";
import Steps from "./Steps.tsx";
import {toneAt} from "#/lib/tone.ts";

const meta = preview.meta({
    title: "Design System/Composants/Accueil",
    parameters: {layout: "fullscreen"},
    decorators: [(Story) => <div className="bg-cream text-ink"><Story/></div>],
});

const evenings = [
    "La revanche du samedi",
    "Galette et petits chevaux",
    "Soirée jeux de société du Nouvel An chez Camille, avec les cousins et les voisins",
];

export const Soirees = meta.story({
    name: "Tes soirées",
    render: () => (
        <div className="max-w-xl p-5">
            <EveningList>
                {evenings.map((name, index) => (
                    <EveningRow key={name} name={name} tone={toneAt(index)} href="#"/>
                ))}
            </EveningList>
        </div>
    ),
});

export const Etapes = meta.story({
    name: "Comment ça marche",
    render: () => <div className="p-5"><Steps/></div>,
});

export const PiedDePage = meta.story({
    name: "Pied de page",
    render: () => (
        <div className="pt-12">
            <Footer links={[
                {label: "Code source sur GitHub", href: "https://github.com/"},
                {label: "Mentions légales", href: "/mentions-legales"},
            ]}/>
        </div>
    ),
});
