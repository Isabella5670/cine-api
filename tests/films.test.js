import request from "supertest";
import app from "../src/app.js";
import { pool } from "../src/db.js";

describe("Films", () => {
  it("GET /films -> array (may be empty)", async () => {
    const res = await request(app).get("/films");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

it("POST /films -> crée un film et le retourne", async () => {
  const film = {
    title: "Avengers: Endgame",
    director: "Jonas Rivera",
    year: 2016,
    genre: "Science Fiction",
  };
  const res = await request(app).post("/films").send(film);
  expect(res.statusCode).toBe(201);
  expect(res.body).toHaveProperty("id");
  expect(res.body.title).toBe("Avengers: Endgame");
});

it("POST /films avec données invalides -> 400", async () => {
  const res = await request(app).post("/films").send({ title: "" });
  expect(res.statusCode).toBe(400);
  expect(res.body).toHaveProperty("error");
});

afterAll(async () => {
  // Fermer le pool de connexions après tous les tests
  await pool.end();
});