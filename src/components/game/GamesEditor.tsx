import {useRef, useState} from "react";
import AddSlot from "#/components/form/AddSlot.tsx";
import GameEditor from "#/components/game/GameEditor.tsx";
import type {EveningGame} from "#/lib/evening.ts";
import type {FormErrors} from "#/lib/form-errors.ts";

type GamesEditorProps = {
    games?: EveningGame[];
    errors?: FormErrors;
};

type Row = {
    /** Ne change jamais, même si un jeu placé avant est retiré : la saisie reste dans le bon éditeur. */
    key: number;
    game?: EveningGame;
    isNew?: boolean;
};

const GamesEditor = ({games = [], errors}: GamesEditorProps) => {
    const [rows, setRows] = useState<Row[]>(() =>
        games.length > 0 ? games.map((game, key) => ({key, game})) : [{key: 0}],
    );
    const nextKey = useRef(rows.length);
    const addButton = useRef<HTMLButtonElement>(null);

    const addRow = () => {
        const key = nextKey.current++;
        setRows([...rows, {key, isNew: true}]);
    };

    const removeRow = (key: number) => {
        setRows(rows.filter((row) => row.key !== key));
        // Le bouton cliqué disparaît : sans cela, le focus clavier repartirait en haut de la page.
        addButton.current?.focus();
    };

    return (
        <div className="flex flex-col gap-5">
            {rows.map(({key, game, isNew}, index) => (
                <GameEditor
                    key={key}
                    name={`game-${key}`}
                    index={index}
                    game={game}
                    errors={errors}
                    autoFocus={isNew}
                    onRemove={() => removeRow(key)}
                />
            ))}
            <AddSlot ref={addButton} onClick={addRow}>Ajouter un jeu</AddSlot>
        </div>
    );
};

export default GamesEditor;
