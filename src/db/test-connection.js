import "dotenv/config";
import pool from "./config.js";

async function testConnection() {
    try {
        const result = await pool.query("SELECT NOW()");
        console.log("✅ conexión exitosa a PostgreSQL");
        console.log("Hora del servidor:", result.rows[0].now);
        
    } catch (error) {
        console.log("❌ Error conectando:", error.message);
    }    
}
testConnection();