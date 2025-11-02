import { PropsWithChildren } from "react";

interface SectionProps extends PropsWithChildren {
  title: string;
  eyebrow?: string;
  anchor?: string;
}

export function Section({ title, eyebrow, anchor, children }: SectionProps) {
  return (
    <section id={anchor} className="card wrapper">
      <header>
        {eyebrow ? <p className="subheading">{eyebrow}</p> : null}
        <h2 className="section-title gradient-heading">{title}</h2>
      </header>
      {children}
    </section>
  );
}
