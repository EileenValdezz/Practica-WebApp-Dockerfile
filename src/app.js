import express from "express";
import mysql from "mysql2/promise";

const app = express();

const {
  MYSQL_HOST = "db",
  MYSQL_PORT = 3306,
  MYSQL_USER = "user",
  MYSQL_PASSWORD = "password",
  MYSQL_DATABASE = "appdb"
} = process.env;

async function getMessage() {
  try {
    const connection = await mysql.createConnection({
      host: MYSQL_HOST,
      port: MYSQL_PORT,
      user: MYSQL_USER,
      password: MYSQL_PASSWORD,
      database: MYSQL_DATABASE
    });
    const [rows] = await connection.query("SELECT message FROM greetings LIMIT 1;");
    await connection.end();
    return rows.length > 0 ? rows[0].message : "Hola mundo! ;) (sin registros).";
  } catch (err) {
    return `Error conectando a la BD: ${err.message}`;
  }
}

app.get("/", async (req, res) => {
  const message = await getMessage();
  res.json({ message });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
