// robots.txt escrito à mão para incluir Content-Signal (contentsignals.org),
// que o MetadataRoute.Robots do Next.js não suporta. Texto igual ao robots.ts
// anterior + uma linha Content-Signal por grupo. Política do dono:
// pesquisa, respostas de IA e treino permitidos.
const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: OAI-SearchBot
User-Agent: GPTBot
User-Agent: ClaudeBot
User-Agent: PerplexityBot
User-Agent: Google-Extended
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Host: https://iptvlistas.pt
Sitemap: https://iptvlistas.pt/sitemap.xml
`;

// Pré-visualizações da Vercel nunca são indexadas (igual ao robots.ts anterior).
const previewBody = `User-Agent: *
Disallow: /
`;

const headers = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "public, max-age=0, s-maxage=3600",
};

export function GET() {
  const isPreview = process.env.VERCEL_ENV === "preview";
  return new Response(isPreview ? previewBody : body, { headers });
}

export function HEAD() {
  return new Response(null, { headers });
}
