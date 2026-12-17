type Env = {
  CONTACT_FROM: string;
  CONTACT_TO?: string;
  RESEND_API_KEY: string;
  TURNSTILE_SECRET_KEY: string;
};

type Context = { request: Request; env: Env };

const limits = { name: 100, company: 100, email: 254, phone: 40, message: 2000 };
const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const reply = (request: Request, status: number, body: Record<string, unknown>) => {
  if (!request.headers.get("accept")?.includes("application/json")) {
    return Response.redirect(new URL(status < 300 ? "/?sent#contact" : "/#contact", request.url).toString(), 303);
  }
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
};

const verify = async (secret: string, token: string, ip: string | null) => {
  const body = new FormData();
  body.set("secret", secret);
  body.set("response", token);
  if (ip) body.set("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
};

export const onRequestPost = async ({ request, env }: Context) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(request, 400, { ok: false, error: "invalid" });
  }

  const get = (key: string) => String(form.get(key) ?? "").trim();

  if (get("website")) return reply(request, 200, { ok: true });

  const started = Number(get("t"));
  if (!started || Date.now() - started < 3000) return reply(request, 400, { ok: false, error: "failed" });

  const fields = {
    name: get("name"),
    company: get("company"),
    email: get("email"),
    phone: get("phone"),
    message: get("message"),
  };

  const long = (Object.keys(limits) as (keyof typeof limits)[]).some((key) => fields[key].length > limits[key]);
  if (long || !fields.name || !pattern.test(fields.email) || fields.message.length < 10) {
    return reply(request, 400, { ok: false, error: "invalid" });
  }

  const passed = await verify(env.TURNSTILE_SECRET_KEY, get("cf-turnstile-response"), request.headers.get("cf-connecting-ip"));
  if (!passed) return reply(request, 400, { ok: false, error: "failed" });

  const text = [
    `Name: ${fields.name}`,
    `Company: ${fields.company || "-"}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone || "-"}`,
    "",
    fields.message,
  ].join("\n");

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO || "contact@nylogit.com"],
      reply_to: fields.email,
      subject: `New enquiry from ${fields.name}${fields.company ? `, ${fields.company}` : ""}`,
      text,
    }),
  });

  if (!sent.ok) return reply(request, 502, { ok: false, error: "failed" });
  return reply(request, 200, { ok: true });
};

export const onRequest = () => new Response("Method not allowed", { status: 405, headers: { allow: "POST" } });
