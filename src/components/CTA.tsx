import { useState, type FormEvent } from "react";
import { supabase } from "../lib/supabase";

type Estado = "idle" | "enviando" | "ok" | "error";

export default function CTA() {
  const [estado, setEstado] = useState<Estado>("idle");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [mensaje, setMensaje] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (estado === "enviando") return;
    setEstado("enviando");

    const { error } = await supabase.from("leads").insert({
      nombre,
      email,
      telefono: telefono || null,
      mensaje,
      origen: "eukosgestion.com",
    });

    if (error) {
      console.error("Error al guardar el lead:", error);
      setEstado("error");
      return;
    }

    setEstado("ok");
    setNombre("");
    setEmail("");
    setTelefono("");
    setMensaje("");
  }

  if (estado === "ok") {
    return (
      <section id="contacto" className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">¡Gracias por escribir!</h2>
        <p className="mx-auto mt-4 max-w-xl text-ink/70">
          Recibimos tu mensaje. Te vamos a responder a la brevedad.
        </p>
      </section>
    );
  }

  return (
    <section id="contacto" className="mx-auto max-w-xl px-6 py-24">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          ¿Coordinás personal que sale a trabajar a la calle?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-ink/70">
          Contanos cómo trabajás hoy y te mostramos cómo Eukos Gestión reemplaza el WhatsApp
          suelto y las planillas por un circuito ordenado, de punta a punta.
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-10 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
          />
        </div>
        <input
          type="tel"
          placeholder="Teléfono (opcional)"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
        />
        <textarea
          required
          placeholder="Contanos cómo coordinás personal hoy"
          rows={4}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className="w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
        />

        {estado === "error" && (
          <p className="text-sm text-red-600">
            No se pudo enviar. Probá de nuevo, o escribinos directo a{" "}
            <a href="mailto:jcarrizo@jcarrizo.com" className="underline">
              jcarrizo@jcarrizo.com
            </a>
            .
          </p>
        )}

        <button
          type="submit"
          disabled={estado === "enviando"}
          className="w-full rounded-full bg-ink px-8 py-4 text-sm font-semibold text-paper transition-colors hover:bg-teal disabled:opacity-60"
        >
          {estado === "enviando" ? "Enviando..." : "Pedir demo"}
        </button>
      </form>
    </section>
  );
}
