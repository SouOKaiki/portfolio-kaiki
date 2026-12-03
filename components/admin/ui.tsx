import { cn } from "@/lib/utils";

// Peças visuais do painel, no mesmo padrão do admin da Tokaira.

export function AdminCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-2xl border border-line bg-ink-900 p-5", className)}>
      {children}
    </div>
  );
}

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="mb-1 font-display text-2xl font-medium">{title}</h1>
        {description && <p className="text-sm text-dim">{description}</p>}
      </div>
      {action}
    </div>
  );
}

const ACCENTS = { pink: "#fd0757", purple: "#8d50fe", gold: "#ffde59" } as const;

export function StatCard({
  label,
  value,
  accent = "pink",
}: {
  label: string;
  value: number | string;
  accent?: keyof typeof ACCENTS;
}) {
  return (
    <div className="rounded-2xl border border-line bg-ink-900 p-5">
      <p className="mb-2 text-xs uppercase tracking-wider text-dim">{label}</p>
      <p className="font-display text-3xl font-medium" style={{ color: ACCENTS[accent] }}>
        {value}
      </p>
    </div>
  );
}

/** Botão pequeno de ícone (editar / remover) usado nas linhas das listas. */
export function IconButton({
  danger,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { danger?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "rounded-lg p-2 text-dim transition-colors disabled:opacity-50",
        danger ? "hover:bg-red-500/10 hover:text-red-400" : "hover:bg-white/10 hover:text-body",
        className
      )}
    />
  );
}

export function ErrorBox({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
      {children}
    </p>
  );
}
