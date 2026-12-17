import { MetadataRoute } from "next"

// Sitio cerrado. Se permite el rastreo a propósito: así los buscadores ven el
// noindex (meta + X-Robots-Tag) y retiran las páginas del índice. Si se usara
// "Disallow: /", Google no podría leer el noindex y las URLs seguirían listadas.
// Sin sitemaps: ya no hay contenido que indexar.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
  }
}
