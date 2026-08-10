export default function ParaQuien() {
  return (
    <section id="para-quien" className="mx-auto max-w-5xl px-6 py-24">
      <div className="grid gap-12 sm:grid-cols-2 sm:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-teal">
            Para quién es
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Sistema de gestión de horarios
          </h2>
          <p className="mt-4 leading-relaxed text-ink/70">
            Hoy Eukos Gestión ayuda a la coordinación de toda empresa con empleados por
            tiempo parcial, por horas, servicios de reparación, servicios de asistencias,
            vigilancia. Resolviendo problemas reales de coordinación diaria.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold tracking-tight text-ink">
            Soluciones para cada empresa y sector
          </h3>
          <p className="mt-4 leading-relaxed text-ink/70">
            Cualquier empresa que envía personal constante a hacer servicios fuera de la oficina
            — mantenimiento, limpieza, montaje de eventos, reparto, promotoras — tiene el mismo
            problema: coordinar gente, confirmar turnos y controlar asistencia. Eukos Gestión
            está pensado para escalar a esos rubros sin rehacer nada de cero.
          </p>
        </div>
      </div>
    </section>
  );
}
