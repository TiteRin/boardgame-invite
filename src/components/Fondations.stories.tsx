import preview from "../../.storybook/preview";
import {toneClass, toneList} from "#/lib/tone.ts";
import {clsx} from "clsx";

const meta = preview.meta({
    title: "Design System/Fondations",
});

export const Couleurs = meta.story({
    render: () => (
        <div className={"flex flex-col gap-2"}>
            <div className={"flex flex-row flex-wrap gap-2"}>
                <div
                    className={"tone-petrol bg-(--tone) text-(--tone-on) border-(--tone-edge) border-b-6 rounded-card p-4"}>petrol
                </div>
                <div
                    className={"tone-orange bg-(--tone) text-(--tone-on) border-(--tone-edge) border-b-6 rounded-card p-4"}>orange
                </div>
                <div
                    className={"tone-crimson bg-(--tone) text-(--tone-on) border-(--tone-edge) border-b-6 rounded-card p-4"}>crimson
                </div>
                <div
                    className={"tone-amber bg-(--tone) text-(--tone-on) border-(--tone-edge) border-b-6 rounded-card p-4"}>amber
                </div>
                <div
                    className={"tone-plum bg-(--tone) text-(--tone-on) border-(--tone-edge) border-b-6 rounded-card p-4"}>plum
                </div>
            </div>
            <div className={"flex flex-row flex-wrap gap-2"}>
                <div className={"bg-cream text-ink border-2 rounded-card p-4"}>cream</div>
                <div className={"bg-paper text-ink border-2 rounded-card p-4"}>paper</div>
                <div className={"bg-sand text-ink border-2 rounded-card p-4"}>sand</div>
                {/* Une couleur de contour : aucun texte n'est assez contrasté dessus */}
                <div className={"flex items-center gap-2"}>
                    <div className={"bg-bark border-2 rounded-card size-15"}></div>
                    bark
                </div>
                <div className={"bg-ink-soft text-cream border-2 rounded-card p-4"}>ink-soft</div>
                <div className={"bg-ink text-cream border-2 rounded-card p-4"}>ink</div>
            </div>
        </div>
    )
});

export const Titres = meta.story({
    render: () => (
        <div>
            <p className={"font-display text-wordmark"}>On joue ?</p>
            <p className={"font-display text-hero"}>La revanche</p>
            <h1 className={"font-display text-title"}>Qui commence ?</h1>
            <h2 className={"font-display text-section"}>Prépare ta soirée</h2>
            <h3 className={"font-display text-card"}>Prépare ta soirée</h3>
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Alias consectetur culpa dicta explicabo hic
                ipsum iste libero maiores maxime praesentium quae quasi quo quod quos reiciendis repellat repellendus
                soluta, voluptatem.
            </p>
        </div>
    )
});

export const Tons = meta.story({
    render: () => (
        <div className={"flex flex-row flex-wrap gap-2"}>
            {
                toneList.map(tone => (
                    <span key={tone} className={clsx(toneClass[tone], "bg-(--tone) border-(--tone-edge) text-(--tone-on) border-b-6 rounded-chip p-2")}>
                        {tone}
                    </span>
                ))
            }
        </div>
    )
});