"use server";

// Envio do formulário de contato (mesmo funcionamento do site da Tokaira).
// Com RESEND_API_KEY, CONTACT_TO_EMAIL e CONTACT_FROM_EMAIL configurados na
// Vercel, a mensagem chega por e-mail. Sem eles, o formulário abre o app de
// e-mail da pessoa com tudo preenchido (nunca fica "quebrado").

export type ContactResult = { ok: true } | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactEmail(formData: FormData): Promise<ContactResult> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || name.length > 120) return { ok: false, error: "Nome obrigatório" };
  if (!EMAIL_RE.test(email)) return { ok: false, error: "E-mail inválido" };
  if (subject.length > 160) return { ok: false, error: "Assunto muito longo" };
  if (!message || message.length > 5000) return { ok: false, error: "Mensagem obrigatória" };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return { ok: false, error: "EMAIL_NOT_CONFIGURED" };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `Kaiki Augusto <${from}>`,
        to: [to],
        reply_to: email,
        subject: subject ? `[Contato] ${subject}` : `[Contato] Nova mensagem de ${name}`,
        text: `Nome: ${name}\nE-mail: ${email}\n\n${message}`,
      }),
    });
    if (!res.ok) {
      const detail = await res.text();
      return { ok: false, error: `Falha ao enviar (${res.status}): ${detail.slice(0, 200)}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erro de rede ao enviar." };
  }
}
