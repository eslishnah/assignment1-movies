function sendJson(res, status, data, headers = {}) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    if (status === 204) {
        res.end();
        return;
    }

    res.end(JSON.stringify(data));
}

function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', () => {
            if (!body.trim()) {
                const err = new Error('Request body is required');
                err.statusCode = 400;
                reject(err);
                return;
            }

            let data;
            try {
                data = JSON.parse(body);
            } catch (error) {
                const err = new Error('Invalid JSON');
                err.statusCode = 400;
                reject(err);
                return;
            }

            if (!data || typeof data !== 'object' || Array.isArray(data)) {
                const err = new Error('Body must be a JSON object');
                err.statusCode = 400;
                reject(err);
                return;
            }

            resolve(data);
        });

        req.on('error', reject);
    });
}

module.exports = { sendJson, parseBody };