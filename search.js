
const movies = [
    {
        title: "The Day After Tomorrow",
        image: "images/Screenshot 2026-12-17 144326.png",
        keywords: "disaster climate change weather ice storm science fiction",
        page: "index.html"
    },
    {
        title: "Avatar: The Way of Water",
        image: "images/Screenshot 2026-12-17 144622.png",
        keywords: "avatar pandora aliens ocean action adventure sci fi",
        page: "index.html"
    },
    {
        title: "2012",
        image: "images/Screenshot 2026-12-17 145105.png",
        keywords: "disaster apocalypse end of world earthquake tsunami",
        page: "index.html"
    },
    {
        title: "Squid Game",
        image: "images/Screenshot 2026-12-17 145407.png",
        keywords: "korean survival thriller games competition drama",
        page: "index.html"
    },
    {
        title: "Breaking Bad",
        image: "images/Screenshot 2026-12-17 145541.png",
        keywords: "crime chemistry drugs teacher walter white thriller",
        page: "index.html"
    },
    {
        title: "Money Heist",
        image: "images/Screenshot 2026-12-17 145656.png",
        keywords: "la casa de papel professor robbery bank crime heist",
        page: "index.html"
    },
    {
        title: "The Lord of the Rings: The Rings of Power",
        image: "images/Screenshot 2026-12-19 154946.png",
        keywords: "lord of the rings fantasy middle earth elves magic",
        page: "index.html"
    },
    {
        title: "Jumanji: Welcome to the Jungle",
        image: "images/Screenshot 2026-12-19 155912.png",
        keywords: "jumanji jungle adventure comedy game rock",
        page: "index.html"
    },
    {
        title: "Inception",
        image: "images/Screenshot 2026-12-17 143959.png",
        keywords: "dream mind thriller science fiction leonardo dicaprio",
        page: "index.html"
    },
    {
        title: "The Godfather",
        image: "images/Screenshot 2026-12-20 155157.png",
        keywords: "mafia crime gangster family don corleone",
        page: "index.html"
    },
    {
        title: "Godzilla: King of the Monsters",
        image: "images/Screenshot 2026-12-17 143227.png",
        keywords: "godzilla monster king creatures kaiju action",
        page: "page2.html"
    },
    {
        title: "The Terminator",
        image: "images/Screenshot 2026-12-17 143616.png",
        keywords: "terminator robot machine arnold science fiction action",
        page: "page2.html"
    },
    {
        title: "Terminator 2: Judgment Day",
        image: "images/Screenshot 2026-12-17 143720.png",
        keywords: "terminator robot machine arnold judgement judgment day",
        page: "page2.html"
    },
    {
        title: "Annabelle",
        image: "images/Screenshot 2026-12-20 161947.png",
        keywords: "horror doll haunted supernatural scary conjuring",
        page: "page2.html"
    },
    {
        title: "The Hobbit",
        image: "images/Screenshot 2026-12-20 162455.png",
        keywords: "hobbit fantasy adventure middle earth dragon bilbo",
        page: "page2.html"
    },
    {
        title: "The Shawshank Redemption",
        image: "images/Screenshot 2026-12-20 163424.png",
        keywords: "shawshank prison drama friendship escape redemption",
        page: "page2.html"
    },
    {
        title: "Titanic",
        image: "images/Screenshot 2026-12-20 163527.png",
        keywords: "titanic ship romance disaster jack rose ocean",
        page: "page2.html"
    },
    {
        title: "Avengers: Infinity War",
        image: "images/Screenshot 2026-12-20 163707.png",
        keywords: "avengers marvel superhero thanos iron man thor action",
        page: "page2.html"
    },
      {
        title: "Interstellar",
        image: "images/Screenshot 2026-12-17 142605.png",
        keywords: "space science astrophysics blackhole interest",
        page: "page2.html"
    },
    {
        title: "Jurassic Park",
        image: "images/Screenshot 2026-12-17 142919.png",
        keywords: "park animal dinosaur action jurassic",
        page: "page2.html"
    }
];

const params = new URLSearchParams(window.location.search);
const searchValue = params.get("search") || "";

const input = document.querySelector("#search-input");
const resultsContainer = document.querySelector("#results-container");
const resultMessage = document.querySelector("#result-message");

input.value = searchValue;

function normalize(text) {
    return text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").trim();
}

const searchWords = normalize(searchValue).split(/\s+/).filter(Boolean);


const results = searchWords.length
    ? movies.filter(movie => {
        const searchableText = normalize(
            movie.title + " " + movie.keywords
        );

        return searchWords.every(word =>
            searchableText.includes(word)
        );
    })
    : [];


resultMessage.textContent = searchValue
    ? `Results for "${searchValue}" (${results.length} found)`
    : "Enter a movie name to search.";

if (results.length === 0 && searchValue.trim() !== "") {
    resultMessage.textContent = `No movies found for "${searchValue}".`;
}

results.forEach(movie => {
    const card = document.createElement("div");
    card.className = "search-result-card";

    card.innerHTML = `
        <a href="${movie.page}?movie=${encodeURIComponent(movie.title)}" class="search-result-link">
            <div class="search-result-img">
                <img src="${movie.image}" alt="${movie.title}">
                <div class="search-result-overlay">
                    <i class="fas fa-play"></i>
                </div>
            </div>
            <h3>${movie.title}</h3>
        </a>
    `;

    resultsContainer.appendChild(card);
});
