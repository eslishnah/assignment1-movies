const handlers = require('./handlers');
const { sendJson } = require('./utils');

async function router(req, res) {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const path = url.pathname;
    const method = req.method;

    if (path === '/') {
        if (method !== 'GET') {
            res.setHeader('Allow', 'GET');
            return sendJson(res, 405, {
                error: { status: 405, message: 'Method not allowed' }
            });
        }

        return sendJson(res, 200, {
            name: 'Sandzhar Fazyl',
            group: 'SE-2536',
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
        });
    }

    if (path === '/api/movies') {
        if (method === 'GET') {
            return handlers.getMovies(req, res, url);
        }

        if (method === 'POST') {
            return handlers.createMovie(req, res);
        }

        res.setHeader('Allow', 'GET, POST');
        return sendJson(res, 405, {
            error: { status: 405, message: 'Method not allowed' }
        });
    }

    const match = path.match(/^\/api\/movies\/([^/]+)$/);

    if (match) {
        let id;
        try {
            id = decodeURIComponent(match[1]);
        } catch {
            return sendJson(res, 400, {
                error: { status: 400, message: 'Invalid movie id' }
            });
        }

        if (method === 'GET') {
            return handlers.getMovie(req, res, id);
        }

        if (method === 'PUT') {
            return handlers.updateMovie(req, res, id, false);
        }

        if (method === 'PATCH') {
            return handlers.updateMovie(req, res, id, true);
        }

        if (method === 'DELETE') {
            return handlers.deleteMovie(req, res, id);
        }

        res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
        return sendJson(res, 405, {
            error: { status: 405, message: 'Method not allowed' }
        });
    }

    sendJson(res, 404, {
        error: { status: 404, message: 'Route not found' }
    });
}

module.exports = router;