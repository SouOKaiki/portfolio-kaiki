import { sendContactEmail } from "../contact-actions";

export async function POST(request:Request) {
  const origin = request.headers.get("origin");
  if (!origin || !/^https?:\/\//.test(origin) || new URL(origin).host !== request.headers.get("host")) return new Response(null,{status:403});
  try {
    const fields = await request.formData();
    fields.set("name", String(fields.get("person")||""));
    const result = await sendContactEmail(fields);
    return Response.json({ok:result.ok},{status:result.ok?200:422});
  } catch {
    return Response.json({ok:false},{status:400});
  }
}
