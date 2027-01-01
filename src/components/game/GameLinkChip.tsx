import type {GameLink} from "#/db/schema.ts";
import Icon, {type IconName} from "#/components/icons/Icon.tsx";
import {httpHost} from "#/lib/http-host.ts";

type GameLinkChipProps = Pick<GameLink, "url" | "label" | "category">;

const icons: Record<GameLink["category"], IconName> = {
    rules: "file",
    tutorial: "play",
    other: "link",
};

const GameLinkChip = ({url, label, category}: GameLinkChipProps) => {
    const host = httpHost(url);
    if (host === null) return null;

    const defaultLabels: Record<GameLink["category"], string> = {
        rules: "Les règles",
        tutorial: "La vidéo",
        other: host,
    };

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-chip bg-cream text-ink font-semibold hover:bg-paper hover:underline decoration-2 underline-offset-3 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--tone-on)"
        >
            <Icon name={icons[category]}/>
            <span className="min-w-0 wrap-anywhere">{label || defaultLabels[category]}</span>
        </a>
    );
};

export default GameLinkChip;
