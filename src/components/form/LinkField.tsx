import {clsx} from "clsx";
import {useId} from "react";
import {controlClass, fieldAria} from "#/components/form/FieldFrame.tsx";

type LinkFieldProps<T extends string> = {
    label: string;
    name: string;
    types: Record<T, string>;
    defaultType?: NoInfer<T>;
    defaultUrl?: string;
    hint?: string;
    error?: string;
};

const LinkField = <T extends string>(
    {
        label,
        name,
        types,
        defaultType,
        defaultUrl,
        hint,
        error,
    }: LinkFieldProps<T>) => {

    const id = useId();

    return (
        <div role="group" aria-label={label} className="flex flex-col gap-2">
            <div className="grid grid-cols-[7.25rem_minmax(0,1fr)] gap-2">
                <div className="relative">
                    <select
                        name={`${name}-type`}
                        aria-label="Type"
                        defaultValue={defaultType}
                        className={clsx(controlClass, "h-13 w-full appearance-none pr-8 cursor-pointer")}
                    >
                        {Object.entries<string>(types).map(([value, text]) => (
                            <option key={value} value={value}>{text}</option>
                        ))}
                    </select>
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2.5 top-1/2 size-4.5 -translate-y-1/2 fill-none stroke-ink stroke-2"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6"/>
                    </svg>
                </div>
                <input
                    type="url"
                    name={`${name}-url`}
                    aria-label="Adresse"
                    placeholder="https://"
                    defaultValue={defaultUrl}
                    className={clsx(controlClass, "h-13 w-full")}
                    {...fieldAria(id, {hint, error})}
                />
            </div>
            {hint && (
                <p id={`${id}-hint`} className="text-ink-soft text-base">{hint}</p>
            )}
            {error && (
                <p id={`${id}-error`} className="text-crimson font-bold motion-safe:animate-nudge" role="alert">{error}</p>
            )}
        </div>
    );
};

export default LinkField;
