export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal/10 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-teal">
          Gestión operativa de personal
        </span>
        <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          El personal que trabaja en la calle,
          <br className="hidden sm:block" /> coordinado{" "}
          <span className="text-teal">sin planillas ni WhatsApp suelto</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink/70">
          Eukos Gestión automatiza la asignación de turnos, la confirmación de asistencia y el
          control de entrada/salida de tu personal operativo — camareros, repartidores,
          técnicos, cualquier equipo que sale a cumplir servicios fuera de la oficina.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:jcarrizo@jcarrizo.com"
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
