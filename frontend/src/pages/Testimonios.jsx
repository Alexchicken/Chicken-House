
export default function Testimonios() {
    const testimonios = [
        {
            nombre: "Carlos Martínez",
            comentario: "El pollo frito está delicioso, tiene un gran sabor y es muy crujiente.",
            estrellas: "★★★★★"
        },
        {
            nombre: "María González",
            comentario: "Me encantaron las hamburguesas y las papas. Todo estuvo muy rico.",
            estrellas: "★★★★★"
        },
        {
            nombre: "José Hernández",
            comentario: "Los paquetes familiares son una excelente opción para compartir.",
            estrellas: "★★★★★"
        }
    ];

    return (
        <section id="testimonios" className="bg-gray-100 px-6 py-20">
            <div className="mx-auto max-w-7xl">

                <div className="mb-14 text-center">
                    <span className="font-bold tracking-[4px] text-red-600">
                        LO QUE OPINAN NUESTROS CLIENTES
                    </span>

                    <h2 className="mt-3 text-4xl font-black text-gray-900 md:text-5xl">
                        TESTIMONIOS
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                        Conoce algunas opiniones sobre nuestros productos
                        y la experiencia de CHICKEN HOUSE.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

                    {testimonios.map((testimonio, index) => (
                        <div
                            key={index}
                            className="rounded-2xl border-t-4 border-red-600 bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="mb-5 text-2xl tracking-widest text-red-600">
                                {testimonio.estrellas}
                            </div>

                            <p className="leading-relaxed text-gray-600">
                                "{testimonio.comentario}"
                            </p>

                            <div className="mt-7 border-t border-gray-200 pt-5">
                                <h3 className="text-lg font-black text-gray-900">
                                    {testimonio.nombre}
                                </h3>

                                <span className="text-sm font-semibold text-red-600">
                                    Cliente de CHICKEN HOUSE
                                </span>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
