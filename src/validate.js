function validateMovie(data, partial = false) {
    const errors = [];

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return ['Body must be a JSON object'];
    }

    const fields = ['title', 'genre', 'year', 'rating'];
    const currentYear = new Date().getFullYear();

    if (!partial) {
        for (const field of fields) {
            if (data[field] === undefined) {
                errors.push(`${field} is required`);
            }
        }
    }

    if (data.title !== undefined) {
        if (typeof data.title !== 'string' || data.title.trim() === '') {
            errors.push('title must be a non-empty string');
        }
    }

    if (data.genre !== undefined) {
        if (typeof data.genre !== 'string' || data.genre.trim() === '') {
            errors.push('genre must be a non-empty string');
        }
    }

    if (data.year !== undefined) {
        if (!Number.isInteger(data.year) || data.year < 1888 || data.year > currentYear) {
            errors.push(`year must be an integer between 1888 and ${currentYear}`);
        }
    }

    if (data.rating !== undefined) {
        if (typeof data.rating !== 'number' || Number.isNaN(data.rating) || data.rating < 0 || data.rating > 10) {
            errors.push('rating must be a number between 0 and 10');
        }
    }

    return errors;
}

module.exports = { validateMovie };