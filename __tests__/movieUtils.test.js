const {
    filterMoviesByCategory,
    searchMoviesByTitle,
    createMovieCardHTML,
    validateContactForm,
    getUniqueCategories,
    findMovieById,
} = require('../src/movieUtils');
const { movies, newMovies } = require('../src/movieData');

// ---------------------------------------------------------------------------
// Movie data integrity
// ---------------------------------------------------------------------------
describe('movieData', () => {
    test('movies array has 8 entries', () => {
        expect(movies).toHaveLength(8);
    });

    test('newMovies array has 4 entries', () => {
        expect(newMovies).toHaveLength(4);
    });

    test('every movie has required fields', () => {
        [...movies, ...newMovies].forEach(movie => {
            expect(movie).toHaveProperty('id');
            expect(movie).toHaveProperty('title');
            expect(movie).toHaveProperty('year');
            expect(movie).toHaveProperty('thumbnail');
            expect(movie).toHaveProperty('videoSrc');
            expect(movie).toHaveProperty('category');
        });
    });

    test('all movie ids are unique across both arrays', () => {
        const allIds = [...movies, ...newMovies].map(m => m.id);
        expect(new Set(allIds).size).toBe(allIds.length);
    });

    test('categories are one of comedy, romance, action, drama', () => {
        const validCategories = ['comedy', 'romance', 'action', 'drama'];
        [...movies, ...newMovies].forEach(movie => {
            expect(validCategories).toContain(movie.category);
        });
    });
});

// ---------------------------------------------------------------------------
// filterMoviesByCategory
// ---------------------------------------------------------------------------
describe('filterMoviesByCategory', () => {
    test('returns all movies when category is "all"', () => {
        expect(filterMoviesByCategory(movies, 'all')).toEqual(movies);
    });

    test('returns all movies when category is null/undefined', () => {
        expect(filterMoviesByCategory(movies, null)).toEqual(movies);
        expect(filterMoviesByCategory(movies, undefined)).toEqual(movies);
    });

    test('filters comedy movies correctly', () => {
        const result = filterMoviesByCategory(movies, 'comedy');
        expect(result.length).toBeGreaterThan(0);
        result.forEach(m => expect(m.category).toBe('comedy'));
    });

    test('filters romance movies correctly', () => {
        const result = filterMoviesByCategory(movies, 'romance');
        expect(result.length).toBe(3);
        result.forEach(m => expect(m.category).toBe('romance'));
    });

    test('filters action movies correctly', () => {
        const result = filterMoviesByCategory(movies, 'action');
        expect(result.length).toBe(2);
        result.forEach(m => expect(m.category).toBe('action'));
    });

    test('filters drama movies correctly', () => {
        const result = filterMoviesByCategory(movies, 'drama');
        expect(result.length).toBe(2);
        result.forEach(m => expect(m.category).toBe('drama'));
    });

    test('returns empty array for non-existent category', () => {
        expect(filterMoviesByCategory(movies, 'horror')).toEqual([]);
    });

    test('returns empty array when movies is not an array', () => {
        expect(filterMoviesByCategory(null, 'comedy')).toEqual([]);
        expect(filterMoviesByCategory('not-array', 'comedy')).toEqual([]);
    });

    test('returns empty array for empty input array', () => {
        expect(filterMoviesByCategory([], 'comedy')).toEqual([]);
    });
});

// ---------------------------------------------------------------------------
// searchMoviesByTitle
// ---------------------------------------------------------------------------
describe('searchMoviesByTitle', () => {
    test('returns all movies when search term is empty', () => {
        expect(searchMoviesByTitle(movies, '')).toEqual(movies);
    });

    test('returns all movies when search term is whitespace only', () => {
        expect(searchMoviesByTitle(movies, '   ')).toEqual(movies);
    });

    test('returns all movies when search term is null/undefined', () => {
        expect(searchMoviesByTitle(movies, null)).toEqual(movies);
        expect(searchMoviesByTitle(movies, undefined)).toEqual(movies);
    });

    test('finds a movie by exact title', () => {
        const result = searchMoviesByTitle(movies, '\u12A0\u12DB\u121D\u12F5');
        expect(result).toHaveLength(1);
        expect(result[0].id).toBe(1);
    });

    test('search is case-insensitive for Latin characters', () => {
        const testMovies = [
            { id: 99, title: 'Test Movie', category: 'drama' }
        ];
        expect(searchMoviesByTitle(testMovies, 'test movie')).toHaveLength(1);
        expect(searchMoviesByTitle(testMovies, 'TEST MOVIE')).toHaveLength(1);
    });

    test('returns empty array when no matches', () => {
        expect(searchMoviesByTitle(movies, 'nonexistent1234')).toEqual([]);
    });

    test('returns empty array when movies is not an array', () => {
        expect(searchMoviesByTitle(null, 'test')).toEqual([]);
    });

    test('partial match works', () => {
        const result = searchMoviesByTitle(movies, '\u134D\u1245\u122D');
        expect(result.length).toBeGreaterThanOrEqual(1);
    });
});

// ---------------------------------------------------------------------------
// createMovieCardHTML
// ---------------------------------------------------------------------------
describe('createMovieCardHTML', () => {
    const movie = movies[0];

    test('returns HTML string containing the movie title', () => {
        const html = createMovieCardHTML(movie);
        expect(html).toContain(movie.title);
    });

    test('returns HTML string containing the movie year', () => {
        const html = createMovieCardHTML(movie);
        expect(html).toContain(movie.year);
    });

    test('returns HTML string containing the thumbnail src', () => {
        const html = createMovieCardHTML(movie);
        expect(html).toContain(movie.thumbnail);
    });

    test('includes play button with correct data-id', () => {
        const html = createMovieCardHTML(movie);
        expect(html).toContain(`data-id="${movie.id}"`);
    });

    test('returns empty string for null/undefined input', () => {
        expect(createMovieCardHTML(null)).toBe('');
        expect(createMovieCardHTML(undefined)).toBe('');
    });

    test('returns empty string for object without id', () => {
        expect(createMovieCardHTML({ title: 'test' })).toBe('');
    });
});

// ---------------------------------------------------------------------------
// validateContactForm
// ---------------------------------------------------------------------------
describe('validateContactForm', () => {
    test('valid form data returns valid=true with no errors', () => {
        const result = validateContactForm({
            name: 'John',
            email: 'john@example.com',
            message: 'Hello',
        });
        expect(result.valid).toBe(true);
        expect(result.errors).toHaveLength(0);
    });

    test('null data returns invalid', () => {
        const result = validateContactForm(null);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Form data is required');
    });

    test('missing name is invalid', () => {
        const result = validateContactForm({
            name: '',
            email: 'a@b.com',
            message: 'hi',
        });
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Name is required');
    });

    test('missing email is invalid', () => {
        const result = validateContactForm({
            name: 'John',
            email: '',
            message: 'hi',
        });
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Email is required');
    });

    test('invalid email format is rejected', () => {
        const result = validateContactForm({
            name: 'John',
            email: 'not-an-email',
            message: 'hi',
        });
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Email is invalid');
    });

    test('missing message is invalid', () => {
        const result = validateContactForm({
            name: 'John',
            email: 'a@b.com',
            message: '',
        });
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Message is required');
    });

    test('multiple missing fields returns multiple errors', () => {
        const result = validateContactForm({
            name: '',
            email: '',
            message: '',
        });
        expect(result.valid).toBe(false);
        expect(result.errors.length).toBe(3);
    });

    test('whitespace-only fields are treated as empty', () => {
        const result = validateContactForm({
            name: '   ',
            email: '   ',
            message: '   ',
        });
        expect(result.valid).toBe(false);
        expect(result.errors.length).toBe(3);
    });
});

// ---------------------------------------------------------------------------
// getUniqueCategories
// ---------------------------------------------------------------------------
describe('getUniqueCategories', () => {
    test('returns unique categories from movies', () => {
        const categories = getUniqueCategories(movies);
        expect(categories.sort()).toEqual(['action', 'comedy', 'drama', 'romance']);
    });

    test('returns empty array for non-array input', () => {
        expect(getUniqueCategories(null)).toEqual([]);
    });

    test('returns empty array for empty array', () => {
        expect(getUniqueCategories([])).toEqual([]);
    });

    test('handles single category', () => {
        const oneCategory = [{ category: 'drama' }, { category: 'drama' }];
        expect(getUniqueCategories(oneCategory)).toEqual(['drama']);
    });
});

// ---------------------------------------------------------------------------
// findMovieById
// ---------------------------------------------------------------------------
describe('findMovieById', () => {
    test('finds movie by id in the first array', () => {
        const movie = findMovieById(1, movies, newMovies);
        expect(movie).toBeDefined();
        expect(movie.id).toBe(1);
    });

    test('finds movie by id in the second array', () => {
        const movie = findMovieById(9, movies, newMovies);
        expect(movie).toBeDefined();
        expect(movie.id).toBe(9);
    });

    test('returns undefined for non-existent id', () => {
        expect(findMovieById(999, movies, newMovies)).toBeUndefined();
    });

    test('returns undefined when given no arrays', () => {
        expect(findMovieById(1)).toBeUndefined();
    });

    test('handles non-array arguments gracefully', () => {
        expect(findMovieById(1, null, undefined, 'string')).toBeUndefined();
    });
});
