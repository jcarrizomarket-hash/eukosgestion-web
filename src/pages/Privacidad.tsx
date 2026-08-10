export default function Privacidad() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-3xl mx-auto px-6 py-6">
          <h1 className="text-gray-900 text-2xl font-bold">Política de Privacidad</h1>
          <p className="text-sm text-gray-600 mt-1">Comida Le Monde Gourmet SL</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10 space-y-8 text-gray-700 leading-relaxed">
        <section>
          <p className="text-sm text-gray-500">Última actualización: agosto de 2026</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Responsable del tratamiento</h2>
          <p>
            <strong>Comida Le Monde Gourmet SL</strong> es responsable del tratamiento de los datos
            personales descritos en esta política. Para cualquier consulta relacionada con tus datos
            o con esta política, podés escribirnos a{' '}
            <a href="mailto:jcarrizo@jcarrizo.com" className="text-blue-600 underline">
              jcarrizo@jcarrizo.com
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">2. Qué mensajes enviamos por WhatsApp</h2>
          <p>Utilizamos WhatsApp para comunicarnos con dos grupos de personas:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>
              <strong>Personal de hostelería (camareros/as) y coordinadores/as de equipo:</strong> ofertas
              de turno de trabajo, confirmación o rechazo de turnos, códigos QR de fichaje de entrada a
              eventos, y notificaciones operativas sobre el estado de las asignaciones.
            </li>
            <li>
              <strong>Clientes y potenciales clientes:</strong> respuestas a consultas sobre nuestros
              servicios de catering y organización de eventos, iniciadas por la propia persona al
              escribirnos.
            </li>
          </ul>
          <p className="mt-2">
            No enviamos mensajes promocionales masivos ni comunicaciones no solicitadas. Todos los
            mensajes son operativos o responden a una interacción iniciada por la persona destinataria.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">3. Qué datos tratamos</h2>
          <p>Según el caso, tratamos los siguientes datos:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Nombre y número de teléfono/WhatsApp.</li>
            <li>Contenido de los mensajes intercambiados (confirmaciones, consultas, respuestas).</li>
            <li>Historial de turnos, asignaciones y fichajes, en el caso del personal.</li>
            <li>Datos de contacto proporcionados voluntariamente por clientes en sus consultas.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">4. Base legal y finalidad</h2>
          <p>
            Tratamos estos datos para la gestión operativa de nuestro personal (ejecución de la relación
            laboral o de colaboración) y para atender consultas comerciales de clientes que nos contactan
            voluntariamente (interés legítimo / ejecución de medidas precontractuales a solicitud del
            interesado). No utilizamos estos datos con fines de marketing directo sin consentimiento
            expreso adicional.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">5. Cómo darte de baja (Opt-out)</h2>
          <p>
            Podés dejar de recibir mensajes en cualquier momento respondiendo <strong>STOP</strong> o{' '}
            <strong>BAJA</strong> al número desde el que te escribimos. Al hacerlo, no volverás a recibir
            mensajes automáticos nuestros. Si necesitás ayuda, respondé <strong>AYUDA</strong> o{' '}
            <strong>HELP</strong> y te indicaremos cómo contactarnos, o escribinos directamente a{' '}
            <a href="mailto:jcarrizo@jcarrizo.com" className="text-blue-600 underline">
              jcarrizo@jcarrizo.com
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">6. Con quién compartimos los datos</h2>
          <p>
            Utilizamos proveedores tecnológicos para operar el envío y recepción de mensajes de WhatsApp
            (Twilio Inc., como Business Solution Provider, y Meta/WhatsApp como plataforma de mensajería),
            que actúan como encargados del tratamiento. No vendemos ni cedemos tus datos a terceros con
            fines publicitarios.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">7. Conservación de datos</h2>
          <p>
            Conservamos los datos mientras dure la relación operativa (turno, evento o consulta) y durante
            el plazo adicional necesario para cumplir obligaciones legales o para la gestión interna del
            negocio, tras lo cual se eliminan o anonimizan.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">8. Tus derechos</h2>
          <p>
            Podés ejercer tus derechos de acceso, rectificación, supresión, oposición y portabilidad de
            tus datos escribiendo a{' '}
            <a href="mailto:jcarrizo@jcarrizo.com" className="text-blue-600 underline">
              jcarrizo@jcarrizo.com
            </a>. También tenés derecho a presentar una reclamación ante la Agencia Española de Protección
            de Datos (AEPD) si considerás que tus datos no se tratan correctamente.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">9. Cambios en esta política</h2>
          <p>
            Podemos actualizar esta política ocasionalmente. La fecha de última actualización figura al
            inicio de esta página.
          </p>
        </section>
      </div>
    </div>
  );
}
