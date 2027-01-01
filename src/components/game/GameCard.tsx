import {clsx} from "clsx";
import type {Game, GameLink} from "#/db/schema.ts";
import GameLinkChip from "#/components/game/GameLinkChip.tsx";
import Icon from "#/components/icons/Icon.tsx";
import pieceByTone from "#/components/pieces/pieceByTone.ts";
import {formatDuration, formatPlayers} from "#/lib/game-format.ts";
import {toneClass, type Tone} from "#/lib/tone.ts";

type GameCardProps = Pick<Game, "title" | "minPlayers" | "maxPlayers" | "duration" | "description"> & {
    tone: Tone;
    links?: Pick<GameLink, "id" | "url" | "label" | "category">[];
};

const GameCard = ({title, minPlayers, maxPlayers, duration, description, tone, links = []}: GameCardProps) => {
    const Piece = pieceByTone[tone];
    const players = formatPlayers(minPlayers, maxPlayers);

    return (
        <article
            className={clsx(
                toneClass[tone],
                "flex flex-col gap-3 p-5 mb-2 rounded-card",
                "bg-(--tone) text-(--tone-on) shadow-[0_8px_0_var(--tone-edge)]",
            )}
        >
            <div className="flex items-center gap-3.5">
                <Piece tone={tone} inverted/>
                <h3 className="min-w-0 wrap-anywhere font-display text-card">{title}</h3>
            </div>
            {(duration || players) && (
                <ul className="flex flex-wrap gap-x-4.5 gap-y-1 font-semibold">
                    {duration && (
                        <li className="inline-flex items-center gap-2"><Icon name="clock"/>{formatDuration(duration)}</li>
                    )}
                    {players && (
                        <li className="inline-flex items-center gap-2"><Icon name="people"/>{players}</li>
                    )}
                </ul>
            )}
            {description && <p>{description}</p>}
            {links.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                    {links.map(({id, ...link}) => (
                        <li key={id}><GameLinkChip {...link}/></li>
                    ))}
                </ul>
            )}
        </article>
    );
};

export default GameCard;
