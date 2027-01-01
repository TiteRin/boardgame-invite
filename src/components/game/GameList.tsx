import GameCard from "#/components/game/GameCard.tsx";
import type {EveningGame} from "#/lib/evening.ts";
import {toneAt} from "#/lib/tone.ts";

/** Les cartes arrivent une par une. */
const GameList = ({games}: { games: EveningGame[] }) => (
    <div className="grid items-start gap-5 md:grid-cols-3">
        {games.map(({id, ...game}, index) => (
            <div
                key={id}
                className="min-w-0 motion-safe:animate-deal"
                style={{animationDelay: `${index * 90 + 250}ms`}}
            >
                <GameCard {...game} tone={toneAt(index)}/>
            </div>
        ))}
    </div>
);

export default GameList;
