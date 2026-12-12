
export default function Menu() {
    const productos = [
        {
            nombre: "POLLO FRITO",
            descripcion: "Delicioso pollo crujiente preparado con nuestra receta especial.",
            precio: "$89.00",
            imagen: "/imagenes/pollo.jpg"
        },
        {
            nombre: "HAMBURGUESAS",
            descripcion: "Hamburguesas con ingredientes frescos y mucho sabor.",
            precio: "$99.00",
            imagen: "/imagenes/hamburguesas.jpg"
        },
        {
            nombre: "ALITAS",
            descripcion: "Alitas deliciosas para disfrutar en cualquier momento.",
            precio: "$109.00",
            imagen: "/imagenes/alitas.jpg"
        },
        {
            nombre: "PAPAS FRITAS",
            descripcion: "Papas doradas y crujientes para acompañar tu comida.",
            precio: "$49.00",
            imagen: "/imagenes/papas.jpg"
        },
        {
            nombre: "PAQUETES FAMILIARES",
            descripcion: "Una combinación especial para compartir en familia.",
            precio: "$299.00",
            imagen: "/imagenes/paquetes.jpg"
        },
        {
            nombre: "NUGGETS",
            descripcion: "Deliciosos nuggets de pollo crujientes por fuera y suaves por dentro.",
            precio: "$69.00",
            imagen: "/imagenes/nuggets.png"
        }
    ];

    return (
        <section id="menu" className="bg-gray-100 px-6 py-20">
            <div className="mx-auto max-w-7xl">

                <div className="mb-14 text-center">
                    <span className="font-bold tracking-[4px] text-red-600">
                        NUESTROS PRODUCTOS
                    </span>

                    <h2 className="mt-3 text-4xl font-black text-gray-900 md:text-5xl">
                        NUESTRO MENÚ
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                        Descubre nuestros deliciosos productos y disfruta
                        el auténtico sabor de CHICKEN HOUSE.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">

                    {productos.map((producto, index) => (
                        <div
                            key={index}
                            className="overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <img
                                src={producto.imagen}
                                alt={producto.nombre}
                                className="h-56 w-full object-cover"
                            />

                            <div className="p-6">
                                <h3 className="text-xl font-black text-gray-900">
                                    {producto.nombre}
                                </h3>

                                <p className="mt-3 leading-relaxed text-gray-600">
                                    {producto.descripcion}
                                </p>

                                <div className="mt-5">
                                    <span className="text-2xl font-black text-red-600">
                                        {producto.precio}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
