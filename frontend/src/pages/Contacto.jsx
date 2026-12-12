
import { useState } from "react";

export default function Contacto() {
    const [formulario, setFormulario] = useState({
        nombre: "",
        correo: "",
        asunto: "",
        mensaje: ""
    });

    const [enviando, setEnviando] = useState(false);
    const [mensajeEstado, setMensajeEstado] = useState("");

    const manejarCambio = (e) => {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();

        setEnviando(true);
        setMensajeEstado("");

        try {
            const respuesta = await fetch(
                "https://formspree.io/f/meakjnpg",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: JSON.stringify({
                        Nombre: formulario.nombre,
                        "correo electronico": formulario.correo,
                        Asunto: formulario.asunto,
                        Comentarios: formulario.mensaje
                    })
                }
            );

            if (!respuesta.ok) {
                throw new Error("No se pudo enviar");
            }

            setFormulario({
                nombre: "",
                correo: "",
                asunto: "",
                mensaje: ""
            });

            setMensajeEstado("¡Tu mensaje se envió correctamente!");

          } catch {
            setMensajeEstado(
                "Ocurrió un error al enviar. Inténtalo nuevamente."
            );
        } finally {
            setEnviando(false);
        }
    };

    return (
        <section id="contacto" className="bg-gray-100 px-6 py-20">
            <div className="mx-auto max-w-5xl">

                <div className="mb-12 text-center">
                    <span className="font-bold tracking-[4px] text-red-600">
                        ESTAMOS PARA ATENDERTE
                    </span>

                    <h2 className="mt-4 text-4xl font-black text-gray-900 md:text-5xl">
                        CONTÁCTANOS
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-gray-600">
                        ¿Tienes alguna pregunta o comentario?
                        En CHICKEN HOUSE estamos para escucharte.
                    </p>
                </div>

                <form
                    onSubmit={manejarEnvio}
                    className="rounded-2xl bg-white p-8 shadow-xl md:p-12"
                >
                    <div className="grid grid-cols-1 gap-7 md:grid-cols-2">

                        <div>
                            <label htmlFor="nombre" className="mb-2 block font-bold text-gray-800">
                                Nombre completo
                            </label>

                            <input
                                type="text"
                                id="nombre"
                                name="nombre"
                                value={formulario.nombre}
                                onChange={manejarCambio}
                                placeholder="Tu nombre..."
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                            />
                        </div>

                        <div>
                            <label htmlFor="correo" className="mb-2 block font-bold text-gray-800">
                                Correo electrónico
                            </label>

                            <input
                                type="email"
                                id="correo"
                                name="correo"
                                value={formulario.correo}
                                onChange={manejarCambio}
                                placeholder="ejemplo@correo.com"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="asunto" className="mb-2 block font-bold text-gray-800">
                                Asunto
                            </label>

                            <input
                                type="text"
                                id="asunto"
                                name="asunto"
                                value={formulario.asunto}
                                onChange={manejarCambio}
                                placeholder="Motivo de consulta..."
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="mensaje" className="mb-2 block font-bold text-gray-800">
                                Mensaje
                            </label>

                            <textarea
                                id="mensaje"
                                name="mensaje"
                                value={formulario.mensaje}
                                onChange={manejarCambio}
                                rows="5"
                                placeholder="Escribe tu mensaje..."
                                required
                                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                            />
                        </div>

                    </div>

                    <button
                        type="submit"
                        disabled={enviando}
                        className="mt-8 w-full rounded-lg bg-red-700 py-4 font-black text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {enviando ? "Enviando..." : "ENVIAR MENSAJE"}
                    </button>

                    {mensajeEstado && (
                        <p
                            className="mt-5 text-center font-bold text-gray-800"
                            role="status"
                        >
                            {mensajeEstado}
                        </p>
                    )}

                </form>
            </div>
        </section>
    );
}
