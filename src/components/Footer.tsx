export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper-dim">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Eukos Gestión. Un proyecto de Comida Le Monde Gourmet SL.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="/privacidad" className="hover:text-teal">
            Privacidad
          </a>
          <a href="/terminos" className="hover:text-teal">
            Términos
          </a>
          <a href="mailto:jcarrizo@jcarrizo.com" className="hover:text-teal">
            jcarrizo@jcarrizo.com
          </a>
        </div>
      </div>
    </footer>
  );
}
