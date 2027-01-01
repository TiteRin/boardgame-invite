import type {InputHTMLAttributes} from "react";
import {clsx} from "clsx";
import {useId} from "react";
import FieldFrame, {controlClass, fieldAria} from "#/components/form/FieldFrame.tsx";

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
    const {required} = props;

    return (
         <FieldFrame id={id} label={label} error={error} hint={hint} required={!!required}>
             <input
                 type={"text"}
                 className={clsx(
                     controlClass,
                     "h-13",
                     className
                 )}
                 {...props}
                 {...fieldAria(id, {hint, error})}
             />
         </FieldFrame>
    );
};

export default Field;