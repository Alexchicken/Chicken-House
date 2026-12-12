
export default function SobreNosotros() {
    const valores = [
        ["🤝", "RESPONSABILIDAD", "Ofrecemos una atención responsable y amable a nuestros clientes."],
        ["⭐", "CALIDAD", "Preparamos nuestros productos buscando siempre un gran sabor."],
        ["💬", "HONESTIDAD", "Trabajamos con transparencia y respeto hacia nuestros clientes."],
        ["🔥", "PASIÓN", "Nos apasiona preparar alimentos deliciosos para compartir."]
    ];

    return (
        <div className="bg-white text-gray-900">

            <section
                id="nosotros"
                className="relative overflow-hidden bg-black px-6 py-24"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-red-950 opacity-90"></div>

                <div className="relative mx-auto max-w-7xl text-center">
                    <span className="font-bold tracking-[5px] text-red-500">
                        CONÓCENOS
                    </span>

                    <h1 className="mt-6 text-5xl font-black text-white md:text-7xl">
                        SOBRE <span className="text-red-600">NOSOTROS</span>
                    </h1>

                    <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-gray-300">
                        Somos CHICKEN HOUSE, un restaurante dedicado a
                        ofrecer alimentos deliciosos, preparados para
                        disfrutar en familia y con amigos.
                    </p>

                    <div className="mx-auto mt-8 h-1 w-24 bg-red-600"></div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20">
                <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-2">

                    <div>
                        <span className="font-bold tracking-[4px] text-red-600">
                            NUESTRA HISTORIA
                        </span>

                        <h2 className="mt-4 text-4xl font-black">
                            ¿QUIÉNES SOMOS?
                        </h2>

                        <p className="mt-6 leading-relaxed text-gray-600">
                            CHICKEN HOUSE es un restaurante creado para
                            ofrecer diferentes opciones de comida,
                            especializándose en pollo frito, hamburguesas,
                            alitas, papas y paquetes familiares.
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Nuestro propósito es brindar una experiencia
                            agradable, con alimentos deliciosos y una
                            atención que haga que nuestros clientes
                            quieran regresar.
                        </p>
                    </div>

                    <div className="relative">
                        <img
                            src="/imagenes/pollo.jpg"
                            alt="Pollo frito de CHICKEN HOUSE"
                            className="h-[400px] w-full rounded-2xl object-cover shadow-xl"
                        />

                        <div className="absolute -bottom-5 -left-5 rounded-xl bg-red-600 p-6 text-white shadow-lg">
                            <h3 className="text-2xl font-black">
                                GRAN SABOR
                            </h3>
                            <p className="font-bold">
                                GRANDES MOMENTOS
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            <section id="filosofia" className="bg-gray-100 px-6 py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-14 text-center">
                        <span className="font-bold tracking-[4px] text-red-600">
                            NUESTROS OBJETIVOS
                        </span>

                        <h2 className="mt-3 text-4xl font-black">
                            MISIÓN Y VISIÓN
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

                        <div className="rounded-2xl border-t-4 border-red-600 bg-white p-10 shadow-md transition hover:shadow-xl">
                            <div className="mb-6 text-5xl">🎯</div>

                            <h3 className="text-2xl font-black">
                                NUESTRA MISIÓN
                            </h3>

                            <p className="mt-5 leading-relaxed text-gray-600">
                                Ofrecer alimentos de calidad, con buen
                                sabor y una atención amable, buscando
                                satisfacer a nuestros clientes en cada
                                visita.
                            </p>
                        </div>

                        <div className="rounded-2xl border-t-4 border-black bg-white p-10 shadow-md transition hover:shadow-xl">
                            <div className="mb-6 text-5xl">🚀</div>

                            <h3 className="text-2xl font-black">
                                NUESTRA VISIÓN
                            </h3>

                            <p className="mt-5 leading-relaxed text-gray-600">
                                Convertirnos en un restaurante reconocido
                                por nuestros productos, servicio y sabor,
                                logrando que CHICKEN HOUSE sea la opción
                                favorita de nuestros clientes.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            <section className="px-6 py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-14 text-center">
                        <span className="font-bold tracking-[4px] text-red-600">
                            LO QUE NOS REPRESENTA
                        </span>

                        <h2 className="mt-3 text-4xl font-black">
                            NUESTROS VALORES
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
                        {valores.map((valor, index) => (
                            <div
                                key={index}
                                className="rounded-2xl border border-gray-200 p-8 text-center transition hover:border-red-600 hover:shadow-xl"
                            >
                                <span className="text-5xl">
                                    {valor[0]}
                                </span>

                                <h3 className="mt-5 text-lg font-black">
                                    {valor[1]}
                                </h3>

                                <p className="mt-3 text-sm leading-relaxed text-gray-500">
                                    {valor[2]}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            <section className="bg-black px-6 py-20 text-center">
                <div className="mx-auto max-w-4xl">

                    <h2 className="text-4xl font-black text-white md:text-5xl">
                        MÁS QUE COMIDA,
                        <span className="text-red-600"> UNA EXPERIENCIA.</span>
                    </h2>

                    <p className="mt-6 text-lg text-gray-300">
                        CHICKEN HOUSE, el sabor que te hace volver.
                    </p>

                    <div className="mx-auto mt-8 h-1 w-24 bg-red-600"></div>

                </div>
            </section>

        </div>
    );
}
