import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/$token")({
    component: EventPage
})

function EventPage() {
    return <>Hello World</>;
}