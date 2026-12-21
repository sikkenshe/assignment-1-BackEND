
const { sendJson, sendError } = require('./utils');

const {
    getMovies,
    getMovie,
    createMovie,
    updateMovie,
    patchMovie,
    deleteMovie
} = require('./handlers');

async function router(req, res) {
    try {
        const url = new URL(req.url, `http://${req.headers.host}`);

        // Главная страница API
        if (url.pathname === '/' && req.method === 'GET') {
            const info = {
                student: 'Bekkazy Bekarys',
                group: 'SE-2531',
                variant: 2,
                resource: 'Movies',
                endpoints: [
                    'GET /api/movies',
                    'GET /api/movies/:id',
                    'POST /api/movies',
                    'PUT /api/movies/:id',
                    'PATCH /api/movies/:id',
                    'DELETE /api/movies/:id'
                ]
            };

            sendJson(res, 200, info);
            return;
        }

        const basePath = '/api/movies';

        // Проверяем, что путь относится к Movies API
        if (url.pathname === basePath) {
            if (req.method === 'GET') {
                await getMovies(req, res, url);
                return;
            }

            if (req.method === 'POST') {
                await createMovie(req, res);
                return;
            }

            res.setHeader('Allow', 'GET, POST');
            sendError(res, 405, 'Method not allowed');
            return;
        }

        // Проверяем путь с ID фильма
        if (url.pathname.startsWith(`${basePath}/`)) {
            const id = decodeURIComponent(
                url.pathname.slice(basePath.length + 1)
            );

            if (!id || id.includes('/')) {
                sendError(res, 404, 'Route not found');
                return;
            }

            if (req.method === 'GET') {
                await getMovie(req, res, id);
                return;
            }

            if (req.method === 'PUT') {
                await updateMovie(req, res, id);
                return;
            }

            if (req.method === 'PATCH') {
                await patchMovie(req, res, id);
                return;
            }

            if (req.method === 'DELETE') {
                await deleteMovie(req, res, id);
                return;
            }

            res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
            sendError(res, 405, 'Method not allowed');
            return;
        }

        sendError(res, 404, 'Route not found');

    
} catch (error) {
    console.error(error);

    if (!res.headersSent) {
        const statusCode = error.statusCode || 500;
        const message = statusCode === 400
            ? error.message
            : 'Internal server error';

        sendError(res, statusCode, message);
    } else {
        res.end();
    }
}

}

module.exports = router;
