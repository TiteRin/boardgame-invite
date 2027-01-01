import type {ReactNode} from "react";

type EveningListProps = {
    /** Des `EveningRow`. Sans aucune soirée, ne pas afficher la liste : la première visite reste simple. */
    children: ReactNode;
};

const EveningList = ({children}: EveningListProps) => (
    <section className="flex flex-col gap-4">
        <h2 className="font-display text-section">Tes soirées</h2>
        <ul className="flex flex-col gap-3.5">{children}</ul>
        <p className="text-ink-soft">
            Cette liste n’existe que dans ce navigateur. Garde aussi tes liens admin ailleurs.
        </p>
    </section>
);

export default EveningList;
