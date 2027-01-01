import {createFileRoute, useNavigate} from '@tanstack/react-router'
import {useState} from "react";
import {createEventSchema} from "#/lib/event-input.ts";
import {createEvent} from "#/server/events.ts";
import HomePage from "#/components/pages/HomePage.tsx";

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

    return <HomePage onSubmit={handleSubmit} error={error ?? undefined} pending={pending}/>;
}
