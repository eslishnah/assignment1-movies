const http = require('http');
const router = require('./router');
const { sendJson } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;

        console.log(
            `[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`
        );
    });

    try {
        await router(req, res);
    } catch (error) {
        console.error(error.message);

        if (!res.headersSent) {
            if (error.statusCode === 400) {
                sendJson(res, 400, {
                    error: {
                        status: 400,
                        message: error.message
                    }
                });
            } else {
                sendJson(res, 500, {
                    error: {
                        status: 500,
                        message: 'Internal server error'
                    }
                });
            }
        } else {
            res.end();
        }
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});