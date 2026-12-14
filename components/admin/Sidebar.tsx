"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Film,
  Mic2,
  Building2,
  LogOut,
  ExternalLink,
  SlidersHorizontal,
} from "lucide-react";
import { logout } from "@/app/admin/auth-actions";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/conteudo", icon: FileText, label: "Conteúdo do site" },
  { href: "/admin/portfolio", icon: Film, label: "Portfólio" },
  { href: "/admin/vozes", icon: Mic2, label: "Vozes" },
  { href: "/admin/clientes", icon: Building2, label: "Clientes" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/admin" && pathname.startsWith(href));
}

function Brand() {
  return (
    <Link href="/admin" className="flex items-center gap-2.5 px-2">
      <span className="grid h-8 w-8 place-items-center rounded-md bg-brand-gradient shadow-glow">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <path
            d="M3 12h2l2-7 3 14 3-11 2 6h6"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div>
        <p className="font-display text-sm font-semibold leading-tight">
          Kaiki<span className="text-pink">.</span>
        </p>
        <p className="text-[10px] uppercase tracking-wider text-dim">Admin</p>
      </div>
    </Link>
  );
}

// Menu lateral fixo (desktop) + barra de abas no topo (celular),
// no mesmo modelo do admin da Tokaira.
export function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed left-0 top-0 hidden h-screen w-64 flex-col border-r border-line bg-ink-900 p-5 md:flex">
        <div className="mb-8">
          <Brand />
        </div>

        <nav className="flex-1 space-y-1">
          <a href="/admin/visual" className="flex items-center gap-3 rounded-lg bg-pink/10 px-3 py-2.5 text-sm text-pink hover:bg-pink/20"><SlidersHorizontal className="h-4 w-4" />Editar visual</a>
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "border-pink/20 bg-pink/10 text-pink"
                    : "border-transparent text-dim hover:bg-white/[0.04] hover:text-body"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-sm text-dim transition-colors hover:bg-white/[0.04] hover:text-body"
          >
            <ExternalLink className="h-4 w-4" />
            Ver site
          </Link>
        </nav>

        <div className="mt-4 border-t border-line pt-4">
          <p className="mb-2 truncate px-3 text-xs text-dim">{userEmail}</p>
          <form action={logout}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-dim transition-colors hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </form>
        </div>
      </aside>

      {/* Celular: marca + abas roláveis no topo */}
      <div className="sticky top-0 z-40 border-b border-line bg-ink-900 md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Brand />
          <form action={logout}>
            <button type="submit" className="rounded-lg p-2 text-dim hover:text-red-400" aria-label="Sair">
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3">
          <a href="/admin/visual" className="whitespace-nowrap rounded-lg bg-pink/10 px-3 py-2 text-xs text-pink">Editar visual</a>
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap rounded-lg border px-3 py-2 text-xs",
                  active ? "border-pink/20 bg-pink/10 text-pink" : "border-transparent text-dim"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
