import preview from "../../../.storybook/preview.tsx";
import {toneList, toneClass} from "#/lib/tone.ts";
import pieceByTone from "#/components/pieces/pieceByTone.ts";
import {clsx} from "clsx";

const meta = preview.meta({
    title: "Design System/Fondations",
});

export const Tokens = meta.story({
    name: "Pièces de jeu",
    render: () => {
        const sizes = ['sm', 'md', 'lg'] as const;

        return (
            <div className="flex flex-col gap-4">
                {toneList.map((tone) => {
                    const className = toneClass[tone];
                    const Piece = pieceByTone[tone];
                    return (
                        <div key={tone} className="flex flex-row flex-wrap gap-4 items-center">
                            {
                                sizes.map(size => (
                                    <div className={clsx(className, "flex flex-row gap-2")} key={`${tone}-${size}`}>
                                        <div className={clsx("bg-(--tone-on) p-2 rounded-card")}>
                                            <Piece size={size}/>
                                        </div>
                                        <div className={clsx("bg-(--tone) p-2 rounded-card")}>
                                            <Piece size={size} inverted={true}/>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    )
                })}
            </div>
        );
    }
});