import {clsx} from "clsx";
import type {ComponentProps} from "react";
import Icon from "#/components/icons/Icon.tsx";

/** L'emplacement en pointillés, pour ajouter un élément à une liste. */
const AddSlot = ({children, className, ...props}: ComponentProps<"button">) => (
    <button
        type="button"
        className={clsx(
            "group flex min-h-18 w-full cursor-pointer items-center justify-center gap-2.5 rounded-card p-4",
            "border-2 border-dashed border-bark text-ink font-bold",
            "transition duration-100 motion-reduce:transition-none hover:border-ink hover:bg-paper",
            "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-petrol",
            className,
        )}
        {...props}
    >
        <Icon name="plus" className="transition duration-300 ease-settle group-hover:rotate-90 motion-reduce:transition-none"/>
        {children}
    </button>
);

export default AddSlot;
