import { Pool } from "pg";

const pool = new Pool ({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: String(process.env.DB_PASSWORD ?? ""),
    
    // minima cantidad de conecciones
    // min = 5,
    // maxima cantidad de conecciones
    // max = 20,

    // Define cuántos milisegundos puede permanecer inactiva una conexión libre dentro 
    // del pool antes de cerrarse automáticamente.
    // idleTimeoutMillis: 30000, 30 segundos
    // Define cuántos milisegundos esperará la aplicación para conseguir o abrir 
    // una conexión.
    // connectionTimeoutMillis: 5000, 5 segundos

});

export default pool;

