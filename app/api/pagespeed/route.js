import { NextResponse } from "next/server";

const categories = ["performance", "accessibility", "best-practices", "seo"];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const target = searchParams.get("url");
  const strategy = searchParams.get("strategy") === "desktop" ? "desktop" : "mobile";
  if (!target) return NextResponse.json({ error: "Add a website URL to run an audit." }, { status: 400 });

  let parsed;
  try { parsed = new URL(target); } catch { return NextResponse.json({ error: "That URL is not valid. Check the address and try again." }, { status: 400 }); }
  if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname.includes(".")) {
    return NextResponse.json({ error: "Enter a public website address starting with http:// or https://." }, { status: 400 });
  }

  const upstream = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  upstream.searchParams.set("url", parsed.toString());
  upstream.searchParams.set("strategy", strategy);
  categories.forEach((category) => upstream.searchParams.append("category", category));
  const apiKey = process.env.PAGESPEED_API_KEY;
  if (apiKey) upstream.searchParams.set("key", apiKey);

  try {
    const response = await fetch(upstream, { headers: { Accept: "application/json" }, cache: "no-store", signal: AbortSignal.timeout(90000) });
    const data = await response.json();
    if (!response.ok) {
      const reason = data?.error?.errors?.[0]?.reason;
      const message = reason === "quotaExceeded" || reason === "dailyLimitExceeded"
        ? "Google PageSpeed has reached its request limit. Please try again later."
        : data?.error?.message || "Google PageSpeed could not complete this audit.";
      return NextResponse.json({ error: message }, { status: response.status === 429 ? 429 : 502 });
    }
    if (!data?.lighthouseResult?.categories || !data?.lighthouseResult?.audits) {
      return NextResponse.json({ error: "Google returned an incomplete report. Please retry the audit." }, { status: 502 });
    }
    return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError";
    return NextResponse.json({ error: timedOut ? "The audit took too long. Try again in a moment." : "Could not reach Google PageSpeed. Check your connection and retry." }, { status: 502 });
  }
}
