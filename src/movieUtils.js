/**
 * Filter movies by category.
 * @param {Array} movies - Array of movie objects
 * @param {string} category - Category to filter by, or 'all' for no filter
 * @returns {Array} Filtered array of movies
 */
function filterMoviesByCategory(movies, category) {
    if (!Array.isArray(movies)) return [];
    if (!category || category === 'all') return movies;
    return movies.filter(movie => movie.category === category);
}

/**
 * Search movies by title (case-insensitive).
 * @param {Array} movies - Array of movie objects
 * @param {string} searchTerm - Search string
 * @returns {Array} Filtered array of movies matching the search term
 */
function searchMoviesByTitle(movies, searchTerm) {
    if (!Array.isArray(movies)) return [];
    if (!searchTerm || searchTerm.trim() === '') return movies;
    const term = searchTerm.toLowerCase();
    return movies.filter(movie =>
        movie.title.toLowerCase().includes(term)
    );
}

/**
 * Generate the inner HTML for a movie card.
 * @param {Object} movie - Movie object with id, title, year, thumbnail
 * @returns {string} HTML string for the card content
 */
function createMovieCardHTML(movie) {
    if (!movie || !movie.id) return '';
    return `
        <div class="movie-thumbnail">
            <img src="${movie.thumbnail}" alt="${movie.title}">
            <div class="play-button" data-id="${movie.id}">
                <i class="fas fa-play"></i>
            </div>
        </div>
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-year">${movie.year}</p>
        </div>
    `;
}

/**
 * Validate contact form data.
 * @param {Object} data - Object with name, email, message fields
 * @returns {{ valid: boolean, errors: string[] }}
 */
function validateContactForm(data) {
    const errors = [];
    if (!data) {
        return { valid: false, errors: ['Form data is required'] };
    }
    if (!data.name || data.name.trim() === '') {
        errors.push('Name is required');
    }
    if (!data.email || data.email.trim() === '') {
        errors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push('Email is invalid');
    }
    if (!data.message || data.message.trim() === '') {
        errors.push('Message is required');
    }
    return { valid: errors.length === 0, errors };
}

/**
 * Get unique categories from a list of movies.
 * @param {Array} movies - Array of movie objects
 * @returns {string[]} Array of unique category strings
 */
function getUniqueCategories(movies) {
    if (!Array.isArray(movies)) return [];
    return [...new Set(movies.map(movie => movie.category))];
}

/**
 * Find a movie by its id in one or more movie arrays.
 * @param {number} id - Movie id
 * @param  {...Array} movieArrays - One or more arrays to search
 * @returns {Object|undefined} The movie object if found
 */
function findMovieById(id, ...movieArrays) {
    for (const arr of movieArrays) {
        if (!Array.isArray(arr)) continue;
        const found = arr.find(movie => movie.id === id);
        if (found) return found;
    }
    return undefined;
}

module.exports = {
    filterMoviesByCategory,
    searchMoviesByTitle,
    createMovieCardHTML,
    validateContactForm,
    getUniqueCategories,
    findMovieById,
};
