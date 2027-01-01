import {clsx} from "clsx";
import type {ComponentProps} from "react";
import Icon from "#/components/icons/Icon.tsx";
import pieceByTone from "#/components/pieces/pieceByTone.ts";
import type {Tone} from "#/lib/tone.ts";

type EveningRowProps = Omit<ComponentProps<"a">, "children"> & {
    name: string;
    tone: Tone;
};

/** Une soirée, à placer dans `EveningList`. Dans l'appli : `createLink(EveningRow)` en fait un lien TanStack Router. */
const EveningRow = ({name, tone, className, ...props}: EveningRowProps) => {
    const Piece = pieceByTone[tone];

    return (
        <li>
            <a
                {...props}
                className={clsx(
                    "group flex items-center gap-3.5 min-h-18 mb-1.5 px-4.5 py-3.5 rounded-card",
                    "bg-paper text-ink shadow-[0_6px_0_var(--color-sand)]",
                    "transition duration-100 motion-reduce:transition-none",
                    "hover:translate-y-px hover:shadow-[0_5px_0_var(--color-sand)]",
                    "active:translate-y-1.5 active:shadow-none",
                    "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-petrol",
                    className,
                )}
            >
                <Piece tone={tone}/>
                <span className="grow min-w-0 wrap-anywhere font-display text-card">{name}</span>
                <Icon
                    name="arrow"
                    className="text-petrol transition duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />
            </a>
        </li>
    );
};

export default EveningRow;
