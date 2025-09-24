import { query } from "../db.js";

//LISTER LES REVIEWS D'UN FILM PAR SON ID
export async function listReviewsByFilmId(film_id, { limit = 50, offset = 0 } = {}) {

  //Vérifie si le film existe
  if (!film_id) {
    const err = new Error("Film non trouvé ou n'existe pas");
    err.statusCode = 404;
    throw err;
  }

  //Vérifie si aucune review, retourne un message
  if (listReviewsByFilmId.length === 0) {
    return { message: "Aucune critique pour ce film" };
  }

  //limit Le nombre maximum de critiques à retourner (par défaut 50)
  //offset Le nombre de critiques à sauter avant de commencer à en retourner (par défaut 0)
  const result = await query(
    `SELECT *
       FROM reviews
      WHERE film_id = $1
      ORDER BY id ASC
      LIMIT $2 OFFSET $3`,
    [film_id, limit, offset]
  );
  return result.rows;
}

//CREATE UNE NOUVELLE REVIEW
export async function createReview(film_id, reviewData = {}) {
  const { author = "", rating, comment = "" } = reviewData;

  //Vérifie si le film existe
  const film = await query("SELECT * FROM films WHERE id = $1", [film_id]);
  if (film.rows.length === 0) {
    const error = new Error("Film non trouvé ou n'existe pas");
    error.statusCode = 404;
    throw error;
  }

  //Vérifie le rating
  if (rating == null || rating < 0 || rating > 5) {
    const error = new Error("Le rating doit être un nombre entre 0 et 5");
    error.statusCode = 400;
    throw error;
  }

  //Crée la critique
  const result = await query(
    "INSERT INTO reviews (film_id, author, rating, comment, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING *",
    [film_id, author, rating, comment]
  );
  return result.rows[0];
}

//DELETE UNE REVIEW
export async function deleteReview(id) {
  const result = await query("DELETE FROM reviews WHERE id = $1 RETURNING *", [id]);

  if (!result.rows[0]) {
    const err = new Error("Critique non trouvée ou n'existe pas");
    err.statusCode = 404;
    throw err;
  }
  return result.rows[0];
}