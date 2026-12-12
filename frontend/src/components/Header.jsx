
import { useState } from "react";

export default function Header({ onAdminSelect, onHome }) {
    const [administracionAbierta, setAdministracionAbierta] = useState(false);

    const enlaces = [
        ["Inicio", "#inicio"],
        ["Nosotros", "#nosotros"],
        ["Misión y Visión", "#filosofia"],
        ["Menú", "#menu"],
        ["Galería", "#galeria"],
        ["Testimonios", "#testimonios"],
        ["Contacto", "#contacto"]
    ];

    return (
        <header className="fixed top-0 left-0 z-50 w-full shadow-xl">

            {/* ENCABEZADO PRINCIPAL */}
            <div className="flex flex-col items-center justify-center gap-3 bg-black px-4 py-4 sm:flex-row sm:gap-6">

                {/* LOGOTIPO */}
                <img
                    src="/imagenes/logo-chicken.png"
                    alt="Logotipo Chicken House"
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                        console.error(
                            "No se encontró /imagenes/logo-chicken.png"
                        );
                    }}
                    className="h-24 w-24 rounded-full border-4 border-yellow-400 bg-white object-contain shadow-lg md:h-32 md:w-32"
                />

                {/* NOMBRE Y ESLOGAN */}
                <div className="text-center">

                    <h1 className="text-3xl font-black tracking-widest text-white sm:text-4xl md:text-5xl">
                        CHICKEN HOUSE
                    </h1>

                    <p className="mt-2 text-sm font-bold tracking-wider text-yellow-400 md:text-lg">
                        EL SABOR QUE TE HACE VOLVER
                    </p>

                    <p className="mt-1 text-xs font-semibold text-red-500">
                        POLLO CRUJIENTE • SABOR INIGUALABLE
                    </p>

                </div>
            </div>

            {/* BARRA DE NAVEGACIÓN */}
            <nav className="flex flex-wrap items-center justify-center gap-2 bg-red-700 px-3 py-3 md:gap-5">

                {enlaces.map(([nombre, enlace]) => (
                    <a
                        key={enlace}
                        href={enlace}
                        onClick={() => onHome?.()}
                        className="rounded-lg px-3 py-2 text-sm font-bold text-white transition duration-300 hover:bg-black hover:text-yellow-400 md:text-base"
                    >
                        {nombre}
                    </a>
                ))}

                {/* ADMINISTRACIÓN */}
                <div className="relative">

                    <button
                        type="button"
                        onClick={() =>
                            setAdministracionAbierta(!administracionAbierta)
                        }
                        className="rounded-lg bg-yellow-400 px-4 py-2 text-sm font-black text-black transition hover:bg-yellow-300 md:text-base"
                    >
                        Administración {administracionAbierta ? "▲" : "▼"}
                    </button>

                    {administracionAbierta && (
                        <div className="absolute right-0 top-full z-[60] mt-2 w-64 overflow-hidden rounded-xl border-2 border-yellow-400 bg-white shadow-2xl">

                            <div className="bg-black px-4 py-3 text-center font-black text-yellow-400">
                                PANEL DE ADMINISTRACIÓN
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    onAdminSelect?.("clientes");
                                    setAdministracionAbierta(false);
                                }}
                                className="block w-full border-b border-gray-200 px-4 py-4 text-left font-bold text-gray-800 transition hover:bg-red-100 hover:text-red-700"
                            >
                                👥 Administración de Clientes
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    onAdminSelect?.("productos");
                                    setAdministracionAbierta(false);
                                }}
                                className="block w-full px-4 py-4 text-left font-bold text-gray-800 transition hover:bg-red-100 hover:text-red-700"
                            >
                                🍗 Administración de Productos
                            </button>

                        </div>
                    )}

                </div>

            </nav>

        </header>
    );
}
