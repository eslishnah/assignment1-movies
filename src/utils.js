function sendJson(res, status, data, headers = {}) {
    if (status === 204) {
        res.writeHead(204, headers);
        res.end();
        return;
    }

    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    res.end(JSON.stringify(data));
}

function parseBody(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];

        req.on('data', (chunk) => {
            chunks.push(chunk);
        });

        req.on('end', () => {
            const body = Buffer.concat(chunks).toString('utf8');

            if (!body.trim()) {
                const err = new Error('Request body is required');
                err.statusCode = 400;
                reject(err);
                return;
            }

            let data;
            try {
                data = JSON.parse(body);
            } catch {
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