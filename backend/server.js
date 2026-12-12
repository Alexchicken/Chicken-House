
const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// =====================================
// CERTIFICADO SSL
// =====================================

const caPath = path.join(__dirname, "ca.pem");

const ca = process.env.DB_SSL_CA_BASE64
    ? Buffer.from(process.env.DB_SSL_CA_BASE64, "base64").toString("utf8")
    : fs.readFileSync(caPath);

// =====================================
// CONEXION A MYSQL EN AIVEN
// =====================================

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    ssl: {
        ca: ca,
        rejectUnauthorized: true
    },

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// =====================================
// RUTA PRINCIPAL
// =====================================

app.get("/", async (req, res) => {
    try {
        await db.query("SELECT 1");
        res.send("CHICKEN HOUSE: MySQL conectado correctamente");
    } catch (error) {
        console.error("Error de conexion:", error.message);
        res.status(500).send("Error de conexion con MySQL");
    }
});

// =====================================
// CRUD DE PRODUCTOS
// =====================================

// MOSTRAR PRODUCTOS
app.get("/api/productos", async (req, res) => {
    try {
        const [resultados] = await db.query(
            "SELECT * FROM productos ORDER BY id DESC"
        );

        res.json(resultados);
    } catch (error) {
        console.error("Error al consultar productos:", error);
        res.status(500).json({ error: "Error al consultar productos" });
    }
});

// GUARDAR PRODUCTO
app.post("/api/productos", async (req, res) => {
    try {
        const {
            nombre,
            descripcion,
            categoria,
            precio,
            imagen
        } = req.body;

        const [resultado] = await db.query(
            `INSERT INTO productos
            (nombre, descripcion, categoria, precio, imagen)
            VALUES (?, ?, ?, ?, ?)`,
            [
                nombre,
                descripcion || "",
                categoria || "",
                precio,
                imagen || ""
            ]
        );

        res.json({
            mensaje: "Producto guardado correctamente",
            id: resultado.insertId
        });
    } catch (error) {
        console.error("Error al guardar producto:", error);
        res.status(500).json({ error: "Error al guardar producto" });
    }
});

// MODIFICAR PRODUCTO
app.put("/api/productos/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const {
            nombre,
            descripcion,
            categoria,
            precio,
            imagen
        } = req.body;

        const [resultado] = await db.query(
            `UPDATE productos
            SET nombre = ?,
                descripcion = ?,
                categoria = ?,
                precio = ?,
                imagen = ?
            WHERE id = ?`,
            [
                nombre,
                descripcion || "",
                categoria || "",
                precio,
                imagen || "",
                id
            ]
        );

        res.json({
            mensaje: "Producto modificado correctamente",
            afectados: resultado.affectedRows
        });
    } catch (error) {
        console.error("Error al modificar producto:", error);
        res.status(500).json({ error: "Error al modificar producto" });
    }
});

// ELIMINAR PRODUCTO
app.delete("/api/productos/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await db.query(
            "DELETE FROM productos WHERE id = ?",
            [id]
        );

        res.json({
            mensaje: "Producto eliminado correctamente",
            afectados: resultado.affectedRows
        });
    } catch (error) {
        console.error("Error al eliminar producto:", error);
        res.status(500).json({ error: "Error al eliminar producto" });
    }
});

// =====================================
// CRUD DE CLIENTES
// =====================================

// MOSTRAR CLIENTES
app.get("/api/clientes", async (req, res) => {
    try {
        const [resultados] = await db.query(
            "SELECT * FROM clientes ORDER BY id DESC"
        );

        res.json(resultados);
    } catch (error) {
        console.error("Error al consultar clientes:", error);
        res.status(500).json({ error: "Error al consultar clientes" });
    }
});

// GUARDAR CLIENTE
app.post("/api/clientes", async (req, res) => {
    try {
        const {
            nombre,
            telefono,
            correo,
            direccion
        } = req.body;

        const [resultado] = await db.query(
            `INSERT INTO clientes
            (nombre, telefono, correo, direccion)
            VALUES (?, ?, ?, ?)`,
            [
                nombre,
                telefono || "",
                correo || "",
                direccion || ""
            ]
        );

        res.json({
            mensaje: "Cliente guardado correctamente",
            id: resultado.insertId
        });
    } catch (error) {
        console.error("Error al guardar cliente:", error);
        res.status(500).json({ error: "Error al guardar cliente" });
    }
});

// MODIFICAR CLIENTE
app.put("/api/clientes/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const {
            nombre,
            telefono,
            correo,
            direccion
        } = req.body;

        const [resultado] = await db.query(
            `UPDATE clientes
            SET nombre = ?,
                telefono = ?,
                correo = ?,
                direccion = ?
            WHERE id = ?`,
            [
                nombre,
                telefono || "",
                correo || "",
                direccion || "",
                id
            ]
        );

        res.json({
            mensaje: "Cliente modificado correctamente",
            afectados: resultado.affectedRows
        });
    } catch (error) {
        console.error("Error al modificar cliente:", error);
        res.status(500).json({ error: "Error al modificar cliente" });
    }
});

// ELIMINAR CLIENTE
app.delete("/api/clientes/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await db.query(
            "DELETE FROM clientes WHERE id = ?",
            [id]
        );

        res.json({
            mensaje: "Cliente eliminado correctamente",
            afectados: resultado.affectedRows
        });
    } catch (error) {
        console.error("Error al eliminar cliente:", error);
        res.status(500).json({ error: "Error al eliminar cliente" });
    }
});

// =====================================
// INICIAR SERVIDOR
// =====================================

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Chicken House activo en el puerto ${PORT}`);
});
