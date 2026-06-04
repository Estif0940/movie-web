document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // --- Helpers ---

    function getRequiredElement(selector, label) {
        var el = typeof selector === 'string' && selector.startsWith('#')
            ? document.getElementById(selector.slice(1))
            : document.querySelector(selector);
        if (!el) {
            console.error('[movie-web] Required element not found: ' + (label || selector));
        }
        return el;
    }

    function safeParse(key, fallback) {
        try {
            return localStorage.getItem(key);
        } catch (err) {
            console.warn('[movie-web] localStorage read failed for "' + key + '":', err);
            return fallback;
        }
    }

    function safeStore(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch (err) {
            console.warn('[movie-web] localStorage write failed for "' + key + '":', err);
        }
    }

    // --- Sample movie data ---
    const movies = [
        {
            id: 1,
            title: "አዛምድ",
            year: "2022",
            thumbnail: "images/azamd.jfif",
            videoSrc: "https://example.com/videos/tizita.mp4",
            category: "comedy"
        },
        {
            id: 2,
            title: "ፍቅር እስከ መቃብር",
            year: "2021",
            thumbnail: "images/fikr eske meqabir.jfif",
            videoSrc: "https://example.com/videos/fikir-eske-mekabir.mp4",
            category: "romance"
        },
        {
            id: 3,
            title: "ሰማያዊ ፈረስ",
            year: "2023",
            thumbnail: "images/semayawi feres.jfif",
            videoSrc: "https://example.com/videos/semayawi-feres.mp4",
            category: "action"
        },
        {
            id: 4,
            title: "የታገተ ፊቅር",
            year: "2020",
            thumbnail: "images/yetagete fikr.jfif",
            videoSrc: "https://example.com/videos/yefiker-wazema.mp4",
            category: "romance"
        },
        {
            id: 5,
            title: "ለፊቅሬ ስል",
            year: "2022",
            thumbnail: "images/lefkre sel.jfif",
            videoSrc: "https://example.com/videos/lib-weled.mp4",
            category: "drama"
        },
        {
            id: 6,
            title: "ጓደኛ ዞን",
            year: "2021",
            thumbnail: "images/guadegna zon.jfif",
            videoSrc: "https://example.com/videos/key-sert.mp4",
            category: "action"
        },
        {
            id: 7,
            title: "ዘመኔ",
            year: "2023",
            thumbnail: "images/zemene.jfif",
            videoSrc: "https://example.com/videos/zemen.mp4",
            category: "drama"
        },
        {
            id: 8,
            title: "የሱፍ አበባ",
            year: "2020",
            thumbnail: "images/yesuf abeba.jfif",
            videoSrc: "https://example.com/videos/abeba.mp4",
            category: "romance"
        }
    ];

    // New movies data
    const newMovies = [
        {
            id: 9,
            title: "ፍቅር በቃኝ",
            year: "2023",
            thumbnail: "images/fikr bekagn.jfif",
            videoSrc: "https://example.com/videos/selam-ethiopia.mp4",
            category: "drama"
        },
        {
            id: 10,
            title: "ህዳር",
            year: "2023",
            thumbnail: "images/hidar.jfif",
            videoSrc: "https://example.com/videos/guzo.mp4",
            category: "action"
        },
        {
            id: 11,
            title: "አንድ ታሪክ",
            year: "2023",
            thumbnail: "images/and tarik.jfif",
            videoSrc: "https://example.com/videos/mistir.mp4",
            category: "drama"
        },
        {
            id: 12,
            title: "አናስገባም",
            year: "2023",
            thumbnail: "images/anasgebam.jfif",
            videoSrc: "https://example.com/videos/tseday.mp4",
            category: "comedy"
        }
    ];

    // DOM Elements — guarded lookups
    const darkModeToggle = getRequiredElement('#dark-mode-toggle', 'dark-mode-toggle');
    const mobileMenuToggle = getRequiredElement('#mobile-menu-toggle', 'mobile-menu-toggle');
    const mobileMenu = getRequiredElement('.mobile-menu', 'mobile-menu');
    const movieGrid = getRequiredElement('#movie-grid', 'movie-grid');
    const newMoviesSlider = getRequiredElement('#new-movies-slider', 'new-movies-slider');
    const catalogGrid = getRequiredElement('#catalog-grid', 'catalog-grid');
    const searchInput = getRequiredElement('#search-input', 'search-input');
    const searchButton = getRequiredElement('#search-button', 'search-button');
    const videoModal = getRequiredElement('#video-modal', 'video-modal');
    const videoPlayer = getRequiredElement('#video-player', 'video-player');
    const modalTitle = getRequiredElement('#modal-title', 'modal-title');
    const closeModal = getRequiredElement('#close-modal', 'close-modal');
    const sliderPrev = getRequiredElement('#slider-prev', 'slider-prev');
    const sliderNext = getRequiredElement('#slider-next', 'slider-next');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const contactForm = getRequiredElement('.contact-form', 'contact-form');
    const newsletterForm = getRequiredElement('.newsletter-form', 'newsletter-form');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

    // Check for saved dark mode preference
    if (safeParse('darkMode', null) === 'enabled') {
        document.body.classList.add('dark-mode');
        if (darkModeToggle) darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    // Dark Mode Toggle
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');

            if (document.body.classList.contains('dark-mode')) {
                safeStore('darkMode', 'enabled');
                darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                safeStore('darkMode', 'disabled');
                darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }

    // Mobile Menu Toggle
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#mobile-menu-toggle') && !e.target.closest('.mobile-menu')) {
                mobileMenu.classList.remove('active');
            }
        });
    }

    // Active Navigation Link
    function setActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', setActiveLink);

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (!targetSection) {
                console.warn('[movie-web] Scroll target not found for href: ' + targetId);
                return;
            }

            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: 'smooth'
            });

            // Close mobile menu after clicking a link
            if (mobileMenu) mobileMenu.classList.remove('active');
        });
    });

    // Render Movies
    function renderMovies(movieList, container) {
        if (!container) {
            console.error('[movie-web] renderMovies called with a null container');
            return;
        }

        container.innerHTML = '';

        if (!movieList || movieList.length === 0) {
            container.innerHTML = '<p class="no-results">ምንም ፊልም አልተገኘም</p>';
            return;
        }

        movieList.forEach(movie => {
            const movieCard = document.createElement('div');
            movieCard.className = 'movie-card';
            movieCard.innerHTML = `
                <div class="movie-thumbnail">
                    <img src="${movie.thumbnail}" alt="${movie.title}"
                         onerror="this.onerror=null;this.src='';this.alt='ምስሉን መጫን አልተቻለም';this.closest('.movie-thumbnail').classList.add('img-error');">
                    <div class="play-button" data-id="${movie.id}">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <p class="movie-year">${movie.year}</p>
                </div>
            `;
            container.appendChild(movieCard);

            const playButton = movieCard.querySelector('.play-button');
            if (playButton) {
                playButton.addEventListener('click', () => {
                    openVideoModal(movie);
                });
            }
        });
    }

    // Render New Movies Slider
    function renderNewMovies() {
        if (!newMoviesSlider) {
            console.error('[movie-web] renderNewMovies: slider container not found');
            return;
        }

        newMoviesSlider.innerHTML = '';

        newMovies.forEach(movie => {
            const movieCard = document.createElement('div');
            movieCard.className = 'movie-card';
            movieCard.style.minWidth = '250px';
            movieCard.innerHTML = `
                <div class="movie-thumbnail">
                    <img src="${movie.thumbnail}" alt="${movie.title}"
                         onerror="this.onerror=null;this.src='';this.alt='ምስሉን መጫን አልተቻለም';this.closest('.movie-thumbnail').classList.add('img-error');">
                    <div class="play-button" data-id="${movie.id}">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <p class="movie-year">${movie.year}</p>
                </div>
            `;
            newMoviesSlider.appendChild(movieCard);

            const playButton = movieCard.querySelector('.play-button');
            if (playButton) {
                playButton.addEventListener('click', () => {
                    openVideoModal(movie);
                });
            }
        });
    }

    // Slider Navigation
    if (sliderPrev && newMoviesSlider) {
        sliderPrev.addEventListener('click', () => {
            newMoviesSlider.scrollBy({ left: -300, behavior: 'smooth' });
        });
    }

    if (sliderNext && newMoviesSlider) {
        sliderNext.addEventListener('click', () => {
            newMoviesSlider.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }

    // Filter Movies by Category
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter movies
            if (filter === 'all') {
                renderMovies(movies, catalogGrid);
            } else {
                const filteredMovies = movies.filter(movie => movie.category === filter);
                renderMovies(filteredMovies, catalogGrid);
            }
        });
    });

    // Search Functionality
    function searchMovies() {
        if (!searchInput) return;
        const searchTerm = searchInput.value.toLowerCase();
        const filteredMovies = movies.filter(movie =>
            movie.title.toLowerCase().includes(searchTerm)
        );
        renderMovies(filteredMovies, movieGrid);
    }

    if (searchInput) searchInput.addEventListener('input', searchMovies);
    if (searchButton) searchButton.addEventListener('click', searchMovies);

    // Video Modal Functions
    function openVideoModal(movie) {
        if (!videoModal || !videoPlayer || !modalTitle) {
            console.error('[movie-web] Cannot open video modal — required elements missing');
            return;
        }
        if (!movie || !movie.videoSrc) {
            console.error('[movie-web] Cannot play movie — missing video source', movie);
            return;
        }

        modalTitle.textContent = movie.title;
        videoPlayer.src = movie.videoSrc;
        videoModal.style.display = 'block';
        videoPlayer.load();

        videoPlayer.play().catch(err => {
            console.warn('[movie-web] Autoplay blocked or playback failed:', err.message);
        });

        document.body.style.overflow = 'hidden';
    }

    function closeVideoModal() {
        if (videoModal) videoModal.style.display = 'none';
        if (videoPlayer) {
            videoPlayer.pause();
            videoPlayer.removeAttribute('src');
            videoPlayer.load();
        }
        document.body.style.overflow = 'auto';
    }

    // Listen for video-level errors
    if (videoPlayer) {
        videoPlayer.addEventListener('error', () => {
            var err = videoPlayer.error;
            console.error('[movie-web] Video playback error:', err ? err.message : 'unknown error');
            closeVideoModal();
            alert('ቪዲዮውን መጫን አልተቻለም። እባክዎ ቆይተው ይሞክሩ።');
        });
    }

    if (closeModal) closeModal.addEventListener('click', closeVideoModal);

    // Close modal when clicking outside
    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal && videoModal.style.display === 'block') {
            closeVideoModal();
        }
    });

    // Contact Form Submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            var formData = new FormData(contactForm);
            var name    = (formData.get('name')    || '').toString().trim();
            var email   = (formData.get('email')   || '').toString().trim();
            var message = (formData.get('message') || '').toString().trim();

            if (!name || !email || !message) {
                alert('እባክዎ ሁሉንም ያስፈለጉ ቦታዎችን ይሙሉ።');
                return;
            }

            // Future: replace with fetch() to a real endpoint
            console.info('[movie-web] Contact form submitted', { name: name, email: email });
            alert('መልዕክትዎ በተሳካ ሁኔታ ተልኳል!');
            contactForm.reset();
        });
    }

    // Newsletter Form Submission
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            var emailInput = newsletterForm.querySelector('input[type="email"]');
            var email = emailInput ? emailInput.value.trim() : '';

            if (!email) {
                alert('እባክዎ ኢሜይልዎን ያስገቡ።');
                return;
            }

            // Future: replace with fetch() to a real endpoint
            console.info('[movie-web] Newsletter signup:', email);
            alert('ለዜና ደብዳቤ በተሳካ ሁኔታ ተመዝግበዋል!');
            newsletterForm.reset();
        });
    }

    // Initialize the page
    renderMovies(movies, movieGrid);
    renderNewMovies();
    renderMovies(movies, catalogGrid);
    setActiveLink();
});