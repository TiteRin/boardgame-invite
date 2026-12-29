import type {InputHTMLAttributes} from "react";
import {clsx} from "clsx";
import {useId} from "react";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
    hint?: string;
};

const Field = (
    {
        label,
        error,
        hint,
        className,
        ...props
    }: FieldProps) => {

    const id = useId();
    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;
    const {required} = props;

    const ariaDescribedBy = [error && errorId, hint && hintId].filter(Boolean).join(" ") || undefined;

    return (
        <div className={clsx("flex flex-col gap-2")}>
            <label htmlFor={id} className={clsx("text-ink font-bold flex flex-row gap-1 items-center text-lg")}>
                {label}
                {!required && (
                    <span className={"text-ink-soft font-light text-base"}>facultatif</span>
                )}
            </label>
            <div className="flex flex-col gap-1 grow">
                <input
                    type={"text"}
                    className={clsx(
                        "bg-paper border-2 border-bark text-ink rounded-control h-13 p-2 px-4",
                        "hover:border-ink focus:border-petrol focus:outline-amber focus:outline-3 focus:outline-offset-2",
                        "disabled:bg-sand disabled:text-ink-soft disabled:border-sand",
                        "aria-invalid:border-crimson",
                        className
                    )}
                    {
                        ...(error && {
                            "aria-invalid": true,
                        })
                    }
                    aria-describedby={ariaDescribedBy}
                    {...props}
                    id={id}
                />
                {hint && (
                    <p id={hintId} className={clsx("text-ink-soft text-base")}>{hint}</p>
                )}
            </div>
            {error && (
                <p id={errorId}
                   className={clsx("text-crimson font-bold")}
                   role="alert"
                >
                    {error}
                </p>
            )}
        </div>
    )
};

export default Field;