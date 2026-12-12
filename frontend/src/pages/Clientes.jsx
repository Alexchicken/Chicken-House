
import { useCallback, useEffect, useState } from "react";

// CONEXIÓN CON EL BACKEND EN RENDER
const API = "https://chicken-house-7xf5.onrender.com/api/clientes";

const formularioInicial = {
    nombre: "",
    telefono: "",
    correo: "",
    direccion: ""
};

export default function Clientes() {
    const [formulario, setFormulario] = useState(formularioInicial);
    const [clientes, setClientes] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [idSeleccionado, setIdSeleccionado] = useState(null);
    const [mensaje, setMensaje] = useState("");

    // CARGAR CLIENTES DESDE MYSQL
    const cargarClientes = useCallback(async () => {
        try {
            const respuesta = await fetch(API);

            if (!respuesta.ok) {
                throw new Error("Error al consultar clientes");
            }

            const datos = await respuesta.json();
            setClientes(datos);
        } catch (error) {
            setMensaje("No se pudo conectar con el servidor.");
        }
    }, []);

    useEffect(() => {
        cargarClientes();
    }, [cargarClientes]);

    // CAMBIAR LOS CAMPOS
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

    // GUARDAR CLIENTE
    const guardar = async () => {
        if (!formulario.nombre.trim()) {
            setMensaje("Escribe el nombre del cliente.");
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
            await cargarClientes();
            setMensaje("Cliente guardado correctamente.");
        } catch (error) {
            setMensaje(error.message || "Error al guardar.");
        }
    };

    // BUSCAR CLIENTE POR ID
    const buscar = () => {
        if (!busqueda.trim()) {
            setMensaje("Escribe el ID del cliente.");
            return;
        }

        const cliente = clientes.find(
            (item) => String(item.id) === busqueda.trim()
        );

        if (!cliente) {
            setMensaje("No se encontró ese cliente.");
            return;
        }

        setFormulario({
            nombre: cliente.nombre || "",
            telefono: cliente.telefono || "",
            correo: cliente.correo || "",
            direccion: cliente.direccion || ""
        });

        setIdSeleccionado(cliente.id);
        setMensaje("Cliente encontrado.");
    };

    // MODIFICAR CLIENTE
    const modificar = async () => {
        if (!idSeleccionado) {
            setMensaje("Primero busca un cliente por su ID.");
            return;
        }

        if (!formulario.nombre.trim()) {
            setMensaje("El nombre es obligatorio.");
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
            await cargarClientes();
            setMensaje("Cliente modificado correctamente.");
        } catch (error) {
            setMensaje(error.message || "Error al modificar.");
        }
    };

    // ELIMINAR CLIENTE
    const eliminar = async () => {
        if (!idSeleccionado) {
            setMensaje("Primero busca un cliente por su ID.");
            return;
        }

        if (!window.confirm("¿Deseas eliminar este cliente?")) {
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
            await cargarClientes();
            setMensaje("Cliente eliminado correctamente.");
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
                    Administración de clientes
                </h3>

                <div className="grid gap-5 md:grid-cols-2">

                    <div>
                        <label className="font-semibold">
                            ID del cliente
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
                            Nombre completo
                        </label>

                        <input
                            name="nombre"
                            value={formulario.nombre}
                            onChange={cambiarCampo}
                            placeholder="Nombre del cliente"
                            className="mt-1 w-full rounded-lg border p-3"
                        />
                    </div>

                    <div>
                        <label className="font-semibold">
                            Teléfono
                        </label>

                        <input
                            name="telefono"
                            value={formulario.telefono}
                            onChange={cambiarCampo}
                            placeholder="Número telefónico"
                            className="mt-1 w-full rounded-lg border p-3"
                        />
                    </div>

                    <div>
                        <label className="font-semibold">
                            Correo electrónico
                        </label>

                        <input
                            type="email"
                            name="correo"
                            value={formulario.correo}
                            onChange={cambiarCampo}
                            placeholder="correo@ejemplo.com"
                            className="mt-1 w-full rounded-lg border p-3"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="font-semibold">
                            Dirección
                        </label>

                        <input
                            name="direccion"
                            value={formulario.direccion}
                            onChange={cambiarCampo}
                            placeholder="Dirección del cliente"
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

                {/* TABLA DE CLIENTES */}
                <h4 className="mb-4 mt-10 text-xl font-bold text-gray-800">
                    Clientes registrados
                </h4>

                <div className="overflow-x-auto">

                    <table className="w-full border-collapse text-left">

                        <thead className="bg-red-700 text-white">
                            <tr>
                                <th className="p-3">ID</th>
                                <th className="p-3">Nombre</th>
                                <th className="p-3">Teléfono</th>
                                <th className="p-3">Correo</th>
                                <th className="p-3">Dirección</th>
                            </tr>
                        </thead>

                        <tbody>
                            {clientes.map((cliente) => (
                                <tr
                                    key={cliente.id}
                                    className="border-b hover:bg-red-50"
                                >
                                    <td className="p-3">{cliente.id}</td>
                                    <td className="p-3">{cliente.nombre}</td>
                                    <td className="p-3">{cliente.telefono}</td>
                                    <td className="p-3">{cliente.correo}</td>
                                    <td className="p-3">{cliente.direccion}</td>
                                </tr>
                            ))}

                            {clientes.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="p-5 text-center text-gray-500"
                                    >
                                        No hay clientes registrados.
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
