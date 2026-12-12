
import { useState } from "react";

import Header from "./components/Header";
import Inicio from "./pages/Inicio";
import SobreNosotros from "./pages/SobreNosotros.jsx";
import Menu from "./pages/Menu";
import Galeria from "./pages/Galeria";
import Testimonios from "./pages/Testimonios";
import Contacto from "./pages/Contacto";
import Clientes from "./pages/Clientes";
import Productos from "./pages/Productos";
import Footer from "./components/Footer";

function App() {
    const [vistaAdmin, setVistaAdmin] = useState(null);

    return (
        <div>
            <Header
                onAdminSelect={setVistaAdmin}
                onHome={() => setVistaAdmin(null)}
            />

            {vistaAdmin === "clientes" ? (
                <main className="pt-36">
                    <Clientes />
                </main>
            ) : vistaAdmin === "productos" ? (
                <main className="pt-36">
                    <Productos />
                </main>
            ) : (
                <>
                    <main className="pt-36">
                        <Inicio />
                        <SobreNosotros />
                        <Menu />
                        <Galeria />
                        <Testimonios />
                        <Contacto />
                    </main>
                    <Footer />
                </>
            )}
        </div>
    );
}

export default App;
