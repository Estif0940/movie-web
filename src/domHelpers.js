const { createMovieCardHTML } = require('./movieUtils');

/**
 * Toggle dark mode on the document body and persist preference.
 * @param {Document} doc - The document object
 * @param {Storage} storage - localStorage or compatible storage
 * @param {HTMLElement} toggleButton - The dark mode toggle button element
 */
function toggleDarkMode(doc, storage, toggleButton) {
    doc.body.classList.toggle('dark-mode');

    if (doc.body.classList.contains('dark-mode')) {
        storage.setItem('darkMode', 'enabled');
        if (toggleButton) toggleButton.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        storage.setItem('darkMode', 'disabled');
        if (toggleButton) toggleButton.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

/**
 * Apply saved dark mode preference on page load.
 * @param {Document} doc - The document object
 * @param {Storage} storage - localStorage or compatible storage
 * @param {HTMLElement} toggleButton - The dark mode toggle button element
 */
function applySavedDarkMode(doc, storage, toggleButton) {
    if (storage.getItem('darkMode') === 'enabled') {
        doc.body.classList.add('dark-mode');
        if (toggleButton) toggleButton.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

/**
 * Toggle the mobile menu visibility.
 * @param {HTMLElement} mobileMenu - The mobile menu element
 */
function toggleMobileMenu(mobileMenu) {
    if (mobileMenu) {
        mobileMenu.classList.toggle('active');
    }
}

/**
 * Close the mobile menu.
 * @param {HTMLElement} mobileMenu - The mobile menu element
 */
function closeMobileMenu(mobileMenu) {
    if (mobileMenu) {
        mobileMenu.classList.remove('active');
    }
}

/**
 * Render a list of movies into a container element.
 * @param {Array} movieList - Array of movie objects
 * @param {HTMLElement} container - DOM element to render into
 * @returns {number} Number of movies rendered
 */
function renderMovies(movieList, container) {
    if (!container) return 0;
    container.innerHTML = '';

    if (!movieList || movieList.length === 0) {
        container.innerHTML = '<p class="no-results">\u121D\u1295\u121D \u134A\u120D\u121D \u12A0\u120D\u1270\u1308\u1298\u121D</p>';
        return 0;
    }

    movieList.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = createMovieCardHTML(movie);
        container.appendChild(movieCard);
    });

    return movieList.length;
}

/**
 * Open the video modal with a given movie.
 * @param {Object} movie - Movie object with title and videoSrc
 * @param {HTMLElement} modal - The modal element
 * @param {HTMLElement} player - The video player element
 * @param {HTMLElement} titleEl - The modal title element
 */
function openVideoModal(movie, modal, player, titleEl) {
    if (!movie || !modal || !player || !titleEl) return;
    titleEl.textContent = movie.title;
    player.src = movie.videoSrc;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

/**
 * Close the video modal.
 * @param {HTMLElement} modal - The modal element
 * @param {HTMLElement} player - The video player element
 */
function closeVideoModal(modal, player) {
    if (!modal || !player) return;
    modal.style.display = 'none';
    player.pause();
    player.src = '';
    document.body.style.overflow = 'auto';
}

module.exports = {
    toggleDarkMode,
    applySavedDarkMode,
    toggleMobileMenu,
    closeMobileMenu,
    renderMovies,
    openVideoModal,
    closeVideoModal,
};
