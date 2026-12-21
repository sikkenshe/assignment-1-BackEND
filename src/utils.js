
function sendJson(res, statusCode, data, headers = {}) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    res.end(JSON.stringify(data));
}

function sendError(res, statusCode, message, details = null) {
    const error = {
        status: statusCode,
        message: message
    };

    if (details) {
        error.details = details;
    }

    sendJson(res, statusCode, {
        error: error
    });
}

module.exports = {
    sendJson,
    sendError
};
