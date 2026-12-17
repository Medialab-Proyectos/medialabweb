import { NextResponse, type NextRequest } from "next/server"

/**
 * Cierre del sitio: toda ruta pública lleva a la página de despedida (/).
 *
 * Se mantiene vivo solo el portal de empleados (/empleados + /api/empleados)
 * para que el equipo pueda descargar certificados, desprendibles y liquidación.
 * Para cerrarlo también, quita sus entradas de KEEP_PREFIXES y KEEP_FILES.
 *
 * Todas las respuestas llevan X-Robots-Tag: noindex para que Google y demás
 * buscadores saquen el sitio del índice (robots.txt sigue permitiendo el rastreo
 * a propósito: si se bloqueara, los buscadores no verían el noindex).
 */

const KEEP_PREFIXES = ["/empleados", "/api/empleados", "/images", "/_next"]

const KEEP_FILES = new Set([
  "/robots.txt",
  "/favicon.ico",
  "/icon.svg",
  "/apple-icon.png",
  "/icon-192x192.png",
  "/icon-512x512.png",
  "/icon-light-32x32.png",
  "/icon-dark-32x32.png",
  "/logo.svg",
  "/empleados.webmanifest",
  "/sw-empleados.js",
  "/google536ca94f4dd5d635.html", // verificación de Search Console
])

function noIndex(res: NextResponse) {
  res.headers.set("X-Robots-Tag", "noindex, nofollow")
  return res
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  const keep =
    pathname === "/" ||
    KEEP_FILES.has(pathname) ||
    KEEP_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))

  if (keep) return noIndex(NextResponse.next())

  if (pathname.startsWith("/api/")) {
    return noIndex(NextResponse.json({ error: "MediaLab Ingeniería cerró sus servicios." }, { status: 410 }))
  }

  return noIndex(NextResponse.redirect(new URL("/", req.url), 307))
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
}
