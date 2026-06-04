/**
 * @jest-environment jsdom
 */
const {
    toggleDarkMode,
    applySavedDarkMode,
    toggleMobileMenu,
    closeMobileMenu,
    renderMovies,
    openVideoModal,
    closeVideoModal,
} = require('../src/domHelpers');
const { movies } = require('../src/movieData');

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function createMockStorage() {
    const store = {};
    return {
        getItem: jest.fn(key => store[key] ?? null),
        setItem: jest.fn((key, value) => { store[key] = value; }),
        removeItem: jest.fn(key => { delete store[key]; }),
        clear: jest.fn(() => { Object.keys(store).forEach(k => delete store[k]); }),
    };
}

beforeEach(() => {
    document.body.innerHTML = '';
    document.body.className = '';
    document.body.style.overflow = '';
});

// ---------------------------------------------------------------------------
// toggleDarkMode
// ---------------------------------------------------------------------------
describe('toggleDarkMode', () => {
    test('adds dark-mode class when not present', () => {
        const storage = createMockStorage();
        const btn = document.createElement('button');
        btn.innerHTML = '<i class="fas fa-moon"></i>';

        toggleDarkMode(document, storage, btn);

        expect(document.body.classList.contains('dark-mode')).toBe(true);
        expect(storage.setItem).toHaveBeenCalledWith('darkMode', 'enabled');
        expect(btn.innerHTML).toContain('fa-sun');
    });

    test('removes dark-mode class when already present', () => {
        document.body.classList.add('dark-mode');
        const storage = createMockStorage();
        const btn = document.createElement('button');

        toggleDarkMode(document, storage, btn);

        expect(document.body.classList.contains('dark-mode')).toBe(false);
        expect(storage.setItem).toHaveBeenCalledWith('darkMode', 'disabled');
        expect(btn.innerHTML).toContain('fa-moon');
    });

    test('works when toggleButton is null', () => {
        const storage = createMockStorage();
        expect(() => toggleDarkMode(document, storage, null)).not.toThrow();
        expect(document.body.classList.contains('dark-mode')).toBe(true);
    });
});

// ---------------------------------------------------------------------------
// applySavedDarkMode
// ---------------------------------------------------------------------------
describe('applySavedDarkMode', () => {
    test('applies dark mode when storage says enabled', () => {
        const storage = createMockStorage();
        storage.setItem('darkMode', 'enabled');
        const btn = document.createElement('button');

        applySavedDarkMode(document, storage, btn);

        expect(document.body.classList.contains('dark-mode')).toBe(true);
        expect(btn.innerHTML).toContain('fa-sun');
    });

    test('does not apply dark mode when storage says disabled', () => {
        const storage = createMockStorage();
        storage.setItem('darkMode', 'disabled');
        const btn = document.createElement('button');

        applySavedDarkMode(document, storage, btn);

        expect(document.body.classList.contains('dark-mode')).toBe(false);
    });

    test('does not apply dark mode when nothing in storage', () => {
        const storage = createMockStorage();
        const btn = document.createElement('button');

        applySavedDarkMode(document, storage, btn);

        expect(document.body.classList.contains('dark-mode')).toBe(false);
    });
});

// ---------------------------------------------------------------------------
// toggleMobileMenu / closeMobileMenu
// ---------------------------------------------------------------------------
describe('toggleMobileMenu', () => {
    test('adds active class when not present', () => {
        const menu = document.createElement('div');
        toggleMobileMenu(menu);
        expect(menu.classList.contains('active')).toBe(true);
    });

    test('removes active class when already present', () => {
        const menu = document.createElement('div');
        menu.classList.add('active');
        toggleMobileMenu(menu);
        expect(menu.classList.contains('active')).toBe(false);
    });

    test('handles null gracefully', () => {
        expect(() => toggleMobileMenu(null)).not.toThrow();
    });
});

describe('closeMobileMenu', () => {
    test('removes active class', () => {
        const menu = document.createElement('div');
        menu.classList.add('active');
        closeMobileMenu(menu);
        expect(menu.classList.contains('active')).toBe(false);
    });

    test('no-op if already closed', () => {
        const menu = document.createElement('div');
        closeMobileMenu(menu);
        expect(menu.classList.contains('active')).toBe(false);
    });

    test('handles null gracefully', () => {
        expect(() => closeMobileMenu(null)).not.toThrow();
    });
});

// ---------------------------------------------------------------------------
// renderMovies
// ---------------------------------------------------------------------------
describe('renderMovies', () => {
    test('renders correct number of movie cards', () => {
        const container = document.createElement('div');
        const count = renderMovies(movies, container);
        expect(count).toBe(movies.length);
        expect(container.querySelectorAll('.movie-card').length).toBe(movies.length);
    });

    test('each card contains the movie title', () => {
        const container = document.createElement('div');
        renderMovies(movies, container);
        const titles = container.querySelectorAll('.movie-title');
        expect(titles.length).toBe(movies.length);
        titles.forEach((el, i) => {
            expect(el.textContent).toBe(movies[i].title);
        });
    });

    test('shows no-results message for empty array', () => {
        const container = document.createElement('div');
        const count = renderMovies([], container);
        expect(count).toBe(0);
        expect(container.querySelector('.no-results')).not.toBeNull();
    });

    test('shows no-results message for null movie list', () => {
        const container = document.createElement('div');
        const count = renderMovies(null, container);
        expect(count).toBe(0);
    });

    test('returns 0 when container is null', () => {
        expect(renderMovies(movies, null)).toBe(0);
    });

    test('clears previous content before rendering', () => {
        const container = document.createElement('div');
        container.innerHTML = '<p>old content</p>';
        renderMovies(movies, container);
        expect(container.querySelector('p.old')).toBeNull();
        expect(container.querySelectorAll('.movie-card').length).toBe(movies.length);
    });

    test('renders a single movie', () => {
        const container = document.createElement('div');
        renderMovies([movies[0]], container);
        expect(container.querySelectorAll('.movie-card').length).toBe(1);
    });
});

// ---------------------------------------------------------------------------
// openVideoModal / closeVideoModal
// ---------------------------------------------------------------------------
describe('openVideoModal', () => {
    let modal, player, titleEl;

    beforeEach(() => {
        modal = document.createElement('div');
        modal.style.display = 'none';
        player = document.createElement('video');
        player.pause = jest.fn();
        titleEl = document.createElement('h3');
    });

    test('sets modal to visible and populates title + src', () => {
        const movie = { title: 'Test', videoSrc: 'http://example.com/v.mp4' };
        openVideoModal(movie, modal, player, titleEl);

        expect(modal.style.display).toBe('block');
        expect(titleEl.textContent).toBe('Test');
        expect(player.src).toBe('http://example.com/v.mp4');
        expect(document.body.style.overflow).toBe('hidden');
    });

    test('does nothing when movie is null', () => {
        openVideoModal(null, modal, player, titleEl);
        expect(modal.style.display).toBe('none');
    });

    test('does nothing when modal is null', () => {
        expect(() => openVideoModal({ title: 'T', videoSrc: 'x' }, null, player, titleEl)).not.toThrow();
    });
});

describe('closeVideoModal', () => {
    test('hides modal and clears player src', () => {
        const modal = document.createElement('div');
        modal.style.display = 'block';
        const player = document.createElement('video');
        player.pause = jest.fn();
        player.src = 'http://example.com/v.mp4';
        document.body.style.overflow = 'hidden';

        closeVideoModal(modal, player);

        expect(modal.style.display).toBe('none');
        expect(player.pause).toHaveBeenCalled();
        expect(player.getAttribute('src')).toBe('');
        expect(document.body.style.overflow).toBe('auto');
    });

    test('does nothing when modal is null', () => {
        expect(() => closeVideoModal(null, document.createElement('video'))).not.toThrow();
    });

    test('does nothing when player is null', () => {
        expect(() => closeVideoModal(document.createElement('div'), null)).not.toThrow();
    });
});
