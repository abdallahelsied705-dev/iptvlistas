import { offer } from "@/config/offer";
import { isRoutePublished, routes, type RouteType } from "@/config/routes";
import { siteConfig } from "@/config/site";

// /llms.txt: resumo do site em Markdown para assistentes de IA (llmstxt.org).
// Gerado a partir de config/routes.ts, como o sitemap: artigos agendados entram no dia da publicação.
export const dynamic = "force-dynamic";

const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
const wa = offer.whatsappDisplay;

const SECTIONS: { title: string; types: RouteType[] }[] = [
  { title: "Páginas principais", types: ["home", "money"] },
  { title: "Dispositivos", types: ["device"] },
  { title: "Aplicações", types: ["app"] },
  { title: "Guias e suporte", types: ["guide", "support", "comparison"] },
  { title: "Blog", types: ["blog"] },
];

export function GET() {
  const live = routes.filter((r) => r.indexable && isRoutePublished(r));
  const list = (types: RouteType[]) =>
    live
      .filter((r) => types.includes(r.type))
      .map((r) => `- [${oneLine(r.title)}](${r.canonical}): ${oneLine(r.description)}`)
      .join("\n");

  const sections = SECTIONS.map((s) => ({ ...s, body: list(s.types) }))
    .filter((s) => s.body)
    .map((s) => `## ${s.title}\n\n${s.body}`)
    .join("\n\n");
  const legal = list(["legal"]);

  const body = `# ${siteConfig.name}

> ${oneLine(siteConfig.defaultDescription)}

${siteConfig.name} (${siteConfig.url.replace(/^https?:\/\//, "")}) é um serviço de IPTV para Portugal, em português de Portugal. Contacto e pedidos pelo WhatsApp ${wa}.

${sections}
${legal ? `\n## Optional\n\n${legal}\n- [Sitemap](${siteConfig.url}/sitemap.xml)\n` : ""}`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}

export function HEAD() {
  const res = GET();
  return new Response(null, { status: res.status, headers: res.headers });
}
