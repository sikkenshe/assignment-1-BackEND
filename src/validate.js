
function validateMovie(data, partial = false) {
    const errors = [];
    const currentYear = new Date().getFullYear();

    const fields = ['title', 'genre', 'year', 'rating'];

    for (const field of fields) {
        const exists = Object.prototype.hasOwnProperty.call(data, field);

        // Для POST и PUT все поля обязательны.
        // Для PATCH проверяем только переданные поля.
        if (!exists) {
            if (!partial) {
                errors.push(`${field} is required`);
            }
            continue;
        }

        const value = data[field];

        if (field === 'title' || field === 'genre') {
            if (typeof value !== 'string' || value.trim() === '') {
                errors.push(`${field} must be a non-empty string`);
            }
        }

        if (field === 'year') {
            if (
                !Number.isInteger(value) ||
                value < 1888 ||
                value > currentYear
            ) {
                errors.push(`year must be an integer between 1888 and ${currentYear}`);
            }
        }

        if (field === 'rating') {
            if (
                typeof value !== 'number' ||
                !Number.isFinite(value) ||
                value < 0 ||
                value > 10
            ) {
                errors.push('rating must be a number between 0 and 10');
            }
        }
    }

    return errors;
}

module.exports = {
    validateMovie
};
