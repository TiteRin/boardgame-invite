import {buttonClass} from "#/components/form/Button.tsx";
import LinksEditor from "#/components/form/LinksEditor.tsx";
import Icon from "#/components/icons/Icon.tsx";
import type {ToolCategory, ToolLink} from "#/lib/evening.ts";
import type {FormErrors} from "#/lib/form-errors.ts";

const toolTypes: Record<ToolCategory, string> = {
    date: "Date",
    items: "Apports",
    other: "Autre",
};

type ToolsEditorProps = {
    /** Les raccourcis vers les outils : Framadate… */
    shortcuts: { name: string; href: string }[];
    links?: ToolLink[];
    errors?: FormErrors;
};

const ToolsEditor = ({shortcuts, links, errors}: ToolsEditorProps) => (
    <section className="flex flex-col gap-3">
        <h2 className="font-display text-section">Pour s’organiser</h2>
        <p>Crée ton sondage ou ta liste, puis colle le lien ici. Tes invités le verront sur l’invitation.</p>
        <div className="flex flex-wrap gap-3">
            {shortcuts.map(({name, href}) => (
                <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass({variant: "paper", size: "sm"})}
                >
                    Ouvrir {name}
                    <Icon name="external"/>
                </a>
            ))}
        </div>
        <LinksEditor label="Outil" name="tool" types={toolTypes} links={links} errors={errors}/>
    </section>
);

export default ToolsEditor;
