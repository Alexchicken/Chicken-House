
export default function Footer() {
    return (
        <footer className="bg-black px-6 py-12 text-white">
            <div className="mx-auto max-w-7xl">

                <div className="grid grid-cols-1 gap-10 md:grid-cols-4">

                    {/* INFORMACIÓN */}
                    <div>
                        <h2 className="text-2xl font-black text-red-600">
                            CHICKEN HOUSE
                        </h2>

                        <p className="mt-4 leading-relaxed text-gray-400">
                            EL SABOR QUE TE HACE VOLVER.
                            Disfruta nuestro delicioso pollo frito,
                            hamburguesas, alitas y mucho más.
                        </p>
                    </div>

                    {/* NAVEGACIÓN */}
                    <div>
                        <h3 className="mb-4 text-lg font-bold">
                            NAVEGACIÓN
                        </h3>

                        <ul className="space-y-3 text-gray-400">
                            <li>
                                <a href="#inicio" className="transition hover:text-red-500">
                                    Inicio
                                </a>
                            </li>

                            <li>
                                <a href="#nosotros" className="transition hover:text-red-500">
                                    Nosotros
                                </a>
                            </li>

                            <li>
                                <a href="#filosofia" className="transition hover:text-red-500">
                                    Misión y Visión
                                </a>
                            </li>

                            <li>
                                <a href="#menu" className="transition hover:text-red-500">
                                    Menú
                                </a>
                            </li>

                            <li>
                                <a href="#galeria" className="transition hover:text-red-500">
                                    Galería
                                </a>
                            </li>

                            <li>
                                <a href="#contacto" className="transition hover:text-red-500">
                                    Contacto
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* CONTACTO */}
                    <div>
                        <h3 className="mb-4 text-lg font-bold">
                            CONTACTO
                        </h3>

                        <p className="text-gray-400">
                            CHICKEN HOUSE
                        </p>

                        <p className="mt-2 text-gray-400">
                            EL SABOR QUE TE HACE VOLVER
                        </p>
                    </div>

                    {/* REDES SOCIALES */}
                    <div>
                        <h3 className="mb-5 text-lg font-bold">
                            SÍGUENOS
                        </h3>

                        <p className="mb-5 text-gray-400">
                            Descubre promociones, novedades
                            y contenido en nuestras redes sociales.
                        </p>

                        <div className="flex flex-wrap gap-4">

                            {/* INSTAGRAM */}
                            <a
                                href="https://www.instagram.com/kfcmexico/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                title="Instagram"
                                className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white transition hover:-translate-y-1 hover:scale-110"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="h-6 w-6"
                                >
                                    <rect x="3" y="3" width="18" height="18" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="18" cy="6" r="1" fill="currentColor" />
                                </svg>
                            </a>

                            {/* FACEBOOK */}
                            <a
                                href="https://www.facebook.com/KFCMexico/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                title="Facebook"
                                className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white transition hover:-translate-y-1 hover:scale-110 hover:bg-blue-700"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="h-6 w-6"
                                >
                                    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z" />
                                </svg>
                            </a>

                            {/* TIKTOK */}
                            <a
                                href="https://www.tiktok.com/search?q=KFC%20M%C3%A9xico"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                title="TikTok"
                                className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-800 text-white transition hover:-translate-y-1 hover:scale-110 hover:bg-black"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="h-6 w-6"
                                >
                                    <path d="M19.6 7.2a5.5 5.5 0 0 1-3.4-1.2v8.2a5.8 5.8 0 1 1-5.8-5.8c.4 0 .8 0 1.2.1v3.2a2.6 2.6 0 1 0 1.7 2.5V2h3.2c.2 1.8 1.5 3.2 3.1 3.5z" />
                                </svg>
                            </a>

                        </div>

                        <p className="mt-4 text-xs text-gray-500">
                            Síguenos y conoce más sobre nuestros productos.
                        </p>
                    </div>

                </div>

                {/* DERECHOS RESERVADOS */}
                <div className="mt-10 border-t border-gray-800 pt-6 text-center">
                    <p className="text-sm text-gray-500">
                        © 2026 CHICKEN HOUSE. Todos los derechos reservados.
                    </p>
                </div>

            </div>
        </footer>
    );
}
