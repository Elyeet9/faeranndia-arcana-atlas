export { BackLink } from "./back-link";
import { BackLink } from "./back-link";

export function PageShell({ children }: { children: React.ReactNode }) {
  return <main className="container mx-auto px-4 py-10 md:py-14">{children}</main>;
}

export function PageHeader({
  title,
  description,
  gradient,
  backHref,
  backLabel,
  eyebrow,
}: {
  title: string;
  description?: string;
  gradient: string;
  backHref?: string;
  backLabel?: string;
  eyebrow?: React.ReactNode;
}) {
  return (
    <header className="mb-10">
      {backHref && backLabel && <BackLink href={backHref} label={backLabel} />}
      {eyebrow && <div className="mb-2">{eyebrow}</div>}
      <h1
        className={`font-display text-4xl md:text-6xl font-bold mt-1 mb-3 title-gradient bg-gradient-to-r ${gradient}`}
      >
        {title}
      </h1>
      {description && (
        <p className="text-lg md:text-xl text-base-content/70 max-w-2xl">{description}</p>
      )}
    </header>
  );
}
