import {clsx} from "clsx";
import {useId, useState} from "react";
import Field from "#/components/form/Field.tsx";
import LinksEditor from "#/components/form/LinksEditor.tsx";
import Textarea from "#/components/form/Textarea.tsx";
import Icon from "#/components/icons/Icon.tsx";
import pieceByTone from "#/components/pieces/pieceByTone.ts";
import type {GameLink} from "#/db/schema.ts";
import type {EveningGame} from "#/lib/evening.ts";
import type {FormErrors} from "#/lib/form-errors.ts";
import {toneAt, toneClass} from "#/lib/tone.ts";

const linkTypes: Record<GameLink["category"], string> = {
    rules: "Règles",
    tutorial: "Vidéo",
    other: "Autre",
};

type GameEditorProps = {
    /** Le préfixe des champs : `game-0` donne `game-0-title`, `game-0-link-0-url`… */
    name: string;
    /** La position dans la liste : elle donne le ton, la pièce et le titre « Jeu 2 ». */
    index: number;
    game?: EveningGame;
    errors?: FormErrors;
    autoFocus?: boolean;
    onRemove: () => void;
};

const GameEditor = ({name, index, game, errors = {}, autoFocus, onRemove}: GameEditorProps) => {
    const headingId = useId();
    const [title, setTitle] = useState(game?.title ?? "");
    const tone = toneAt(index);
    const Piece = pieceByTone[tone];

    return (
        <div
            role="group"
            aria-labelledby={headingId}
            className={clsx(
                "mb-1.5 overflow-clip rounded-card bg-paper shadow-[0_6px_0_var(--color-sand)]",
                "transition duration-400 ease-settle motion-reduce:transition-none",
                "starting:translate-y-6 starting:-rotate-2 starting:opacity-0",
            )}
        >
            <div className={clsx(toneClass[tone], "flex items-center gap-3 bg-(--tone) py-2 pr-2 pl-4 text-(--tone-on)")}>
                <Piece tone={tone} size="sm" inverted/>
                <h3 id={headingId} className="min-w-0 grow font-display text-card wrap-anywhere">
                    {title.trim() || `Jeu ${index + 1}`}
                </h3>
                <button
                    type="button"
                    aria-label="Retirer ce jeu"
                    aria-describedby={headingId}
                    onClick={onRemove}
                    className="inline-grid size-11 shrink-0 cursor-pointer place-items-center rounded-chip hover:bg-(--tone-edge) hover:text-cream focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-current"
                >
                    <Icon name="trash"/>
                </button>
            </div>
            <div className="flex flex-col gap-4.5 px-4 pt-4.5 pb-5">
                <Field
                    label="Nom du jeu"
                    name={`${name}-title`}
                    required
                    maxLength={100}
                    autoFocus={autoFocus}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    error={errors[`${name}-title`]}
                />
                <Textarea
                    label="Description"
                    name={`${name}-description`}
                    placeholder="De quoi donner envie en deux phrases"
                    defaultValue={game?.description ?? undefined}
                    error={errors[`${name}-description`]}
                />
                <Field
                    label="Durée en minutes"
                    name={`${name}-duration`}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    placeholder="45"
                    defaultValue={game?.duration ?? undefined}
                    error={errors[`${name}-duration`]}
                />
                <div className="grid grid-cols-2 items-start gap-3">
                    <Field
                        label="Joueurs min."
                        name={`${name}-minPlayers`}
                        type="number"
                        inputMode="numeric"
                        min={1}
                        placeholder="2"
                        defaultValue={game?.minPlayers ?? undefined}
                        error={errors[`${name}-minPlayers`]}
                    />
                    <Field
                        label="Joueurs max."
                        name={`${name}-maxPlayers`}
                        type="number"
                        inputMode="numeric"
                        min={1}
                        placeholder="5"
                        defaultValue={game?.maxPlayers ?? undefined}
                        error={errors[`${name}-maxPlayers`]}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <p className="text-lg font-bold">Liens</p>
                    <LinksEditor
                        label="Lien"
                        name={`${name}-link`}
                        types={linkTypes}
                        links={game?.links}
                        errors={errors}
                    />
                </div>
            </div>
        </div>
    );
};

export default GameEditor;
