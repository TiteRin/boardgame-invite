import type {InputHTMLAttributes} from "react";
import {clsx} from "clsx";
import {useId} from "react";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
    hint?: string;
    orientation?: "row" | "col";
};

const Field = ({label, error, hint, orientation = "row", ...props}: FieldProps) => {

    const id = useId();
    const {disabled, required, className} = props;

    return (
        <div className={clsx("flex flex-col gap-2")}>
            <div className={clsx(
                "flex gap-2",
                orientation === "row" && "flex-row items-baseline",
                orientation === "col" && "flex-col"
            )}>
                <label htmlFor={id}>
                    {label}
                    {required && (
                        <span className={"text-deep-crimson"} aria-hidden="true">*</span>
                    )}
                </label>
                <div className="flex flex-col gap-1 grow-1">
                    <input
                        type={"text"}
                        className={clsx(
                            "border rounded-md p-2 px-4",
                            error && "border-error",
                            disabled && "bg-taupe-100 text-taupe-500 font-light border-taupe-300",
                            className
                        )}
                        {
                            ...error && {
                                "aria-invalid": true,
                                "aria-describedby": `${id}-error`
                            }
                        }
                        {
                            ...hint && {
                                "aria-describedby": `${id}-hint`
                            }
                        }
                        {...props}

                        id={id}
                    />
                    {hint && (
                        <p id={`${id}-hint`} className={clsx("text-xs text-accent")}>{hint}</p>
                    )}
                </div>
            </div>
            {error && (
                <p id={`${id}-error`}
                   className={clsx("rounded-md p-2 px-4 text-xs bg-error text-cream")}
                   role="alert"
                >
                    {error}
                </p>
            )}
        </div>
    )
};

export default Field;