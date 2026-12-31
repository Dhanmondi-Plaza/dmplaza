import { readFile } from "node:fs/promises";
export const dynamic = "force-dynamic";
const headers = {
  "cache-control": "private,no-store",
  "x-robots-tag": "noindex, nofollow",
  "content-type": "text/html; charset=utf-8",
};
export async function GET(req) {
  if (
    process.env.VERCEL_ENV === "production" ||
    (process.env.NODE_ENV === "production" &&
      process.env.VERCEL_ENV !== "preview")
  )
    return new Response(null, { status: 404 });
  const build =
    process.env.VERCEL_GIT_COMMIT_SHA ||
    process.env.VERCEL_DEPLOYMENT_ID ||
    "local";
  const op = new URL(req.url).searchParams.get("op");
  if (op === "lab") {
    const [lab, memory] = await Promise.all([
      readFile(process.cwd() + "/app/preview-studio/lab.html", "utf8"),
      readFile(process.cwd() + "/designos/preferences.json", "utf8"),
    ]);
    const safe = JSON.stringify(JSON.parse(memory)).replaceAll("<", "\\u003c");
    return new Response(lab.replace("__MEMORY__", () => safe), { headers });
  }
  if (op === "benchmarks") {
    const [html, report] = await Promise.all([
      readFile(process.cwd() + "/app/preview-studio/benchmarks.html", "utf8"),
      readFile(process.cwd() + "/designos/latest.json", "utf8"),
    ]);
    const safe = JSON.stringify(JSON.parse(report)).replaceAll("<", "\\u003c");
    return new Response(html.replace("__BENCHMARKS__", () => safe), { headers });
  }
  if (op === "version")
    return Response.json(
      { build },
      { headers: { "cache-control": "no-store" } },
    );
  if (op === "published") {
    try {
      const res = await fetch("https://www.dhanmondiplaza.com/", {
        cache: "no-store",
        signal: AbortSignal.timeout(9000),
      });
      if (!res.ok || !res.headers.get("content-type")?.includes("text/html"))
        throw Error();
      return Response.json(
        { html: await res.text() },
        { headers: { "cache-control": "no-store" } },
      );
    } catch {
      return Response.json(
        { error: "Published page unavailable" },
        { status: 502 },
      );
    }
  }
  if (new URL(req.url).searchParams.get("explore") === "pearl")
    return new Response(await readFile(process.cwd() + "/app/preview-studio/explore.html", "utf8"), { headers });
  const pearl = new URL(req.url).searchParams.get("pearl");
  if (pearl === "compare")
    return new Response(await readFile(process.cwd() + "/app/preview-studio/compare.html", "utf8"), { headers });
  if (pearl === "current")
    return new Response(await readFile(process.cwd() + "/app/preview-studio/current.html", "utf8"), { headers });
  if (pearl === "redesign")
    return new Response(await readFile(process.cwd() + "/app/preview-studio/redesign.html", "utf8"), { headers });
  const template = await readFile(
    process.cwd() + "/app/preview-studio/studio.html",
    "utf8",
  );
  return new Response(template.replace("__BUILD__", build), { headers });
}
