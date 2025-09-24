import { query } from "./db.js";

const test = async () => {
    try {
        const result = await query("SELECT NOW()");
        console.log("Connexion réussie ✅", result.rows[0]);
    } catch (error) {
        console.error("Erreur de connexion ❌", error);
    } finally {
        process.exit(0);
    }
};

test();
