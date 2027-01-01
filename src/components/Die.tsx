import {clsx} from "clsx";
import {toneClass, type Tone} from "#/lib/tone.ts";

const pips = [
    "col-start-1 row-start-1 motion-safe:animate-pip-a",
    "col-start-3 row-start-1 motion-safe:animate-pip-b",
    "col-start-2 row-start-2",
    "col-start-1 row-start-3 motion-safe:animate-pip-b",
    "col-start-3 row-start-3 motion-safe:animate-pip-a",
];

type DieProps = {
    label?: string;
    tone?: Tone;
};

/** Le dé qui roule pendant une attente. */
const Die = ({label = "Chargement", tone = "crimson"}: DieProps) => (
    <span
        role="img"
        aria-label={label}
        className={clsx(
            toneClass[tone],
            "inline-grid size-12 shrink-0 grid-cols-3 grid-rows-3 rounded-chip p-[0.45rem]",
            "bg-(--tone) shadow-[0_4px_0_var(--tone-edge)] motion-safe:animate-tumble",
        )}
    >
        {pips.map((className) => (
            <span key={className} className={clsx("size-2 place-self-center rounded-full bg-(--tone-on)", className)}/>
        ))}
    </span>
);

export default Die;
