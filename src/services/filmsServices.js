import { query } from "../db.js";

// TODO: écrire les requêtes SQL et la logique

//LISTER LES FILMS
export async function listFilms({ limit = 50, offset = 0 } = {}) {
  const result = await query("SELECT * FROM films ORDER  BY id ASC");
  return result.rows;
}

//AFFICHER UN FILM PAR ID
export async function getFilmById(id) {
  const result = await query("SELECT * FROM films WHERE id = $1", [id]);

  //Si le film n'existe pas, retourne une erreur 404
  if (!result.rows[0]) {
    const error = new Error("Film non trouvé");
    error.status = 404;
    throw error;
  }
  return result.rows[0];
}

//CREATE UN NOUVEAU FILM
export async function createFilm({ title, director, year, genre }) {

  //Si le titre est manquant ou vide, retourne une erreur 400
  if (!title || title.trim() === "") {
    const err = new Error("Le titre est requis");
    err.statusCode = 400;
    throw err;
  }

  //Si l'année est fournie, vérifie si c'est un nombre
  if (year && isNaN(parseInt(year))) {
    const err = new Error("L'année doit être un nombre");
    err.statusCode = 400;
    throw err;
  }

  // Vérifie si le film existe déjà avec le même titre et réalisateur
  const existingFilm = await query(
    "SELECT * FROM films WHERE title = $1 AND director = $2",
    [title, director]
  );
  if (existingFilm.rows.length > 0) {
    const err = new Error("Le film existe déjà");
    err.statusCode = 400;
    throw err;
  }

  const result = await query(
    "INSERT INTO films (title, director, year, genre) VALUES ($1, $2, $3, $4) RETURNING *",
    [title, director, year, genre]
  );
  return result.rows[0];
}

//UPDATE UN FILM
export async function updateFilm(id, { title, director, year, genre }) {

  //Vérifie si le film existe
  if (!result.rows[0]) {
    const err = new Error("Film non trouvé ou n'existe pas");
    err.statusCode = 404;
    throw err;
  }

  const result = await query(
    "UPDATE films SET title = $1, director = $2, year = $3, genre = $4 WHERE id = $5 RETURNING *",
    [title, director, year, genre, id]
  );
  return result.rows[0];
}

//DELETE UN FILM
export async function deleteFilm(id) {

  //Vérifie si le film existe
  if (!result.rows[0]) {
    const err = new Error("Film non trouvé ou n'existe pas");
    err.statusCode = 404;
    throw err;
  }

  const result = await query("DELETE FROM films WHERE id = $1 RETURNING *", [id]);
  return result.rows[0];
}