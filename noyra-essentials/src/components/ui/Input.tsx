import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded-md border border-charcoal/20 bg-white/80 px-4 py-2 placeholder:text-charcoal/50 focus:outline-none focus:ring-2 focus:ring-sage ${className}`}
      {...props}
    />
  );
}
