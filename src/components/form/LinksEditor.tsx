import {useState} from "react";
import Button from "#/components/form/Button.tsx";
import LinkField from "#/components/form/LinkField.tsx";
import Icon from "#/components/icons/Icon.tsx";
import type {FormErrors} from "#/lib/form-errors.ts";

type LinksEditorProps<T extends string> = {
    /** « Lien » donne « Lien 1 », « Lien 2 »… */
    label: string;
    name: string;
    types: Record<T, string>;
    links?: { category: NoInfer<T>; url: string }[];
    errors?: FormErrors;
};

/** Une ligne par lien, et un bouton pour en ajouter. Une ligne sans adresse est à ignorer à l'enregistrement. */
const LinksEditor = <T extends string>({label, name, types, links = [], errors = {}}: LinksEditorProps<T>) => {
    const [count, setCount] = useState(Math.max(links.length, 1));

    return (
        <div className="flex flex-col items-start gap-2">
            {Array.from({length: count}, (_, index) => {
                const fieldName = `${name}-${index}`;
                return (
                    <div key={index} className="w-full">
                        <LinkField
                            label={`${label} ${index + 1}`}
                            name={fieldName}
                            types={types}
                            defaultType={links[index]?.category}
                            defaultUrl={links[index]?.url}
                            error={errors[`${fieldName}-url`]}
                        />
                    </div>
                );
            })}
            <Button variant="ghost" className="px-1!" onClick={() => setCount(count + 1)}>
                <Icon name="plus"/>
                Ajouter un lien
            </Button>
        </div>
    );
};

export default LinksEditor;
