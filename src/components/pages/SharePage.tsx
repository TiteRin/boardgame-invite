import type {ReactNode} from "react";
import GameList from "#/components/game/GameList.tsx";
import Lid from "#/components/Lid.tsx";
import ToolButtons from "#/components/tools/ToolButtons.tsx";
import type {Evening} from "#/lib/evening.ts";
import {formatDate} from "#/lib/format-date.ts";
import {httpHost} from "#/lib/http-host.ts";

const Section = ({title, children}: { title: string; children: ReactNode }) => (
    <section className="flex flex-col gap-3">
        <h2 className="font-display text-section">{title}</h2>
        {children}
    </section>
);

/** L'invitation, telle que les invités la voient. N'affiche que ce qui est renseigné. */
const SharePage = ({title, hostName, date, place, tools, games}: Evening) => {
    const visibleTools = tools.filter(({url}) => httpHost(url) !== null);

    return (
        <>
            <Lid title={title} intro={hostName ? `${hostName} t’invite à jouer` : undefined}/>
            <main className="mx-auto flex max-w-5xl flex-col gap-11 px-5 pt-16 pb-14">
                {date && (
                    <Section title={"On joue quand\u00a0?"}>
                        <p className="text-lg first-letter:uppercase">{formatDate(date)}</p>
                    </Section>
                )}
                {place && (
                    <Section title={"On se retrouve où\u00a0?"}>
                        <p className="text-lg wrap-anywhere">{place}</p>
                    </Section>
                )}
                {visibleTools.length > 0 && (
                    <Section title="Pour s’organiser"><ToolButtons links={visibleTools}/></Section>
                )}
                {games.length > 0 && (
                    <Section title="Au programme"><GameList games={games}/></Section>
                )}
            </main>
        </>
    );
};

export default SharePage;
