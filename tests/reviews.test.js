import request from "supertest";
import app from "../src/app.js";
import { pool } from "../src/db.js";

describe("Reviews", () => {
    it("GET /reviews/films/:film_id/reviews -> may be empty", async () => {
        const res = await request(app).get("/reviews/films/19/reviews");
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    it("POST /reviews/films/:film_id/reviews -> crée une review et la retourne", async () => {
        const review = {
            author: "Janis Joplin",
            rating: 5,
            comment: "Super dessin animé !",
        };
        const res = await request(app).post("/reviews/films/19/reviews").send(review);
        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty("id");
        expect(res.body.author).toBe("Janis Joplin");
    }
    );

    it("POST /reviews/films/:film_id/reviews -> 400 si rating invalide", async () => {
        const res = await request(app)
            .post("/reviews/films/19/reviews")
            .send({ author: "Bob", rating: 10, comment: "nope" });
        expect(res.statusCode).toBe(400);
    });
});

afterAll(async () => {
    // Fermer le pool de connexions après tous les tests
    await pool.end();
});