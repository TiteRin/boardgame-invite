import type {TextareaHTMLAttributes} from "react";
import {clsx} from "clsx";
import {useId} from "react";
import FieldFrame, {controlClass, fieldAria} from "#/components/form/FieldFrame.tsx";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label: string;
    error?: string;
    hint?: string;
};

const Textarea = (
    {
        label,
        error,
        hint,
        className,
        ...props
    }: TextareaProps) => {

    const id = useId();
    const {required} = props;

    return (
        <FieldFrame id={id} label={label} error={error} hint={hint} required={!!required}>
             <textarea
                 className={clsx(
                     controlClass,
                     "min-h-24 field-sizing-content",
                     className
                 )}
                 {...props}
                 {...fieldAria(id, {hint, error})}
             ></textarea>
        </FieldFrame>
    );
};

export default Textarea;