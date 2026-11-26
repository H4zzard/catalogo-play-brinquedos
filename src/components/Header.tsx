import { Confetti, RainbowArc } from "./Decorations";

export function Header() {
  return (
    <header className="relative isolate overflow-hidden px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-2">
      {/* Decoração discreta: arco-íris + confetes em baixa opacidade */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-full">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue-soft/70 via-white to-white" />
        <RainbowArc className="absolute top-6 left-1/2 w-[min(560px,120vw)] -translate-x-1/2 [mask-image:linear-gradient(to_bottom,black_55%,transparent_92%)] opacity-[0.13]" />
        <Confetti className="absolute inset-x-0 top-0 h-[min(62%,22rem)] opacity-40" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h1 className="sr-only">Play Brinquedos — Catálogo e Orçamentos</h1>
        {/* eslint-disable-next-line @next/next/no-img-element -- logo já otimizada (WebP) */}
        <img
          src="/logo-360.webp"
          srcSet="/logo-360.webp 360w, /logo-720.webp 720w"
          sizes="(min-width: 768px) 224px, 176px"
          alt="Play Brinquedos"
          width={360}
          height={360}
          fetchPriority="high"
          decoding="async"
          className="h-auto w-44 mix-blend-multiply md:w-56"
        />
        <p className="mt-3 text-xl font-extrabold tracking-tight text-ink sm:text-2xl md:text-3xl">
          Que bom ter você aqui!{" "}
          <span aria-hidden="true" className="inline-block">
            🎈
          </span>
        </p>
        <p className="mt-1.5 max-w-md text-[15px] leading-snug text-muted sm:text-base">
          Escolha os brinquedos da sua festa e solicite um orçamento pelo WhatsApp.
        </p>
      </div>
    </header>
  );
}
