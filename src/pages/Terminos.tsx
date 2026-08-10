export default function Terminos() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-3xl mx-auto px-6 py-6">
          <h1 className="text-gray-900 text-2xl font-bold">Términos y Condiciones del servicio de WhatsApp</h1>
          <p className="text-sm text-gray-600 mt-1">Comida Le Monde Gourmet SL</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10 space-y-8 text-gray-700 leading-relaxed">
        <section>
          <p className="text-sm text-gray-500">Última actualización: agosto de 2026</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Descripción del servicio</h2>
          <p>
            <strong>Comida Le Monde Gourmet SL</strong> utiliza WhatsApp para comunicarse de forma
            operativa con su personal de hostelería (ofertas y confirmaciones de turno, códigos de
            fichaje) y para responder consultas de clientes sobre servicios de catering y organización
            de eventos.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">2. Cómo se inicia la comunicación</h2>
          <p>
            El personal recibe mensajes como parte de su relación laboral o de colaboración con la
            empresa. Los clientes reciben respuestas únicamente después de haber iniciado ellos mismos
            una conversación por WhatsApp con nuestro número.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">3. Frecuencia de mensajes</h2>
          <p>
            La frecuencia varía según la actividad: el personal puede recibir mensajes cuando hay turnos
            disponibles o novedades sobre una asignación; los clientes reciben respuestas en función de su
            propia conversación. No enviamos mensajes masivos recurrentes.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">4. Costes</h2>
          <p>
            Pueden aplicarse tarifas de mensajería y datos de tu operador móvil ("Message and data rates
            may apply"). Estas tarifas dependen de tu plan de datos, no de nosotros.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">5. Cómo darte de baja</h2>
          <p>
            Podés cancelar la recepción de mensajes en cualquier momento respondiendo{' '}
            <strong>STOP</strong> o <strong>BAJA</strong>. Para volver a recibir mensajes después de darte
            de baja, contactanos directamente a{' '}
            <a href="mailto:jcarrizo@jcarrizo.com" className="text-blue-600 underline">
              jcarrizo@jcarrizo.com
            </a>. Respondé <strong>AYUDA</strong> o <strong>HELP</strong> en cualquier momento para
            obtener asistencia.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">6. Uso aceptable</h2>
          <p>
            Este canal está pensado para comunicación operativa entre Comida Le Monde Gourmet SL y su
            personal o clientes. No debe usarse para enviar contenido ilícito, ofensivo o no relacionado
            con el servicio.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">7. Privacidad</h2>
          <p>
            El tratamiento de tus datos personales se describe en nuestra{' '}
            <a href="/privacidad" className="text-blue-600 underline">
              Política de Privacidad
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">8. Cambios en estos términos</h2>
          <p>
            Podemos actualizar estos términos ocasionalmente. La fecha de última actualización figura al
            inicio de esta página.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">9. Contacto</h2>
          <p>
            Ante cualquier duda sobre este servicio, escribinos a{' '}
            <a href="mailto:jcarrizo@jcarrizo.com" className="text-blue-600 underline">
              jcarrizo@jcarrizo.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
