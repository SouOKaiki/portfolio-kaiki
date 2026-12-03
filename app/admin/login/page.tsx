import { LogIn } from "lucide-react";
import { login } from "@/app/admin/auth-actions";
import { fieldClass } from "@/components/admin/styles";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 800px 600px at 50% 50%, rgba(141,80,254,0.12), transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-md rounded-3xl border border-white/[0.08] bg-ink-900/80 p-8 backdrop-blur-xl">
        <div className="mb-6 flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-brand-gradient shadow-glow">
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
          <span className="font-display text-[17px] font-semibold">
            Kaiki<span className="text-pink">.</span>
          </span>
        </div>

        <h1 className="mb-1.5 font-display text-2xl font-medium">Área administrativa</h1>
        <p className="mb-7 text-sm text-dim">Faça login para gerenciar o conteúdo do site.</p>

        <form action={login} className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-xs uppercase tracking-wider text-dim">E-mail</span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className={`${fieldClass} px-4 py-3`}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs uppercase tracking-wider text-dim">Senha</span>
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className={`${fieldClass} px-4 py-3`}
            />
          </label>

          {error && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
              {error}
            </div>
          )}

          <button type="submit" className="btn-glow w-full justify-center">
            <LogIn className="h-4 w-4" />
            Entrar
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-dim">Acesso restrito</p>
      </div>
    </main>
  );
}
