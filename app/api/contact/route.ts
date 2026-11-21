function reply(message: string, status: number) { return Response.json({ message }, { status }); }
const unavailable = "Your message has not been sent. Please try again later.";

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return reply("Please use the contact form on this website.", 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return reply("Invalid request.", 415);
  const raw = await request.text();
  if (raw.length > 20000) return reply("Message is too long.", 413);
  let body;
  try { body = JSON.parse(raw); } catch { return reply("Invalid request.", 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return reply("Invalid request.", 400);
  if (body.website || String(body.answer).trim() !== "7") return reply("Please complete the bot check correctly.", 400);
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!name || name.length > 120 || !message || message.length > 5000 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply("Please enter your name, a valid email address, and a message of up to 5,000 characters.", 400);
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_CONTACT_FROM;
  if (!apiKey || !from) return reply(unavailable, 503);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(10000),
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: ["info@bias.pub"], subject: "website inquiry", reply_to: email, text: `Name: ${name}\nEmail: ${email}\n\n${message}` }),
    });
    if (!response.ok) return reply(unavailable, 503);
    const result = await response.json();
    if (!result.id) return reply(unavailable, 503);
    return reply("Your message has been submitted.", 200);
  } catch { return reply(unavailable, 503); }
}
