import preview from '../../../.storybook/preview.tsx';

import Field from './Field.tsx';
import Textarea from './Textarea.tsx';

const meta = preview.meta({
    title: 'Design System/Composants/Formulaire'
});

export const Fields = meta.story({
    name: "Field",
    render: () => {

        const label = "Nom de la soirée";

        return (
            <div className="flex flex-col gap-4">
                <Field label={label}/>
                <Field label={label} placeholder={"Un texte court"}/>
                <Field label={label} required/>
                <Field label={label} hint={"e.g. La Revanche de la Belle"}/>
                <Field label={label} error={"Donne un nom à ce jeu"}/>
                <Field label={label} disabled/>
                <Field label={label} hint={"e.g. La Revanche de la Belle"} error={"Donne un nom à ce jeu"} required/>
            </div>
        )
    }
});

export const FieldsType = meta.story({
    name: "Field/Type",
    render: () => (
        <div className="flex flex-col gap-4">
            <Field label={"Date de la soirée"} type={"date"}/>
            <Field label={"Lien vers les règles"} type={"url"}/>
            <Field label={"Rechercher un jeu"} type={"search"}/>
            <Field label={"Nombre de joueurs"} type={"number"}/>
        </div>
    )
})

export const Textareas = meta.story({
    name: "Textarea",
    render: () => {

        const label = "Description du jeu";

        return (
            <div className="flex flex-col gap-4">
                <Textarea label={label}/>
                <Textarea label={label} placeholder={"Principes de base, genre, etc."}/>
                <Textarea label={label} required/>
                <Textarea label={label} hint={"e.g. La Revanche de la Belle"}/>
                <Textarea label={label} error={"Donne un nom à ce jeu"}/>
                <Textarea label={label} disabled/>
                <Textarea label={label} hint={"e.g. La Revanche de la Belle"} error={"Donne un nom à ce jeu"} required/>
                <Textarea label={label} hint={"e.g. La Revanche de la Belle"} error={"Donne un nom à ce jeu"} readOnly/>
            </div>
        )
    }
});

