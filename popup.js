
const popup = document.querySelector('#movie-popup');
const popupImage = document.querySelector('#popup-image');
const popupTitle = document.querySelector('#popup-title');
const popupDescription = document.querySelector('#popup-description');

const closePopup = document.querySelector('#close-popup');

const netflixLink = document.querySelector('#netflix-link');
const primeLink = document.querySelector('#prime-link');

document.addEventListener('click', function(e) {

    const movie = e.target.closest('.main-slider-box');

    if (!movie) return;

    e.preventDefault();

    const image = movie.querySelector('.main-slider-img img');

    const title = movie.querySelector(
        '.movie-title h3, .movie-name strong'
    );

    if (!image || !title) return;

    const movieName = title.textContent.trim();

    popupImage.src = image.src;
    popupImage.alt = movieName;

    popupTitle.textContent = movieName;

    popupDescription.textContent =
        movie.closest('.movie-box')?.dataset.description ||
        movie.dataset.description ||
        "Explore this movie and find out more about it.";

    const searchName = encodeURIComponent(movieName);

    netflixLink.href =
        `https://www.netflix.com/search?q=${searchName}`;

    primeLink.href =
        `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${searchName}`;

    popup.style.display = 'flex';

});

closePopup.addEventListener('click', function() {
    popup.style.display = 'none';
});

popup.addEventListener('click', function(e) {
    if (e.target === popup) {
        popup.style.display = 'none';
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        popup.style.display = 'none';
    }
});



const params = new URLSearchParams(window.location.search);
const selectedMovie = params.get('movie');

if (selectedMovie) {
    const movieBoxes = document.querySelectorAll('.main-slider-box');

    for (const movie of movieBoxes) {
        const title = movie.querySelector(
            '.movie-title h3, .movie-title strong, .movie-name strong'
        );

        if (
            title &&
            title.textContent.trim().toLowerCase() ===
            selectedMovie.trim().toLowerCase()
        ) {
            const image = movie.querySelector('.main-slider-img img');

            popupImage.src = image.src;
            popupImage.alt = selectedMovie;
            popupTitle.textContent = selectedMovie;

            popupDescription.textContent =
                movie.closest('.movie-box')?.dataset.description ||
                movie.dataset.description ||
                "Explore this movie and find out more about it.";

            const searchName = encodeURIComponent(selectedMovie);

            netflixLink.href =
                `https://www.netflix.com/search?q=${searchName}`;

            primeLink.href =
                `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${searchName}`;

            popup.style.display = 'flex';
            break;
        }
    }

    window.history.replaceState({}, document.title, window.location.pathname);
}

