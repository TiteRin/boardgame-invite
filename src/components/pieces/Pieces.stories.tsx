import preview from "../../../.storybook/preview.tsx";
import De from "./De.tsx";
import Pion from "./Pion.tsx";
import Tuile from "./Tuile.tsx";
import Carte from "./Carte.tsx";
import Jeton from "./Jeton.tsx";

const meta = preview.meta({
    title: "Design System/Fondations",
});

export const Tokens = meta.story({
    name: "Pièces de jeu",
    render: () => {
        const sizes = ['sm', 'md', 'lg'] as const;
        const pieces = [De, Pion, Tuile, Carte, Jeton];

        return (
            <div className="flex flex-col gap-4">
                { pieces.map(Piece => (
                    <div key={Piece.toString()} className="flex flex-row gap-4 items-center">
                        {
                            sizes.map(size => (
                                <Piece size={size} key={size} />
                            ))
                        }
                    </div>
                ))}
            </div>
        );
    }
});