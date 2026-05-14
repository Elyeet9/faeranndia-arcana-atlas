import Link from "next/link";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <main className="container mx-auto px-4 py-16">{children}</main>
    </div>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-amber-400 hover:text-amber-300 transition-colors mb-4 inline-block"
    >
      ← {label}
    </Link>
  );
}
