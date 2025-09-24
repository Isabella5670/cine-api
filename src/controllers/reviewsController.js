import * as reviewsServices from "../services/reviewsServices.js";
import * as filmsServices from "../services/filmsServices.js";

// TODO: lister les critiques d'un film
export async function listReviews(req, res, next) {
    try {
        const { limit, offset } = req.query;

        //Récupère les critiques et les retourne
        const reviews = await reviewsServices.listReviewsByFilmId(req.params.film_id, {
            limit: Number(limit) || 50,
            offset: Number(offset) || 0,
        });

        res.json(reviews);
    } catch (err) {
        next(err);
    }
}


// TODO: créer une critique liée à un film
export async function createReview(req, res, next) {
    try {
        const review = await reviewsServices.createReview(req.params.film_id, req.body);
        res.status(201).json(review);
    } catch (err) {
        next(err);
    }
}


// TODO: supprimer une critique
export async function deleteReview(req, res, next) {
    try {
        await reviewsServices.deleteReview(req.params.id);
        res.json({ message: "Critique supprimée" });
    } catch (err) {
        next(err);
    }
}
