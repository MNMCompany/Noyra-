import { PropsWithChildren, ReactNode } from "react";

interface CardProps {
  title?: string;
  description?: string;
  media?: ReactNode;
}

export default function Card({ title, description, media, children }: PropsWithChildren<CardProps>) {
  return (
    <div className="rounded-lg border border-charcoal/10 bg-white/70 shadow-sm overflow-hidden">
      {media}
      <div className="p-5">
        {title && <h3 className="font-serif text-xl text-charcoal">{title}</h3>}
        {description && <p className="mt-2 text-charcoal/70">{description}</p>}
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
}
