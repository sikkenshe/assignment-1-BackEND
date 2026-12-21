
const crypto = require('crypto');
const {
    readAll,
    writeAll
} = require('./storage');

const {
    sendJson,
    sendError
} = require('./utils');

const {
    validateMovie
} = require('./validate');

// Получить список всех фильмов
async function getMovies(req, res, url) {
    const movies = await readAll();

    const genre = url.searchParams.get('genre');

    let result = movies;

    if (genre) {
        result = movies.filter(
            movie => movie.genre.toLowerCase() === genre.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: result.length,
        data: result
    });
}

// Получить один фильм по ID
async function getMovie(req, res, id) {
    const movies = await readAll();

    const movie = movies.find(item => item.id === id);

    if (!movie) {
        sendError(res, 404, 'Movie not found');
        return;
    }

    sendJson(res, 200, {
        data: movie
    });
}



function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const parsed = JSON.parse(body);

                if (
                    parsed === null ||
                    typeof parsed !== 'object' ||
                    Array.isArray(parsed)
                ) {
                    const error = new Error(
                        'Request body must be a JSON object'
                    );
                    error.statusCode = 400;
                    reject(error);
                    return;
                }

                resolve(parsed);
            } catch (error) {
                const jsonError = new Error('Invalid JSON');
                jsonError.statusCode = 400;
                reject(jsonError);
            }
        });

        req.on('error', reject);
    });
}



async function createMovie(req, res) {
    const body = await parseBody(req);

    const errors = validateMovie(body);

    if (errors.length > 0) {
        sendError(res, 400, 'Validation failed', errors);
        return;
    }

    const movies = await readAll();

    const now = new Date().toISOString();

    const newMovie = {
        id: crypto.randomUUID(),
        title: body.title.trim(),
        genre: body.genre.trim(),
        year: body.year,
        rating: body.rating,
        createdAt: now,
        updatedAt: now
    };

    movies.push(newMovie);

    await writeAll(movies);

    sendJson(res, 201, {
        data: newMovie
    }, {
        Location: `/api/movies/${newMovie.id}`
    });
}


async function updateMovie(req, res, id) {
    const movies = await readAll();

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        sendError(res, 404, 'Movie not found');
        return;
    }

    const body = await parseBody(req);

    const errors = validateMovie(body);

    if (errors.length > 0) {
        sendError(res, 400, 'Validation failed', errors);
        return;
    }

    const updatedMovie = {
        ...movies[index],
        title: body.title.trim(),
        genre: body.genre.trim(),
        year: body.year,
        rating: body.rating,
        updatedAt: new Date().toISOString()
    };

    movies[index] = updatedMovie;

    await writeAll(movies);

    sendJson(res, 200, {
        data: updatedMovie
    });
}


async function patchMovie(req, res, id) {
    const movies = await readAll();

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        sendError(res, 404, 'Movie not found');
        return;
    }

    const body = await parseBody(req);

    if (Object.keys(body).length === 0) {
        sendError(res, 400, 'Request body cannot be empty');
        return;
    }

    const errors = validateMovie(body, true);

    if (errors.length > 0) {
        sendError(res, 400, 'Validation failed', errors);
        return;
    }

    const allowedFields = ['title', 'genre', 'year', 'rating'];

    const updates = {};

    for (const field of allowedFields) {
        if (Object.prototype.hasOwnProperty.call(body, field)) {
            updates[field] =
                typeof body[field] === 'string'
                    ? body[field].trim()
                    : body[field];
        }
    }

    const updatedMovie = {
        ...movies[index],
        ...updates,
        updatedAt: new Date().toISOString()
    };

    movies[index] = updatedMovie;

    await writeAll(movies);

    sendJson(res, 200, {
        data: updatedMovie
    });
}


async function deleteMovie(req, res, id) {
    const movies = await readAll();

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {
        sendError(res, 404, 'Movie not found');
        return;
    }

    movies.splice(index, 1);

    await writeAll(movies);

    res.writeHead(204);
    res.end();
}



module.exports = {
    getMovies,
    getMovie,
    createMovie,
    updateMovie,
    patchMovie,
    deleteMovie
};
