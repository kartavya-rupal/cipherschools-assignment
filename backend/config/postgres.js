import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: String(process.env.PG_PASSWORD),
    port: Number(process.env.PG_PORT),
});

pool.on("connect", () => {
    console.log("postgreSQL connected");
});

console.log("ENV CHECK:");
console.log("USER:", process.env.PG_USER);
console.log("DATABASE:", process.env.PG_DATABASE);
console.log("PASSWORD:", process.env.PG_PASSWORD);
console.log("PORT:", process.env.PG_PORT);

pool.on("error", (err) => {
    console.error("postgreSQL error:", err.message);
});

export default pool;