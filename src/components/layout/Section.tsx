import Link from "next/link";
import { ReactNode } from "react";

interface SectionProps {
  title: string;
  subtitle?: string;
  href?: string;
  children: ReactNode;
}

export default function Section({ title, subtitle, href, children }: SectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-8">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        </div>
        {href && (
          <Link
            href={href}
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            Показати все
          </Link>
        )}
      </div>
      <div className="flex gap-5 overflow-x-auto pb-2 [scrollbar-width:thin]">{children}</div>
    </section>
  );
}
