import {useState, type ComponentProps} from "react";
import Die from "#/components/Die.tsx";
import Button from "#/components/form/Button.tsx";
import Field from "#/components/form/Field.tsx";
import GamesEditor from "#/components/game/GamesEditor.tsx";
import Lid from "#/components/Lid.tsx";
import LinksPanel from "#/components/links/LinksPanel.tsx";
import ToolsEditor from "#/components/tools/ToolsEditor.tsx";
import type {Evening} from "#/lib/evening.ts";
import type {FormErrors} from "#/lib/form-errors.ts";

type SetupPageProps = {
    evening: Evening;
    adminUrl: string;
    publicUrl: string;
    toolShortcuts: ComponentProps<typeof ToolsEditor>["shortcuts"];
    onSubmit: ComponentProps<"form">["onSubmit"];
    errors?: FormErrors;
    pending?: boolean;
};

/** « Prépare ta soirée » : la page admin. */
const SetupPage = (
    {
        evening,
        adminUrl,
        publicUrl,
        toolShortcuts,
        onSubmit,
        errors = {},
        pending = false,
    }: SetupPageProps) => {

    const [hostName, setHostName] = useState(evening.hostName ?? "");

    return (
        <>
            <Lid title="Prépare ta soirée" tone="petrol"/>
            <main className="mx-auto max-w-xl px-5 pt-16 pb-12">
                <form onSubmit={onSubmit} className="flex flex-col gap-6">
                    <LinksPanel adminUrl={adminUrl} publicUrl={publicUrl}/>

                    <h2 className="mt-4 font-display text-section">La soirée</h2>
                    <Field
                        label="Ton nom"
                        name="hostName"
                        placeholder="Camille"
                        required
                        maxLength={50}
                        value={hostName}
                        onChange={(event) => setHostName(event.target.value)}
                        hint={`Tes invités liront «\u00a0${hostName.trim() || "Camille"} t’invite à jouer\u00a0».`}
                        error={errors.hostName}
                    />
                    <Field
                        label="Nom de la soirée"
                        name="title"
                        required
                        maxLength={100}
                        defaultValue={evening.title}
                        error={errors.title}
                    />
                    <Field label="Date" name="date" type="date" defaultValue={evening.date ?? undefined} error={errors.date}/>
                    <Field
                        label="Lieu"
                        name="place"
                        required
                        defaultValue={evening.place ?? undefined}
                        hint="L’adresse, l’étage, le code de la porte"
                        error={errors.place}
                    />

                    <div className="mt-4">
                        <ToolsEditor shortcuts={toolShortcuts} links={evening.tools} errors={errors}/>
                    </div>

                    <h2 className="mt-4 font-display text-section">Les jeux</h2>
                    <GamesEditor games={evening.games} errors={errors}/>

                    <Button type="submit" className="w-full" disabled={pending}>Enregistrer ma soirée</Button>
                    {pending && <div className="flex justify-center pt-4"><Die label="Enregistrement en cours"/></div>}
                </form>
            </main>
        </>
    );
};

export default SetupPage;
