import dashboard from "../assets/screenshots/dashboard.jpg";
import registrosQr from "../assets/screenshots/registros-qr.jpg";
import controlQr from "../assets/screenshots/control-qr.jpg";
import envios from "../assets/screenshots/envios.jpg";
import entrevistasDashboard from "../assets/screenshots/entrevistas-dashboard.jpg";
import entrevistasCandidatos from "../assets/screenshots/entrevistas-candidatos.jpg";
import entrevistasDocumentos from "../assets/screenshots/entrevistas-documentos.jpg";
import entrevistasLista from "../assets/screenshots/entrevistas-lista.jpg";

function Frame({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-lg">
      <div className="flex items-center gap-1.5 border-b border-ink/10 bg-paper-dim px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
      </div>
      <img src={src} alt={alt} className="w-full" loading="lazy" />
      <p className="border-t border-ink/10 px-4 py-3 text-sm font-medium text-ink/70">
        {caption}
      </p>
    </div>
  );
}

const videos = [
  { src: "/videos/demo-final-femenino.mp4", caption: "Demo del producto" },
  { src: "/videos/linkedin-del-aviso-al-fichaje.mp4", caption: "Del aviso al fichaje" },
  { src: "/videos/linkedin-del-pedido-al-fichaje.mp4", caption: "Del pedido al fichaje" },
  { src: "/videos/linkedin-horas-que-facturas.mp4", caption: "Las horas que facturas" },
  { src: "/videos/linkedin-parte-se-escribe-solo.mp4", caption: "El parte se escribe solo" },
];

const [featured, ...rest] = videos;

export default function Capturas() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <div className="mb-14 max-w-xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-teal">
          El producto
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Así se ve por dentro.
        </h2>
      </div>

      <Frame src={dashboard} alt="Dashboard de gestión de Eukos Gestión" caption="Dashboard con los eventos y servicios en curso" />

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <Frame src={registrosQr} alt="Registros de entrada y salida por QR" caption="Registros de entrada y salida, con horas calculadas automáticamente" />
        <Frame src={controlQr} alt="Código QR de control de entrada y salida" caption="Cada evento genera su propio QR de control" />
        <Frame src={envios} alt="Panel de envíos y comunicación" caption="Ofertas de turno y confirmaciones, todo desde un mismo panel" />
      </div>

      <div className="mt-20 mb-8 flex items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-teal">
          Gestión de Entrevistas
        </span>
        <span className="rounded-full bg-teal/10 px-2.5 py-0.5 text-[11px] font-semibold text-teal">
          En vivo
        </span>
      </div>

      <Frame src={entrevistasDashboard} alt="Dashboard de Gestión de Entrevistas" caption="Candidatos, documentación y entrevistas programadas, de un vistazo" />

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <Frame src={entrevistasCandidatos} alt="Listado de candidatos" caption="Candidatos con documentación completa o pendiente, separados automáticamente" />
        <Frame src={entrevistasDocumentos} alt="Gestión de documentos por candidato" caption="CV, DNI y datos bancarios, con seguimiento de qué falta subir" />
        <Frame src={entrevistasLista} alt="Lista de entrevistas del día" caption="Entrevistas del día con estado de documentación y acción rápida" />
      </div>

      <div className="mt-20 mb-8 flex items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-teal">
          En vídeo
        </span>
      </div>

      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-lg">
        <video src={featured.src} controls preload="metadata" playsInline className="w-full bg-black" />
        <p className="border-t border-ink/10 px-4 py-3 text-sm font-medium text-ink/70">
          {featured.caption}
        </p>
      </div>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {rest.map((v) => (
          <div key={v.src} className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-lg">
            <video src={v.src} controls preload="metadata" playsInline className="w-full bg-black" />
            <p className="border-t border-ink/10 px-4 py-3 text-sm font-medium text-ink/70">
              {v.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
