const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "../../database/hotel.db");
const SCHEMA = path.join(__dirname, "../../database/schema.sql");

const db = new sqlite3.Database(DB_FILE);

db.serialize(() => {
    const schema = fs.readFileSync(SCHEMA, "utf8");
    db.exec(schema, (err) => {
        if (err && !err.message.includes("already exists")) {
            console.error(err);
        } else {
            console.log("Database ready.");
        }
    });
});

module.exports = db;
