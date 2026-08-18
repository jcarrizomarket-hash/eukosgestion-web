export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal/10 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-teal">
          Software para catering y personal de eventos
        </span>
        <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Coordiná camareros por WhatsApp,
          <br className="hidden sm:block" /> no por{" "}
          <span className="text-teal">un grupo que nadie controla</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink/70">
          Eukos Gestión ofrece cada turno, confirma quién va a estar y controla entrada y
          salida por QR — todo por el canal que tu equipo ya usa todos los días. Nace para
          catering y eventos; el mismo motor escala a cualquier equipo que trabaja en la
          calle.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contacto"
            className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-teal"
          >
            Pedir una demo
          </a>
          <a
            href="#como-funciona"
            className="rounded-full border border-ink/20 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Ver cómo funciona
          </a>
        </div>
      </div>
    </section>
  );
}
