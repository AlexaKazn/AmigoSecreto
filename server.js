const express = require("express");
const path = require("path");
const { Pool } = require("pg");

const app = express();
app.use(express.json({ limit: "16kb" }));
app.use(express.static(path.join(__dirname, "public")));

// Neon requiere SSL. La cadena de conexión va en la variable DATABASE_URL.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS wishes (
      id       TEXT PRIMARY KEY,
      nombre   TEXT NOT NULL,
      d1       TEXT,
      d2       TEXT,
      d3       TEXT,
      no_quiero TEXT,
      updated  TIMESTAMPTZ DEFAULT now()
    )
  `);
  console.log("Tabla lista.");
}

const clean = (v) => (typeof v === "string" ? v.trim().slice(0, 200) : "");

// Listar todas las listas
app.get("/api/wishes", async (_req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, nombre, d1, d2, d3, no_quiero FROM wishes ORDER BY nombre ASC"
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "No se pudo leer la lista." });
  }
});

// Crear o actualizar la lista propia (identificada por id del cliente)
app.post("/api/wishes", async (req, res) => {
  const id = clean(req.body.id);
  const nombre = clean(req.body.nombre);
  if (!id || !nombre) return res.status(400).json({ error: "Faltan datos." });
  try {
    await pool.query(
      `INSERT INTO wishes (id, nombre, d1, d2, d3, no_quiero, updated)
       VALUES ($1,$2,$3,$4,$5,$6, now())
       ON CONFLICT (id) DO UPDATE SET
         nombre=$2, d1=$3, d2=$4, d3=$5, no_quiero=$6, updated=now()`,
      [id, nombre, clean(req.body.d1), clean(req.body.d2), clean(req.body.d3), clean(req.body.no_quiero)]
    );
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "No se pudo guardar." });
  }
});

// Borrar la lista propia
app.delete("/api/wishes/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM wishes WHERE id=$1", [clean(req.params.id)]);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "No se pudo borrar." });
  }
});

const port = process.env.PORT || 3000;
init()
  .catch((e) => console.error("Error al iniciar la tabla:", e.message))
  .finally(() =>
    app.listen(port, () => console.log("Servidor en puerto " + port))
  );
