import preview from '../../.storybook/preview';

import Field from './Field';

const meta = preview.meta({
    component: Field,
    args: {
        label: "Nom de votre événement : ",
    }
});

export const Default = meta.story({
    args: {
        placeholder: "Première soirée de 2027"
    },
});

export const WithError = meta.story({
    args: {
        error: "Le nom est obligatoire"
    }
});

export const WithHint = meta.story({
    args: {
        hint: "e.g. \"Soirée Aventuriers du Rail\" ou \"Les coincheurs contre-attaquent !\""
    }
});

export const Disabled = meta.story({
    args: {
        disabled: true,
    }
});

export const Required = meta.story({
    args: {
        required: true
    }
})

export const Vertical = meta.story({
    args: {
        orientation: "col"
    }
})

