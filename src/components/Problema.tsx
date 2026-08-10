const puntos = [
  {
    titulo: "Grupos de WhatsApp que nadie controla",
    texto:
      "Ofertas de turno que se pierden en el chat, gente que confirma dos veces o no confirma nunca, y nadie sabe quién va a estar realmente el día del evento.",
  },
  {
    titulo: "Planillas que se desactualizan solas",
    texto:
      "Excel de asignaciones que vive en la cabeza del coordinador. Si esa persona no está, nadie más sabe quién falta o quién ya llegó.",
  },
  {
    titulo: "Sin forma real de controlar la asistencia",
    texto:
      "El personal dice que llegó, pero no hay ningún registro. Las horas trabajadas se calculan a ojo, y las diferencias terminan en discusiones.",
  },
];

export default function Problema() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-10 sm:grid-cols-3">
        {puntos.map((p) => (
          <div key={p.titulo}>
            <h3 className="font-semibold text-ink">{p.titulo}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">{p.texto}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
