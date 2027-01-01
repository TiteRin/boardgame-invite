import {buttonClass} from "#/components/form/Button.tsx";
import Icon from "#/components/icons/Icon.tsx";
import type {ToolCategory, ToolLink} from "#/lib/evening.ts";
import {httpHost} from "#/lib/http-host.ts";

/** Les outils de la soirée, côté invités. Les adresses qui ne sont pas en http(s) sont ignorées. */
const ToolButtons = ({links}: { links: ToolLink[] }) => (
    <ul className="flex flex-wrap gap-4">
        {links.map(({category, url}, index) => {
            const host = httpHost(url);
            if (host === null) return null;

            const labels: Record<ToolCategory, string> = {
                date: "Voter pour la date",
                items: "Dire ce que j’apporte",
                other: host,
            };

            return (
                <li key={index}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className={buttonClass({variant: "paper"})}>
                        <span className="min-w-0 wrap-anywhere">{labels[category]}</span>
                        <Icon name="external"/>
                    </a>
                </li>
            );
        })}
    </ul>
);

export default ToolButtons;
