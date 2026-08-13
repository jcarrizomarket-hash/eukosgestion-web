const modulos = [
  {
    estado: "En vivo",
    activo: true,
    titulo: "Gestión de Servicios",
    texto: "Pedidos, asignación de personal, confirmación por WhatsApp y control de asistencia por QR.",
  },
  {
    estado: "En vivo",
    activo: true,
    titulo: "Gestión de Entrevistas",
    texto: "Reclutamiento y selección de personal: candidatos, documentación y entrevistas, integrado con el mismo panel operativo.",
  },
  {
    estado: "En el roadmap",
    activo: false,
    titulo: "Nuevos rubros",
    texto: "El mismo motor, adaptado a mantenimiento, limpieza, reparto y otros equipos que trabajan en la calle.",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="border-t border-ink/10 bg-paper-dim py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-14 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal">
            Roadmap
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Una plataforma que se va ampliando por módulos.
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {modulos.map((m) => (
            <div
              key={m.titulo}
              className={`rounded-2xl border p-6 ${
                m.activo ? "border-teal/40 bg-teal/5" : "border-ink/10 bg-paper"
              }`}
            >
              <span
                className={`text-xs font-semibold uppercase tracking-widest ${
                  m.activo ? "text-teal" : "text-ink/40"
                }`}
              >
                {m.estado}
              </span>
              <h3 className="mt-3 font-semibold text-ink">{m.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{m.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
