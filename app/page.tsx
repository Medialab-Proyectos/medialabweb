import type { Metadata } from "next"

// El sitio cerró: esta es la única página pública. proxy.ts redirige aquí
// cualquier otra ruta (salvo el portal de empleados).
export const metadata: Metadata = {
  title: { absolute: "Gracias por estos años | MediaLab Ingeniería" },
  description: "Gracias por haber confiado en nosotros durante estos años.",
  robots: { index: false, follow: false },
}

export default function FarewellPage() {
  return (
    <main
      id="main-content"
      className="relative min-h-dvh flex items-center justify-center px-6 py-16 bg-background text-foreground overflow-hidden"
    >
      <div
        className="absolute -top-32 -right-24 w-[28rem] h-[28rem] rounded-full blur-3xl pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, #F67327 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -left-24 w-[28rem] h-[28rem] rounded-full blur-3xl pointer-events-none opacity-15"
        style={{ background: "radial-gradient(circle, #008294 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center text-center">
        <span className="text-7xl md:text-8xl leading-none animate-hand-wave select-none" role="img" aria-label="Mano diciendo adiós">
          👋
        </span>

        <h1
          className="farewell-reveal mt-10 font-display font-bold text-4xl md:text-5xl tracking-tight text-balance opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          Gracias por haber confiado en nosotros
        </h1>

        <p
          className="farewell-reveal mt-6 text-lg md:text-xl leading-relaxed text-muted-foreground text-pretty opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          Fue un privilegio haber diseñado y construido junto a cada cliente, colaborador y estudiante que hizo parte
          de este camino. Les deseamos lo mejor en los años que vienen, en cada paso de su crecimiento profesional y
          empresarial.
        </p>

        <p
          className="farewell-reveal mt-8 font-medium text-foreground opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.9s" }}
        >
          Con gratitud, el equipo de MediaLab
        </p>

        <p
          className="farewell-reveal mt-12 text-sm text-muted-foreground opacity-0 animate-fade-in-up"
          style={{ animationDelay: "1.1s" }}
          lang="en"
        >
          Thank you for trusting us all these years.
        </p>
      </div>
    </main>
  )
}
