import { query } from "../db.js";
import * as filmsServices from "../services/filmsServices.js";

// TODO: lister les films
export async function listFilms(req, res) {
    // À implémenter : retourner la liste des films
    try {
        res.json(await filmsServices.listFilms());
    } catch (err) { next(err); }
}

// TODO: récupérer un film par id
export async function getFilm(req, res, next) {
    try {
        const film = await filmsServices.getFilmById(req.params.id);
        res.json(film);
    } catch (err) { next(err); }
}

// TODO: créer un film
export async function createFilm(req, res, next) {
    try {
        const { title, director, year, genre } = req.body;
        const film = await filmsServices.createFilm({ title, director, year, genre });
        res.status(201).json(film);
    } catch (err) {
        next(err);
    }
}

// TODO: mettre à jour un film
export async function updateFilm(req, res, next) {
    try {
        const film = await filmsServices.updateFilm(req.params.id, req.body);
        res.json(film);
    } catch (err) {
        next(err);
    }
}

// TODO: supprimer un film
export async function deleteFilm(req, res, next) {
    try {
        await filmsServices.deleteFilm(req.params.id);
        res.json({ message: "Film supprimé" });
    } catch (err) {
        next(err);
    }
}