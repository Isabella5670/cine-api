/**
 * @swagger
 * 
 * Ce fichier est destiné à contenir la configuration Swagger pour la documentation de l'API.
 * Vous pouvez y définir les schémas, les routes et autres détails nécessaires pour générer
 * une documentation complète de l'API.
 * 
 * Author: Isabella Kafikaila
 * Date: 2025-09-24
 * Version: 1.0.0
 * 
 * 
 */

import { serve } from "swagger-ui-express";

export const openApiSpec = {
    openapi: "3.0.0",
    info: {
        title: "Cine API",
        version: "1.0.0",
        description: "API pour gérer une collection de films et leurs critiques."
    },
    server: [
        {
            url: "http://localhost:3002",
            description: "Serveur local"
        }
    ],
    paths: {
        "/films": {
            get: {
                tags: ["Films"],
                summary: "Lister tous les films",
                responses: {
                    200: {
                        description: "Liste des films récupérée avec succès",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        type: "object",
                                        properties: {
                                            id: { type: "integer" },
                                            title: { type: "string" },
                                            director: { type: "string" },
                                            year: { type: "integer" },
                                            genre: { type: "string" }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Films"],
                summary: "Créer un nouveau film",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    title: { type: "string" },
                                    director: { type: "string" },
                                    year: { type: "integer" },
                                    genre: { type: "string" }
                                },
                                required: ["title"]
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Film créé avec succès",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        id: { type: "integer" },
                                        title: { type: "string" },
                                        director: { type: "string" },
                                        year: { type: "integer" },
                                        genre: { type: "string" }
                                    }
                                }
                            }
                        }
                    },
                    400: {
                        description: "Données invalides"
                    }
                }
            }
        },
        "/films/{id}": {
            get: {
                tags: ["Films"],
                summary: "Récupérer un film par ID",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: {
                        description: "Film récupéré avec succès",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        id: { type: "integer" },
                                        title: { type: "string" },
                                        director: { type: "string" },
                                        year: { type: "integer" },
                                        genre: { type: "string" }
                                    }
                                }
                            }
                        }
                    },
                    404: {
                        description: "Film non trouvé"
                    }
                }
            },
            put: {
                tags: ["Films"],
                summary: "Mettre à jour un film par ID",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" },
                        description: "ID du film à mettre à jour",
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    title: { type: "string" },
                                    director: { type: "string" },
                                    year: { type: "integer" },
                                    genre: { type: "string" }
                                }
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Film mis à jour avec succès",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        id: { type: "integer" },
                                        title: { type: "string" },
                                        director: { type: "string" },
                                        year: { type: "integer" },
                                        genre: { type: "string" }
                                    }
                                }
                            }
                        }
                    },
                    400: {
                        description: "Données invalides",
                        content: {
                            "application/json": {
                                schema: {
                                    properties: {
                                        error: { type: "string" }
                                    }
                                }
                            }
                        }
                    },
                    404: {
                        description: "Film non trouvé",
                        content: {
                            "application/json": {
                                schema: {
                                    properties: {
                                        error: { type: "string" }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            delete: {
                tags: ["Films"],
                summary: "Supprimer un film par ID",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: {
                        description: "Film supprimé avec succès"
                    },
                    404: {
                        description: "Film non trouvé"
                    }
                }
            }
        },
        //Lister et créer des critiques pour un film par ID de film
        "reviews/films/{filmId}/reviews": {
            get: {
                tags: ["Reviews"],
                summary: "Lister les critiques d'un film par ID de film",
                parameters: [
                    {
                        name: "film_id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: {
                        description: "Liste des critiques récupérée avec succès",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        type: "object",
                                        properties: {
                                            id: { type: "integer" },
                                            film_id: { type: "integer" },
                                            author: { type: "string" },
                                            rating: { type: "integer" },
                                            comment: { type: "string" },
                                            created_at: { type: "string", format: "date-time" }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ["Reviews"],
                summary: "Créer une critique pour un film par ID de film",
                parameters: [
                    {
                        name: "film_id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    id: { type: "integer" },
                                    film_id: { type: "integer" },
                                    author: { type: "string" },
                                    rating: { type: "integer" },
                                    comment: { type: "string" }
                                },
                            }
                        }
                    }
                },

                responses: {
                    201: {
                        description: "Critique créée avec succès"
                    },
                    400: {
                        description: "Données invalides"
                    }
                }
            }
        },
        //Supprimer une critique par ID
        "/reviews/{id}": {
            delete: {
                tags: ["Reviews"],
                summary: "Supprimer une critique par ID",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: {
                        description: "Critique supprimée avec succès"
                    },
                    404: {
                        description: "Critique non trouvée"
                    }
                }
            }
        }
    }
};