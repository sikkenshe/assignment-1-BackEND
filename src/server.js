
const http = require('http');
const router = require('./router');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const startTime = Date.now();
    const timestamp = new Date().toISOString();

    res.on('finish', () => {
        const duration = Date.now() - startTime;

        console.log(
            `[${timestamp}] ${req.method} ${req.url} ` +
            `${res.statusCode} - ${duration}ms`
        );
    });

    router(req, res);
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
