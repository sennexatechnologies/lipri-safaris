import type { Plugin } from "vite";
import { business, pageMetadata } from "./src/content";

const esc = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character]!,
  );

function getOrigin(value?: string) {
  try {
    const url = new URL(value ?? "");
    return ["https:", "http:"].includes(url.protocol) ? url.origin : "";
  } catch {
    return "";
  }
}

export function lipriSeo({
  publicUrl,
  verification,
  indexable,
}: {
  publicUrl?: string;
  verification?: string;
  indexable: boolean;
}): Plugin {
  const origin = getOrigin(publicUrl);
  const routes = Object.keys(pageMetadata);
  const start = "<!-- lipri:seo-start -->";
  const end = "<!-- lipri:seo-end -->";
  const block = /<!-- lipri:seo-start -->[\s\S]*?<!-- lipri:seo-end -->/;
  const sitemap = origin
    ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${esc(`${origin}${route}`)}</loc></url>`).join("\n")}\n</urlset>\n`
    : "";
  const robots = `User-agent: *\n${indexable ? "Allow: /" : "Disallow: /"}\n${indexable && sitemap ? `Sitemap: ${origin}/sitemap.xml\n` : ""}`;
  let basePath = "";

  function metadata(route: string) {
    const data = Object.prototype.hasOwnProperty.call(pageMetadata, route)
      ? pageMetadata[route]
      : undefined;
    const title = esc(data?.title ?? "Page Not Found | LIPRI SAFARIS");
    const description = esc(
      data?.description ?? "Explore car hire options or contact LIPRI SAFARIS in Nairobi.",
    );
    const tags = [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:title" content="${title}">`,
      `<meta property="og:description" content="${description}">`,
      `<meta property="og:site_name" content="${business.name}">`,
    ];
    if (!data) tags.push('<meta name="robots" content="noindex, follow">');
    if (origin && data) {
      tags.push(
        `<link rel="canonical" href="${esc(`${origin}${route}`)}">`,
        `<meta property="og:url" content="${esc(`${origin}${route}`)}">`,
        `<meta property="og:image" content="${esc(`${origin}/images/nairobi-hero.webp`)}">`,
        '<meta name="twitter:card" content="summary_large_image">',
      );
    }
    if (verification)
      tags.push(`<meta name="google-site-verification" content="${esc(verification)}">`);
    if (route === "/" || route === "/contact") {
      const localBusiness = {
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "AutoRental"],
        name: business.name,
        telephone: "+254708842533",
        ...(origin ? { "@id": `${origin}/#business`, url: origin } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: business.street,
          addressLocality: business.city,
          addressCountry: "KE",
        },
        openingHours: "Mo-Su 00:00-23:59",
      };
      tags.push(
        `<script type="application/ld+json">${JSON.stringify(localBusiness).replace(/</g, "\\u003c")}</script>`,
      );
    }
    return `${start}\n    ${tags.join("\n    ")}\n    ${end}`;
  }

  return {
    name: "lipri-seo",
    configResolved(config) {
      basePath = new URL(config.base, "https://local.invalid").pathname.replace(/\/$/, "");
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const route = request.url?.split("?")[0];
        if (route === `${basePath}/robots.txt` && indexable) {
          response.setHeader("Content-Type", "text/plain; charset=utf-8");
          response.end(robots);
        } else if (route === `${basePath}/sitemap.xml` && sitemap) {
          response.setHeader("Content-Type", "application/xml; charset=utf-8");
          response.end(sitemap);
        } else next();
      });
    },
    transformIndexHtml: {
      order: "post",
      handler(html, context) {
        if (!html.includes("<!-- lipri:metadata -->")) return html;
        const path = (context.originalUrl ?? context.path).split("?")[0];
        const route =
          (basePath && path.startsWith(`${basePath}/`) ? path.slice(basePath.length) : path)
            .replace(/\/index\.html$/, "/")
            .replace(/\/+$/, "") || "/";
        return html
          .replace(/<title>[^<]*<\/title>/, "")
          .replace(/<meta (?:name="description"|property="og:(?:title|description)") [^>]*>/g, "")
          .replace("<!-- lipri:metadata -->", () => metadata(route));
      },
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const home = bundle["index.html"];
        if (home?.type !== "asset" || typeof home.source !== "string") return;
        const html = home.source;
        for (const route of routes.filter((value) => value !== "/")) {
          this.emitFile({
            type: "asset",
            fileName: `${route.slice(1)}/index.html`,
            source: html.replace(block, () => metadata(route)),
          });
        }
        this.emitFile({
          type: "asset",
          fileName: "404.html",
          source: html.replace(block, () => metadata("/404")),
        });
        if (indexable) this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
        if (sitemap) this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
      },
    },
  };
}
