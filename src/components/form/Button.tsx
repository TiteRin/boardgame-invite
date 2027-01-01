import { clsx } from 'clsx'
import type {ButtonHTMLAttributes} from "react";
import {toneClass} from "#/lib/tone.ts";

type ButtonVariant = "primary" | "paper" | "cream" | "ghost";
type ButtonSize = "sm" | "md";
type ButtonStyle = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle;

const base = clsx(
    "inline-flex items-center justify-center gap-2",
    "font-bold cursor-pointer",
    "transition duration-100 motion-reduce:transition-none",
    "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-petrol",
    "disabled:bg-sand disabled:text-ink-soft disabled:cursor-not-allowed"
);

const sizes: Record<ButtonSize, string> = {
    sm: "min-h-11 px-3.5 py-2 rounded-chip",
    md: "min-h-13 px-6 py-3 rounded-control",
};

const edges: Record<ButtonSize, string> = {
    sm: clsx(
        "mb-1 shadow-[0_4px_0_0]",
        "hover:translate-y-px hover:shadow-[0_3px_0_0]",
        "active:translate-y-1 active:shadow-none",
        "disabled:translate-y-0 disabled:shadow-none",
    ),
    md: clsx(
        "mb-1.5 shadow-[0_6px_0_0]",
        "hover:translate-y-px hover:shadow-[0_5px_0_0]",
        "active:translate-y-1.5 active:shadow-none",
        "disabled:translate-y-0 disabled:shadow-none",
    ),
};

const variants: Record<ButtonVariant, string> = {
    primary: clsx(toneClass.orange, "bg-(--tone) text-(--tone-on) shadow-(color:--tone-edge)"),
    paper: "bg-paper text-ink shadow-sand",
    cream: "bg-cream text-ink shadow-sand",
    ghost: "text-petrol underline decoration-2 underline-offset-4 hover:decoration-3",
};

export const buttonClass = ({ variant = 'primary', size = 'md', className } : ButtonStyle = {}) =>
    clsx(base, sizes[size], variant !== 'ghost' && edges[size], variants[variant], className);

const Button = ({ variant, size, className, type = 'button', ...props}: ButtonProps) => (
    <button type={type} className={buttonClass({ variant, size, className })} {...props} />
)

export default Button;