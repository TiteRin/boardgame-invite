import preview from '../../../.storybook/preview.tsx';

import Button, { buttonClass } from './Button.tsx';

const meta = preview.meta({
    title: 'Design System/Composants/Boutons',
    component: Button,
});

export const Primary = meta.story({
    args: {
        variant: 'primary',
        children: 'Bouton primaire',
    },
});

export const Paper = meta.story({
    args: {
        variant: 'paper',
        children: 'Bouton paper',
    },
});

export const Ghost = meta.story({
    args: {
        variant: 'ghost',
        children: 'Bouton ghost',
    },
});

export const Cream = meta.story({
    args: {
        variant: 'cream',
        children: 'Bouton crème',
    },
});

export const Petit = meta.story({
    args: {
        size: 'sm',
        children: 'Petit bouton',
    },
});

export const Disabled = meta.story({
    args: {
        children: 'Bouton désactivé',
        disabled: true
    }
});

export const Lien = meta.story({
    render: () => (
        <a href="#" className={buttonClass()}>Lien bouton</a>
    )
})