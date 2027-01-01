import {clsx} from 'clsx'
import type {ReactNode} from "react";


type FieldFrameProps = {
    id: string;
    label?: string;
    required: boolean;
    children: ReactNode;
    hint?: string;
    error?: string;
}

export const fieldAria = (id: string, {hint, error}: { hint?: string, error?: string }) => ({
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": clsx(error && `${id}-error`, hint && `${id}-hint`) || undefined
});

export const controlClass = clsx(
    "bg-paper border-2 border-bark text-ink rounded-control p-2 px-4",
    "placeholder:text-ink-soft",
    "hover:border-ink focus:border-petrol focus:outline-amber focus:outline-3 focus:outline-offset-2",
    "disabled:bg-sand disabled:text-ink-soft disabled:border-sand",
    "aria-invalid:border-crimson",
);

const FieldFrame = (
    {
        id,
        label,
        required,
        children,
        hint,
        error
    }: FieldFrameProps) => {

    return (
        <div className={clsx("flex min-w-0 flex-col gap-2")}>
            {label && (
                <label htmlFor={id} className={clsx("text-ink font-bold flex flex-row flex-wrap gap-x-1 items-center text-lg")}>
                    {label}
                    {!required && (
                        <span className={"text-ink-soft font-light text-base"}>facultatif</span>
                    )}
                </label>
            )}
            <div className="flex flex-col gap-1 grow">
                {children}
                {hint && (
                    <p id={`${id}-hint`} className={clsx("text-ink-soft text-base")}>{hint}</p>
                )}
            </div>
            {error && (
                <p id={`${id}-error`}
                   className={clsx("text-crimson font-bold motion-safe:animate-nudge")}
                   role="alert"
                >
                    {error}
                </p>
            )}
        </div>
    )
};

export default FieldFrame;