import { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-sage text-charcoal hover:opacity-90",
  secondary: "border border-charcoal/20 text-charcoal hover:bg-beige/60",
  ghost: "text-charcoal hover:bg-beige/60",
};

export default function Button({ variant = "primary", className = "", children, ...props }: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-md px-5 py-3 font-medium transition ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
