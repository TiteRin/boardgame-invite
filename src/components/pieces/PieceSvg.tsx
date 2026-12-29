import {clsx} from 'clsx';
import type {ReactNode} from 'react';
import {toneClass, type Tone} from "#/lib/tone.ts";

const sizes = {
    sm: 'size-7',
    md: 'size-11',
    lg: 'size-12',
}

export type PieceProps = {
    tone?: Tone;
    size?: keyof typeof sizes
};

type PieceSvgProps = PieceProps & {
    tone: Tone;
    children: ReactNode;
}


const PieceSvg = ({tone, size = "md", children}: PieceSvgProps) => (
    <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={clsx(
            toneClass[tone],
            sizes[size],
            "shrink-0 overflow-visible fill-(--tone)",
            "drop-shadow-[0_4px_0_var(--tone-edge)]"
        )}
    >
        {children}
    </svg>
);

export default PieceSvg;