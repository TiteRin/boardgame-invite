import preview from "../../.storybook/preview";

const meta = preview.meta({
    title: "Design System/Fondations",
});

export const Couleurs = meta.story({
    render: () => (
        <div className={"flex flex-col gap-2"}>
            <div className={"flex flex-row gap-2"}>
                <div className={"bg-petrol text-cream border-petrol-edge border-2 rounded-card p-4"}>petrol</div>
                <div className={"bg-orange text-ink border-orange-edge border-2 rounded-card p-4"}>orange</div>
                <div className={"bg-crimson text-cream border-crimson-edge border-2 rounded-card p-4"}>crimson</div>
                <div className={"bg-amber text-ink border-amber-edge border-2 rounded-card p-4"}>amber</div>
                <div className={"bg-plum text-cream border-plum-edge border-2 rounded-card p-4"}>plum</div>
            </div>
            <div className={"flex flex-row gap-2"}>
                <div className={"bg-cream text-ink border-2 rounded-card p-4"}>cream</div>
                <div className={"bg-paper text-ink border-2 rounded-card p-4"}>paper</div>
                <div className={"bg-sand text-ink border-2 rounded-card p-4"}>sand</div>
                <div className={"bg-bark text-ink border-2 rounded-card p-4"}>bark</div>
                <div className={"bg-ink-soft text-cream border-2 rounded-card p-4"}>ink-soft</div>
                <div className={"bg-ink text-cream border-2 rounded-card p-4"}>ink</div>
            </div>
        </div>
    )
});

export const Titres = meta.story({
    render: () => (
        <div>
            <h1 className={"font-display text-title"}>Qui commence ?</h1>
            <h2 className={"font-display text-section"}>Prépare ta soirée</h2>
            <h3 className={"font-display text-card"}>Prépare ta soirée</h3>
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias consectetur culpa dicta explicabo hic ipsum iste libero maiores maxime praesentium quae quasi quo quod quos reiciendis repellat repellendus soluta, voluptatem.
            </p>
        </div>
    )
});