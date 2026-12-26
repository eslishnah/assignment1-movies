const { readAll, writeAll } = require('./storage');
const { validateMovie } = require('./validate');
const { sendJson, parseBody } = require('./utils');
const { randomUUID } = require('crypto');

const fields = ['title', 'genre', 'year', 'rating'];

function cleanMovie(data) {
    const movie = {};

    for (const field of fields) {
        if (data[field] !== undefined) {
            movie[field] = typeof data[field] === 'string'
                ? data[field].trim()
                : data[field];
        }
    }

    return movie;
}

async function getMovies(req, res, url) {
    let movies = await readAll();
    const genre = url.searchParams.get('genre');

    if (genre !== null) {
        movies = movies.filter(movie =>
            movie.genre.toLowerCase() === genre.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: movies.length,
        data: movies
    });
}

async function getMovie(req, res, id) {
    const movies = await readAll();
    const movie = movies.find(item => item.id === id);

    if (!movie) {
        return sendJson(res, 404, {
            error: { status: 404, message: 'Movie not found' }
        });
    }

    sendJson(res, 200, { data: movie });
}

async function createMovie(req, res) {
    const body = await parseBody(req);
    const errors = validateMovie(body);

    if (errors.length) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    const movies = await readAll();
    const now = new Date().toISOString();

    const movie = {
        id: randomUUID(),
        ...cleanMovie(body),
        createdAt: now,
        updatedAt: now
    };

    movies.push(movie);
    await writeAll(movies);

    sendJson(res, 201, { data: movie }, {
        Location: `/api/movies/${movie.id}`
    });
}

async function updateMovie(req, res, id, partial) {
    const movies = await readAll();
    const index = movies.findIndex(item => item.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: { status: 404, message: 'Movie not found' }
        });
    }

    const body = await parseBody(req);
    const errors = validateMovie(body, partial);

    if (errors.length) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: 'Validation failed',
                details: errors
            }
        });
    }

    const now = new Date().toISOString();

    if (partial) {
        movies[index] = {
            ...movies[index],
            ...cleanMovie(body),
            updatedAt: now
        };
    } else {
        movies[index] = {
            id: movies[index].id,
            ...cleanMovie(body),
            createdAt: movies[index].createdAt,
            updatedAt: now
        };
    }

    await writeAll(movies);
    sendJson(res, 200, { data: movies[index] });
}

async function deleteMovie(req, res, id) {
    const movies = await readAll();
    const filtered = movies.filter(movie => movie.id !== id);

    if (filtered.length === movies.length) {
        return sendJson(res, 404, {
            error: { status: 404, message: 'Movie not found' }
        });
    }

    await writeAll(filtered);
    sendJson(res, 204);
}

module.exports = {
    getMovies,
    getMovie,
    createMovie,
    updateMovie,
    deleteMovie
};