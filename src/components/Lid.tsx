import {clsx} from "clsx";
import type {ComponentType} from "react";
import Carte from "#/components/pieces/Carte.tsx";
import De from "#/components/pieces/De.tsx";
import Jeton from "#/components/pieces/Jeton.tsx";
import type {PieceProps} from "#/components/pieces/PieceSvg.tsx";
import Pion from "#/components/pieces/Pion.tsx";
import Tuile from "#/components/pieces/Tuile.tsx";
import {toneClass, type Tone} from "#/lib/tone.ts";

/** Accueil, page admin, invitation. */
type LidTone = Extract<Tone, "amber" | "petrol" | "plum">;

type LidPiece = PieceProps & {
    Piece: ComponentType<PieceProps>;
    className?: string;
};

const brightPieces: LidPiece[] = [
    {Piece: De, tone: "orange", size: "xl", className: "-rotate-12"},
    {Piece: Tuile, tone: "amber", size: "xl"},
    {Piece: Pion, tone: "orange", size: "2xl"},
    {Piece: Carte, tone: "amber", size: "xl", className: "rotate-10"},
];

/** Les pièces posées sur le bord doivent se détacher de l'en-tête : leurs tons dépendent du sien. */
const piecesByTone: Record<LidTone, LidPiece[]> = {
    amber: [
        {Piece: De, tone: "crimson", size: "xl", className: "-rotate-12"},
        {Piece: Jeton, tone: "plum", size: "xl"},
        {Piece: Pion, tone: "petrol", size: "2xl"},
        {Piece: Carte, tone: "crimson", size: "xl", className: "rotate-10"},
    ],
    petrol: brightPieces,
    plum: brightPieces,
};

/** L'ordre de chute : le pion d'abord, puis le dé, la carte et la deuxième pièce. */
const dropOrder = [1, 3, 0, 2];

type LidProps = {
    title: string;
    intro?: string;
    tone?: LidTone;
    /** Page d'accueil : titre géant, avec l'introduction dessous. */
    wordmark?: boolean;
};

const Lid = ({title, intro, tone = "plum", wordmark = false}: LidProps) => {
    const introLine = intro && <p className="max-w-lg text-lg font-medium text-pretty">{intro}</p>;

    return (
        <header
            className={clsx(
                toneClass[tone],
                "relative mb-2.5 px-5 pt-6 pb-18 rounded-b-lid",
                "bg-(--tone) text-(--tone-on) shadow-[0_10px_0_var(--tone-edge)]",
            )}
        >
            <div className="mx-auto flex max-w-5xl flex-col gap-5">
                {!wordmark && introLine}
                <h1 className={clsx("font-display wrap-anywhere text-balance", wordmark ? "text-wordmark" : "text-hero")}>
                    {title}
                </h1>
                {wordmark && introLine}
            </div>
            <div className="pointer-events-none absolute inset-x-5 -bottom-6 flex items-end justify-center gap-[clamp(0.5rem,3vw,1.5rem)]">
                {piecesByTone[tone].map(({Piece, className, ...piece}, index) => (
                    <div
                        key={index}
                        className={clsx("motion-safe:animate-drop", className)}
                        style={{animationDelay: `${dropOrder[index] * 90 + 150}ms`}}
                    >
                        <Piece {...piece}/>
                    </div>
                ))}
            </div>
        </header>
    );
};

export default Lid;
