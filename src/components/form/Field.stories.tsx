import preview from '../../../.storybook/preview.tsx';

import Field from './Field.tsx';

const meta = preview.meta({
    component: Field,
    args: {
        label: "Nom de votre événement : ",
    }
});

export const Default = meta.story({
    render: () => {

        const label = "Nom de la soirée";

        return (
            <div className="flex flex-col gap-4">
                <Field label={label}/>
                <Field label={label} required/>
                <Field label={label} hint={"e.g. La Revanche de la Belle"}/>
                <Field label={label} error={"Donne un nom à ce jeu"}/>
                <Field label={label} disabled/>
                <Field label={label} hint={"e.g. La Revanche de la Belle"} error={"Donne un nom à ce jeu"} required/>
            </div>
        )
    }
});

