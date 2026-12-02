import { buildLlmsTxt } from "@/lib/llms";

async function body() {
  "use cache";
  return buildLlmsTxt();
}

export async function GET() {
  return new Response(await body(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
