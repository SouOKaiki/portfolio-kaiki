import Link from "next/link";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/Sidebar";

// Painel sempre dinâmico (lê dados atualizados a cada visita).
export const dynamic = "force-dynamic";

const SUPABASE_READY =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  // Se o Supabase ainda não foi configurado, mostramos instruções em vez de quebrar.
  if (!SUPABASE_READY) {
    return (
      <main className="relative z-10 mx-auto flex min-h-screen max-w-[640px] flex-col justify-center px-7">
        <div className="rounded-2xl border border-line bg-ink-900 p-8">
          <div className="mb-5 grid h-12 w-12 place-items-center rounded-md border border-line-strong bg-gradient-to-br from-pink/15 to-purple/15 text-pink">
            <Lock size={22} />
          </div>
          <h1 className="mb-3 font-display text-2xl font-medium">Quase lá</h1>
          <p className="mb-4 text-sm text-dim">
            O painel está pronto, mas o Supabase ainda não foi conectado. Siga o passo a
            passo do arquivo README-ADMIN.md e preencha o .env.local. Depois é só recarregar.
          </p>
          <Link href="/" className="text-sm text-pink hover:underline">
            ← Voltar ao site
          </Link>
        </div>
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Defesa em camadas: o middleware já protege, mas conferimos aqui também.
  if (!user) redirect("/admin/login");

  return (
    <div className="relative z-10 min-h-screen bg-ink">
      <AdminSidebar userEmail={user.email ?? ""} />
      <main className="min-h-screen p-5 md:ml-64 md:p-8">{children}</main>
    </div>
  );
}
