const unavailable = "Signup is temporarily unavailable. Please try again later or email info@bias.pub.";
function reply(message: string, status: number) { return Response.json({ message }, { status }); }

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return reply("Please sign up through this website.", 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return reply("Invalid request.", 415);
  const raw = await request.text();
  if (raw.length > 2048) return reply("Invalid request.", 413);
  let body;
  try { body = JSON.parse(raw); } catch { return reply("Invalid request.", 400); }
  if (!body || typeof body !== "object") return reply("Invalid request.", 400);
  if (body.website) return reply("Invalid request.", 400);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || body.consent !== true) return reply("Enter a valid email and agree to receive the beta notification.", 400);
  const apiKey = process.env.RESEND_API_KEY;
  const segment = process.env.RESEND_SCRIPT_SEGMENT_ID;
  if (!apiKey || !segment) return reply(unavailable, 503);
  const headers = { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" };
  const contactUrl = `https://api.resend.com/contacts/${encodeURIComponent(email)}`;
  try {
    const existing = await fetch(contactUrl, { headers, cache: "no-store", signal: AbortSignal.timeout(8000) });
    let saved: Response;
    if (existing.ok) {
      const contact = await existing.json();
      // Never undo a previous unsubscribe through an unauthenticated signup form.
      if (contact.unsubscribed) return reply("Please email info@bias.pub to update your email preferences.", 409);
      saved = await fetch(`${contactUrl}/segments/${encodeURIComponent(segment)}`, { method: "POST", headers, signal: AbortSignal.timeout(8000) });
    } else if (existing.status === 404) {
      saved = await fetch("https://api.resend.com/contacts", {
        method: "POST", headers, signal: AbortSignal.timeout(8000),
        body: JSON.stringify({ email, segments: [{ id: segment }] }),
      });
    } else { return reply(unavailable, 503); }
    if (!saved.ok) return reply(unavailable, 503);
    return reply("Signed up for the Script beta notification.", 200);
  } catch { return reply(unavailable, 503); }
}
