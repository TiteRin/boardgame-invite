import type {FormEvent} from "react";
import preview from "../../../.storybook/preview.tsx";
import EveningRow from "#/components/home/EveningRow.tsx";
import HomePage from "#/components/pages/HomePage.tsx";
import SetupPage from "#/components/pages/SetupPage.tsx";
import SharePage from "#/components/pages/SharePage.tsx";
import {emptyEvening, sampleEvening} from "#/components/pages/sample.ts";
import {toneAt} from "#/lib/tone.ts";

const meta = preview.meta({
    title: "Design System/Pages",
    parameters: {layout: "fullscreen"},
    decorators: [(Story) => <div className="min-h-screen bg-cream text-ink"><Story/></div>],
});

const stay = (event: FormEvent) => event.preventDefault();

const footerLinks = [
    {label: "Code source sur GitHub", href: "https://github.com/"},
    {label: "Mentions légales", href: "/mentions-legales"},
];

const setup = {
    adminUrl: "https://onjoue.example/admin/3f2b8c1e-5d4a-4e7b-9c60-1a2b3c4d5e6f",
    publicUrl: "https://onjoue.example/e/a1b2c3d4e5",
    toolShortcuts: [{name: "Framadate", href: "https://framadate.org"}],
    onSubmit: stay,
};

export const Accueil = meta.story({
    render: () => (
        <HomePage
            onSubmit={stay}
            footerLinks={footerLinks}
            evenings={["La revanche du samedi", "Galette et petits chevaux"].map((name, index) => (
                <EveningRow key={name} name={name} tone={toneAt(index)} href="#"/>
            ))}
        />
    ),
});

export const PremiereVisite = meta.story({
    name: "Accueil, première visite",
    render: () => <HomePage onSubmit={stay} footerLinks={footerLinks}/>,
});

export const CreationEnCours = meta.story({
    name: "Accueil, création en cours",
    render: () => <HomePage onSubmit={stay} pending/>,
});

export const Prepare = meta.story({
    name: "Prépare ta soirée",
    render: () => <SetupPage {...setup} evening={sampleEvening}/>,
});

export const PrepareVide = meta.story({
    name: "Prépare ta soirée, juste créée",
    render: () => <SetupPage {...setup} evening={emptyEvening}/>,
});

export const PrepareErreurs = meta.story({
    name: "Prépare ta soirée, avec erreurs",
    render: () => (
        <SetupPage
            {...setup}
            evening={emptyEvening}
            errors={{
                hostName: "Dis à tes invités qui les invite.",
                place: "Dis à tes invités où venir.",
                "tool-0-url": "L’adresse doit commencer par https://",
                "game-0-title": "Donne un nom à ce jeu.",
            }}
        />
    ),
});

export const Partage = meta.story({
    render: () => <SharePage {...sampleEvening}/>,
});

export const PartageMinimal = meta.story({
    name: "Partage, rien de renseigné",
    render: () => <SharePage {...emptyEvening}/>,
});
