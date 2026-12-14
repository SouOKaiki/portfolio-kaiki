import Link from "next/link";
import { FileText, Film, Mic2, Building2, ArrowRight, ExternalLink } from "lucide-react";
import { PageHeader, StatCard, AdminCard } from "@/components/admin/ui";
import { getRawPortfolio, getRawVoices, getRawClients } from "@/lib/content";

export const dynamic = "force-dynamic";

const SHORTCUTS = [
  { href: "/admin/conteudo", icon: FileText, label: "Conteúdo do site", desc: "Demo, números e contato" },
  { href: "/admin/portfolio", icon: Film, label: "Gerenciar portfólio", desc: "Trabalhos e vídeos" },
  { href: "/admin/vozes", icon: Mic2, label: "Gerenciar vozes", desc: "Registros e áudios" },
  { href: "/admin/clientes", icon: Building2, label: "Gerenciar clientes", desc: "Nomes do carrossel" },
];

export default async function AdminDashboard() {
  const [portfolio, voices, clients] = await Promise.all([
    getRawPortfolio(),
    getRawVoices(),
    getRawClients(),
  ]);

  return (
    <div className="max-w-5xl">
      <PageHeader
        title="Dashboard"
        description="Visão geral do conteúdo do site."
        action={
          <div className="flex flex-wrap gap-2">
          <a href="/admin/visual" className="btn-primary">Editar visual</a>
          <Link href="/" target="_blank" className="btn-ghost">
            Ver site <ExternalLink className="h-4 w-4" />
          </Link></div>
        }
      />

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Trabalhos no portfólio" value={portfolio.length} accent="pink" />
        <StatCard label="Vozes" value={voices.length} accent="purple" />
        <StatCard label="Clientes" value={clients.length} accent="gold" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SHORTCUTS.map((s) => {
          const Icon = s.icon;
          return (
            <Link key={s.href} href={s.href}>
              <AdminCard className="group h-full transition-colors hover:border-pink/30">
                <Icon className="mb-3 h-6 w-6 text-pink" />
                <p className="mb-0.5 text-sm font-medium">{s.label}</p>
                <p className="mb-3 text-xs text-dim">{s.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs text-pink opacity-0 transition-opacity group-hover:opacity-100">
                  Abrir <ArrowRight className="h-3 w-3" />
                </span>
              </AdminCard>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
