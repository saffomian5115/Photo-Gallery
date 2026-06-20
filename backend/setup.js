import mysql from "mysql2";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Connect without database first to create it
const connection = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "1256",
    multipleStatements: true,
});

const sql = readFileSync(join(__dirname, "database.sql"), "utf8");

connection.query(sql, (err) => {
    if (err) {
        console.error("❌ Setup failed:", err.sqlMessage || err.message);
        process.exit(1);
    }
    console.log("✅ Database 'photoGallery' and table 'gallery' created successfully!");
    connection.end();
});
