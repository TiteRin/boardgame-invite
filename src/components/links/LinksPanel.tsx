import CopyButton from "#/components/links/CopyButton.tsx";
import Icon, {type IconName} from "#/components/icons/Icon.tsx";

type LinkRowProps = {
    icon: IconName;
    title: string;
    hint: string;
    url: string;
};

const LinkRow = ({icon, title, hint, url}: LinkRowProps) => (
    <section className="flex flex-col gap-2.5 px-4.5 pt-4.5 pb-5">
        <div className="relative flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2.5 font-display text-card">
                <Icon name={icon} className="text-petrol"/>
                {title}
            </h2>
            <CopyButton value={url} label={title.toLowerCase()}/>
        </div>
        <p>{hint}</p>
        <p className="px-3.5 py-2.5 rounded-chip bg-cream font-medium wrap-anywhere select-all">{url}</p>
    </section>
);

type LinksPanelProps = {
    adminUrl: string;
    publicUrl: string;
};

const LinksPanel = ({adminUrl, publicUrl}: LinksPanelProps) => (
    <div className="mb-1.5 rounded-card bg-paper text-ink shadow-[0_6px_0_var(--color-sand)] divide-y-2 divide-dashed divide-sand">
        <LinkRow
            icon="key"
            title="Lien admin"
            hint="Ne le perds pas : sans lui, impossible de modifier la soirée."
            url={adminUrl}
        />
        <LinkRow
            icon="send"
            title="Lien public"
            hint="C’est celui à partager avec tes invités."
            url={publicUrl}
        />
    </div>
);

export default LinksPanel;
