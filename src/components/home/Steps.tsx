import pieceByTone from "#/components/pieces/pieceByTone.ts";
import type {Tone} from "#/lib/tone.ts";

type Step = {
    tone: Tone;
    title: string;
    text: string;
};

const steps: Step[] = [
    {tone: "orange", title: "Choisis les jeux", text: "Pour chacun, une description, une durée et le lien des règles."},
    {tone: "petrol", title: "Envoie le lien", text: "Tes invités ouvrent la page, sans créer de compte."},
    {tone: "crimson", title: "Jouez\u00a0!", text: "Tout le monde a déjà regardé les règles. Enfin, en théorie."},
];

const Steps = () => (
    <section className="flex flex-col gap-6">
        <h2 className="font-display text-section">Comment ça marche</h2>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(17rem,100%),1fr))] gap-7">
            {steps.map(({tone, title, text}) => {
                const Piece = pieceByTone[tone];
                return (
                    <li key={title} className="flex items-start gap-4">
                        <Piece tone={tone} size="lg"/>
                        <div className="flex min-w-0 flex-col gap-1">
                            <h3 className="font-display text-card">{title}</h3>
                            <p className="text-pretty">{text}</p>
                        </div>
                    </li>
                );
            })}
        </ol>
    </section>
);

export default Steps;
