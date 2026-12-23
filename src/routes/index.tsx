import {createFileRoute, useNavigate} from '@tanstack/react-router'
import {useState} from "react";
import {createEventSchema} from "#/lib/event-input.ts";
import {createEvent} from "#/server/events.ts";

export const Route = createFileRoute('/')({component: Home})

function Home() {

    const [error, setError] = useState<string | null>(null);
    const [pending, setPending] = useState<boolean>(false);

    const navigate = useNavigate();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setPending(true);

        const form = new FormData(event.currentTarget)
        const title = form.get('title');

        const result = createEventSchema.safeParse({title})

        if (!result.success) {
            setError(result.error.issues[0].message);
            setPending(false);
            return;
        }

        try {
            const {adminToken} = await createEvent({data: result.data});
            await navigate({ to: '/admin/$token', params: { token: adminToken }});
        } catch (err) {
            setError("Erreur réseau");
        } finally {
            setPending(false);
        }
    };

    return (
        <div className="p-8 flex flex-col gap-1">
            <h1 className="text-4xl font-bold font-display text-center">Boardgame Invite</h1>
            <form onSubmit={handleSubmit}>
                <p className={"flex flex-row gap-1"}>
                    <label htmlFor="event-name">Nom de votre soirée</label>
                    <input type="text" name="title" id="event-name" required maxLength={100}
                           placeholder="Soirée Aventuriers du Rail !"/>
                </p>
                { error && (
                    <p>{error}</p>
                )}
                <p>
                    <button type="submit" disabled={pending}>
                        Créer mon événement
                    </button>
                </p>
            </form>
        </div>
    )
}
