
import { useState } from "react";

export default function Galeria() {
    const [imagenSeleccionada, setImagenSeleccionada] = useState(null);

    const imagenes = [
        { nombre: "Pollo frito", imagen: "/pollo.jpg" },
        { nombre: "Hamburguesas", imagen: "/hamburguesas.jpg" },
        { nombre: "Alitas", imagen: "/alitas.jpg" },
        { nombre: "Papas fritas", imagen: "/papas.jpg" },
        { nombre: "Paquetes familiares", imagen: "/paquetes.jpg" },
        { nombre: "Nuggets de pollo", imagen: "/nuggets.png" }
    ];

    const videos = [
        { nombre: "Promociones y sabor", id: "a_jTgglkgJ8" },
        { nombre: "El sabor del pollo", id: "V-8U-nMDj9Q" }
    ];

    const cambiarImagen = (direccion) => {
        setImagenSeleccionada((actual) => {
            const nuevoIndice =
                (actual.indice + direccion + imagenes.length) % imagenes.length;

            return {
                ...imagenes[nuevoIndice],
                indice: nuevoIndice
            };
        });
    };

    return (
        <>
            {/* GALERÍA DE IMÁGENES */}
            <section id="galeria" className="bg-white px-6 py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-14 text-center">
                        <span className="font-bold tracking-[4px] text-red-600">
                            CALIDAD Y SABOR
                        </span>

                        <h2 className="mt-3 text-4xl font-black text-gray-900 md:text-5xl">
                            NUESTRA GALERÍA
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            Conoce nuestra variedad de alimentos y descubre
                            todo lo que tenemos para ofrecerte.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {imagenes.map((item, index) => (
                            <div
                                key={index}
                                onClick={() => setImagenSeleccionada({
                                    ...item,
                                    indice: index
                                })}
                                className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                            >
                                <img
                                    src={item.imagen}
                                    alt={item.nombre}
                                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-6">
                                    <h3 className="text-2xl font-black text-white">
                                        {item.nombre}
                                    </h3>
                                </div>

                                <div className="absolute right-4 top-4 rounded-full bg-white/90 p-3 text-gray-900 opacity-0 transition group-hover:opacity-100">
                                    <span className="text-xl">🔍</span>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* IMAGEN EN PANTALLA COMPLETA */}
            {imagenSeleccionada && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4"
                    onClick={() => setImagenSeleccionada(null)}
                >
                    {/* BOTÓN CERRAR */}
                    <button
                        onClick={() => setImagenSeleccionada(null)}
                        className="absolute right-6 top-5 z-50 text-4xl font-bold text-white hover:text-red-500"
                        aria-label="Cerrar imagen"
                    >
                        &times;
                    </button>

                    {/* IMAGEN */}
                    <div
                        className="flex max-h-[90vh] max-w-6xl flex-col items-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={imagenSeleccionada.imagen}
                            alt={imagenSeleccionada.nombre}
                            className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
                        />

                        <h3 className="mt-4 text-center text-2xl font-bold text-white">
                            {imagenSeleccionada.nombre}
                        </h3>

                        <p className="mt-2 text-gray-300">
                            Imagen {imagenSeleccionada.indice + 1} de {imagenes.length}
                        </p>
                    </div>

                    {/* ANTERIOR */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            cambiarImagen(-1);
                        }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/20 px-4 py-3 text-3xl text-white hover:bg-red-600"
                        aria-label="Imagen anterior"
                    >
                        &#10094;
                    </button>

                    {/* SIGUIENTE */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            cambiarImagen(1);
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/20 px-4 py-3 text-3xl text-white hover:bg-red-600"
                        aria-label="Imagen siguiente"
                    >
                        &#10095;
                    </button>
                </div>
            )}

            {/* GALERÍA DE VIDEOS */}
            <section id="videos" className="bg-gray-100 px-6 py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 text-center">
                        <span className="font-bold tracking-[4px] text-red-600">
                            CONTENIDO AUDIOVISUAL
                        </span>

                        <h2 className="mt-3 text-4xl font-black text-gray-900 md:text-5xl">
                            VIDEOS DESTACADOS
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            Disfruta de estos videos y descubre nuevas
                            ideas para disfrutar el sabor del pollo.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        {videos.map((video, index) => (
                            <a
                                key={index}
                                href={`https://www.youtube.com/watch?v=${video.id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group overflow-hidden rounded-2xl bg-white shadow-xl transition duration-300 hover:-translate-y-2"
                            >
                                <div className="relative aspect-video overflow-hidden">
                                    <img
                                        src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                                        alt={video.nombre}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/40">
                                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-600 text-white shadow-xl transition group-hover:scale-110">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="currentColor"
                                                className="h-10 w-10"
                                            >
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-5">
                                    <h3 className="text-xl font-bold text-gray-900">
                                        {video.nombre}
                                    </h3>

                                    <p className="mt-2 font-semibold text-red-600">
                                        Ver video en YouTube →
                                    </p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* REPRODUCTOR DE AUDIO */}
            <section id="audio" className="bg-white px-6 py-16">
                <div className="mx-auto max-w-3xl rounded-2xl bg-gray-900 p-8 text-center shadow-xl">
                    <span className="font-bold tracking-[4px] text-red-400">
                        EXPERIENCIA CHICKEN HOUSE
                    </span>

                    <h2 className="mt-3 text-3xl font-black text-white">
                        MÚSICA PARA DISFRUTAR
                    </h2>

                    <p className="mb-6 mt-3 text-gray-300">
                        Disfruta de nuestra selección musical mientras
                        conoces nuestros productos.
                    </p>

                    <audio controls className="mx-auto w-full">
                        <source src="/audio/musica.wav" type="audio/wav" />
                        Tu navegador no soporta la reproducción de audio.
                    </audio>
                </div>
            </section>

            {/* UBICACIÓN */}
            <section id="ubicacion" className="bg-gray-100 px-6 py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 text-center">
                        <span className="font-bold tracking-[4px] text-red-600">
                            VISÍTANOS
                        </span>

                        <h2 className="mt-3 text-4xl font-black text-gray-900 md:text-5xl">
                            NUESTRA UBICACIÓN
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            Consulta el mapa y conoce un establecimiento
                            de comida rápida como referencia.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
                        <iframe
                            src="https://www.google.com/maps?q=KFC+San+Mateo+Atenco+Estado+de+Mexico&output=embed"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Ubicación de restaurante"
                        ></iframe>

                        <div className="p-6">
                            <h3 className="text-2xl font-black text-gray-900">
                                Restaurante de ejemplo
                            </h3>

                            <p className="mt-2 text-gray-600">
                                San Mateo Atenco, Estado de México.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
