const pasos = [
  {
    numero: "01",
    titulo: "Cargás el servicio",
    texto:
      "Cliente, lugar, horarios y cuántas personas necesitás. El sistema arma la oferta automáticamente.",
  },
  {
    numero: "02",
    titulo: "Se ofrece el turno por WhatsApp",
    texto:
      "Cada persona asignada recibe el detalle completo con un botón para aceptar y otro para rechazar. Sin ambigüedad, sin grupo.",
  },
  {
    numero: "03",
    titulo: "El equipo se arma solo",
    texto:
      "Quien confirma queda en la lista. Quien rechaza libera el lugar al instante para reasignar. Nadie recibe la oferta dos veces.",
  },
  {
    numero: "04",
    titulo: "Control de entrada y salida por QR",
    texto:
      "El día del servicio, cada persona escanea un código para registrar su llegada y su salida. Las horas quedan documentadas, no estimadas.",
  },
  {
    numero: "05",
    titulo: "El coordinador ve todo en un panel",
    texto:
      "Quién confirmó, quién falta, quién ya fichó. Notificaciones automáticas ante cada confirmación o rechazo, sin tener que preguntar.",
  },
];

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="border-t border-ink/10 bg-paper-dim py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-14 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal">
            Cómo funciona
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            De la oferta de turno al parte de servicio, todo en un mismo circuito.
          </h2>
        </div>
        <div className="space-y-8">
          {pasos.map((p) => (
            <div key={p.numero} className="flex gap-6 rounded-2xl bg-paper p-6 shadow-sm">
              <span className="font-mono text-2xl font-bold text-teal/50">{p.numero}</span>
              <div>
                <h3 className="font-semibold text-ink">{p.titulo}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/60">{p.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
