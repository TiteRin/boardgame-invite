import { clsx } from 'clsx'
import type {ButtonHTMLAttributes} from "react";
import {toneClass} from "#/lib/tone.ts";

type ButtonVariant = "primary" | "paper" | "ghost";
type ButtonStyle = {
    variant?: ButtonVariant;
    className?: string;
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle;

const base = clsx(
    "inline-flex items-center justify-center gap-2",
    "min-h-13 px-6 py-3 rounded-control font-bold cursor-pointer",
    "transition duration-100 motion-reduce:transition-none",
    "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-petrol",
    "disabled:bg-sand disabled:text-ink-soft disabled:cursor-not-allowed"
);

const edge = clsx(
    "mb-1.5 shadow-[0_6px_0_0]",
    "hover:translate-y-px hover:shadow-[0_5px_0_0]",
    "active:translate-y-1.5 active:shadow-none",
    "disabled:translate-y-0 disabled:shadow-none"
);

const variants: Record<ButtonVariant, string> = {
    primary: clsx(edge, toneClass.orange, "bg-(--tone) text-(--tone-on) shadow-(color:--tone-edge)"),
    paper: clsx(edge, "bg-paper text-ink shadow-sand"),
    ghost: clsx("text-petrol underline decoration-2 underline-offset-4 hover:decoration-3")
};

export const buttonClass = ({ variant = 'primary', className } : ButtonStyle = {}) => clsx(base, variants[variant], className);

const Button = ({ variant, className, type = 'button', ...props}: ButtonProps) => (
    <button type={type} className={buttonClass({ variant, className })} {...props} />
)

export default Button;