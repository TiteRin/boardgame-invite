import { clsx } from 'clsx'
import type {ButtonHTMLAttributes, ReactNode} from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
    variant?: "primary" | "secondary"
}

const Button = (
    {
        children,
        variant = "primary",
        className,
        ...props
    }: ButtonProps) => {

    const isDisabled = props.disabled;
    const isPrimary = !isDisabled && variant === "primary";
    const isSecondary = !isDisabled && variant === "secondary";

    return (
        <button className={clsx(
            "p-2 px-4 rounded-md flex flex-row gap-1",
            "transition duration-200 ease-in-out",
            "focus-visible:outline-2 focus-visible:outline-offset-2",
            !isDisabled && "active:scale-95 active:outline-2 active:outline-offset-2",
            isPrimary && "text-cream bg-primary-500 hover:bg-primary-300 focus-visible:bg-primary-300 focus-visible:outline-primary-300",
            isSecondary && "text-ink bg-secondary-500 hover:bg-secondary-300 focus-visible:bg-secondary-300 focus-visible:outline-secondary-300",
            isDisabled && "bg-taupe-300 text-taupe-600 font-light focus-visible:outline-none active:outline-none",
            className
            )}
                {...props}
        >
            {children}
        </button>
    );
};

export default Button;