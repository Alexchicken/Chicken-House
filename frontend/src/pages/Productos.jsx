
import { useCallback, useEffect, useState } from "react";

// CONEXIÓN CON EL BACKEND EN RENDER
const API = "https://chicken-house-7xf5.onrender.com/api/productos";

const formularioInicial = {
    nombre: "",
    precio: "",
    categoria: "",
    descripcion: "",
    imagen: ""
};

export default function Productos() {
    const [formulario, setFormulario] = useState(formularioInicial);
    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [idSeleccionado, setIdSeleccionado] = useState(null);
    const [mensaje, setMensaje] = useState("");

    // CARGAR PRODUCTOS
    const cargarProductos = useCallback(async () => {
        try {
            const respuesta = await fetch(API);

            if (!respuesta.ok) {
                throw new Error("Error al consultar productos");
            }

            const datos = await respuesta.json();
            setProductos(datos);
        } catch (error) {
            setMensaje("No se pudo conectar con el servidor.");
        }
    }, []);

    useEffect(() => {
        cargarProductos();
    }, [cargarProductos]);

    // CAMBIAR CAMPOS
    const cambiarCampo = (e) => {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });
    };

    // LIMPIAR FORMULARIO
    const limpiar = () => {
        setFormulario({ ...formularioInicial });
        setBusqueda("");
        setIdSeleccionado(null);
        setMensaje("");
    };

    // GUARDAR PRODUCTO
    const guardar = async () => {
        if (!formulario.nombre.trim() || formulario.precio === "") {
            setMensaje("Escribe el nombre y el precio.");
            return;
        }

        if (
            !Number.isFinite(Number(formulario.precio)) ||
            Number(formulario.precio) < 0
        ) {
            setMensaje("Escribe un precio válido.");
            return;
        }

        try {
            const respuesta = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formulario)
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.error || "Error al guardar.");
            }

            limpiar();
            await cargarProductos();
            setMensaje("Producto guardado correctamente.");

        } catch (error) {
            setMensaje(error.message || "Error al guardar.");
        }
    };

    // BUSCAR PRODUCTO POR ID
    const buscar = () => {
        if (!busqueda.trim()) {
            setMensaje("Escribe el ID del producto.");
            return;
        }

        const producto = productos.find(
            (item) => String(item.id) === busqueda.trim()
        );

        if (!producto) {
            setMensaje("No se encontró ese producto.");
            return;
        }

        setFormulario({
            nombre: producto.nombre || "",
            precio: producto.precio ?? "",
            categoria: producto.categoria || "",
            descripcion: producto.descripcion || "",
            imagen: producto.imagen || ""
        });

        setIdSeleccionado(producto.id);
        setMensaje("Producto encontrado.");
    };

    // MODIFICAR PRODUCTO
    const modificar = async () => {
        if (!idSeleccionado) {
            setMensaje("Primero busca un producto por su ID.");
            return;
        }

        if (!formulario.nombre.trim() || formulario.precio === "") {
            setMensaje("El nombre y el precio son obligatorios.");
            return;
        }

        if (
            !Number.isFinite(Number(formulario.precio)) ||
            Number(formulario.precio) < 0
        ) {
            setMensaje("Escribe un precio válido.");
            return;
        }

        try {
            const respuesta = await fetch(
                `${API}/${idSeleccionado}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formulario)
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.error || "Error al modificar.");
            }

            limpiar();
            await cargarProductos();
            setMensaje("Producto modificado correctamente.");

        } catch (error) {
            setMensaje(error.message || "Error al modificar.");
        }
    };

    // ELIMINAR PRODUCTO
    const eliminar = async () => {
        if (!idSeleccionado) {
            setMensaje("Primero busca un producto por su ID.");
            return;
        }

        if (!window.confirm("¿Deseas eliminar este producto?")) {
            return;
        }

        try {
            const respuesta = await fetch(
                `${API}/${idSeleccionado}`,
                {
                    method: "DELETE"
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.error || "Error al eliminar.");
            }

            limpiar();
            await cargarProductos();
            setMensaje("Producto eliminado correctamente.");

        } catch (error) {
            setMensaje(error.message || "Error al eliminar.");
        }
    };

    return (
        <section className="min-h-screen bg-gray-100 px-4 py-10">
            <div className="mx-auto max-w-6xl rounded-2xl bg-white p-6 shadow-xl md:p-10">

                <h2 className="mb-2 text-center text-3xl font-black text-red-700">
                    CHICKEN HOUSE
                </h2>

                <h3 className="mb-8 text-center text-2xl font-bold text-gray-800">
                    Administración de productos
                </h3>

                {/* FORMULARIO */}
                <div className="grid gap-5 md:grid-cols-2">

                    <div>
                        <label className="font-semibold">
                            ID del producto
                        </label>

                        <input
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Escribe el ID para buscar"
                            className="mt-1 w-full rounded-lg border p-3"
                        />
                    </div>

                    <div>
                        <label className="font-semibold">
                            Nombre del producto
                        </label>

                        <input
                            name="nombre"
                            value={formulario.nombre}
                            onChange={cambiarCampo}
                            placeholder="Ej. Hamburguesa de pollo"
                            className="mt-1 w-full rounded-lg border p-3"
                        />
                    </div>

                    <div>
                        <label className="font-semibold">
                            Precio
                        </label>

                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            name="precio"
                            value={formulario.precio}
                            onChange={cambiarCampo}
                            placeholder="Ej. 89.00"
                            className="mt-1 w-full rounded-lg border p-3"
                        />
                    </div>

                    <div>
                        <label className="font-semibold">
                            Categoría
                        </label>

                        <input
                            name="categoria"
                            value={formulario.categoria}
                            onChange={cambiarCampo}
                            placeholder="Ej. Hamburguesas"
                            className="mt-1 w-full rounded-lg border p-3"
                        />
                    </div>

                </div>

                {/* BOTONES */}
                <div className="mt-7 flex flex-wrap justify-center gap-3">

                    <button
                        type="button"
                        onClick={guardar}
                        className="rounded-lg bg-green-600 px-5 py-3 font-bold text-white hover:bg-green-700"
                    >
                        Guardar
                    </button>

                    <button
                        type="button"
                        onClick={buscar}
                        className="rounded-lg bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-700"
                    >
                        Buscar
                    </button>

                    <button
                        type="button"
                        onClick={modificar}
                        className="rounded-lg bg-yellow-500 px-5 py-3 font-bold text-white hover:bg-yellow-600"
                    >
                        Modificar
                    </button>

                    <button
                        type="button"
                        onClick={eliminar}
                        className="rounded-lg bg-red-600 px-5 py-3 font-bold text-white hover:bg-red-700"
                    >
                        Eliminar
                    </button>

                    <button
                        type="button"
                        onClick={limpiar}
                        className="rounded-lg bg-gray-600 px-5 py-3 font-bold text-white hover:bg-gray-700"
                    >
                        Limpiar
                    </button>

                </div>

                {/* MENSAJES */}
                {mensaje && (
                    <p className="mt-5 text-center font-semibold text-blue-700">
                        {mensaje}
                    </p>
                )}

                {/* TABLA DE PRODUCTOS */}
                <h4 className="mb-4 mt-10 text-xl font-bold text-gray-800">
                    Productos registrados
                </h4>

                <div className="overflow-x-auto">

                    <table className="w-full border-collapse text-left">

                        <thead className="bg-red-700 text-white">
                            <tr>
                                <th className="p-3">ID</th>
                                <th className="p-3">Nombre</th>
                                <th className="p-3">Precio</th>
                                <th className="p-3">Categoría</th>
                            </tr>
                        </thead>

                        <tbody>
                            {productos.map((producto) => (
                                <tr
                                    key={producto.id}
                                    className="border-b hover:bg-red-50"
                                >
                                    <td className="p-3">
                                        {producto.id}
                                    </td>

                                    <td className="p-3">
                                        {producto.nombre}
                                    </td>

                                    <td className="p-3">
                                        ${Number(producto.precio).toFixed(2)}
                                    </td>

                                    <td className="p-3">
                                        {producto.categoria}
                                    </td>
                                </tr>
                            ))}

                            {productos.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="p-5 text-center text-gray-500"
                                    >
                                        No hay productos registrados.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>

            </div>
        </section>
    );
}
