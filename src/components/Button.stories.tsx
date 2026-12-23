import preview from '../../.storybook/preview';

import Button from './Button';

const meta = preview.meta({
    component: Button,
});

export const Primary = meta.story({
    args: {
        variant: 'primary',
        children: 'Bouton primaire',
    },
});

export const Secondary = meta.story({
    args: {
        variant: 'secondary',
        children: 'Bouton secondaire',
    }
});

export const Disabled = meta.story({
    args: {
        variant: 'primary',
        children: 'Bouton désactivé',
        disabled: true,
    }
});