import dashboard from "../assets/screenshots/dashboard.jpg";
import registrosQr from "../assets/screenshots/registros-qr.jpg";
import controlQr from "../assets/screenshots/control-qr.jpg";
import envios from "../assets/screenshots/envios.jpg";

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
    </section>
  );
}
