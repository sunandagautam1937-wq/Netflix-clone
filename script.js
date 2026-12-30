let currentMovie = null;
const apiKey = "2618f857d687d35d433790887a9d0012";
async function openMovieModal(movie){
currentMovie = movie;
  document.getElementById("movie-modal").style.display = "block";

  document.getElementById("modal-poster").src =
    `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  document.getElementById("modal-title").innerText =
    movie.title || movie.name;

document.getElementById("modal-rating").innerHTML = `
⭐ Rating: ${movie.vote_average}<br>
🔥 Popularity: ${Math.round(movie.popularity)}<br>
🗳 Votes: ${movie.vote_count}<br>
🌍 Language: ${(movie.original_language || "N/A").toUpperCase()}
`;
  document.getElementById("modal-date").innerHTML =
    `📅 Release Date: ${movie.release_date || "N/A"}`;

  document.getElementById("modal-overview").innerText =
    movie.overview || "No description available.";
    try {

    const detailsResponse = await fetch(
        `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${apiKey}`
    );

    const details = await detailsResponse.json();

    const genres = details.genres
        .map(g => g.name)
        .join(", ");

document.getElementById("modal-details").innerHTML = `
Genres: ${genres}<br>
⏱ Runtime: ${details.runtime} min<br>
🏢 Studio: ${
    details.production_companies.length
    ? details.production_companies[0].name
    : "N/A"
}
`;
} catch(error) {

    console.log(error);

}

  document.getElementById("trailer-container").innerHTML = "";

  document.getElementById("trailer-btn").onclick = async () => {

    try {

      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${apiKey}`
      );

      const data = await response.json();

      const trailer = data.results.find(
        video =>
          video.site === "YouTube" &&
          (video.type === "Trailer" || video.type === "Teaser")
      );

      if (!trailer) {
        alert("Trailer not available for this movie.");
        return;
      }

      document.getElementById("trailer-container").innerHTML = `
        <iframe
          width="100%"
          height="400"
          src="https://www.youtube.com/embed/${trailer.key}"
          title="Movie Trailer"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen>
        </iframe>
      `;

    } catch (error) {

      console.log(error);
      alert("Error loading trailer.");

    }

  };
// Save movie in Continue Watching

let recent =
JSON.parse(localStorage.getItem("recentMovies")) || [];

recent = recent.filter(item => item.id !== movie.id);

recent.unshift(movie);

if(recent.length > 10){
    recent.pop();
}

localStorage.setItem(
    "recentMovies",
    JSON.stringify(recent)
);

loadRecentMovies();
}

function loadHeroMovie(){

fetch(

`https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}`

)

.then(response => response.json())

.then(data => {

const movie =
data.results[
Math.floor(
Math.random() *
data.results.length
)
];

document.getElementById("hero").style.backgroundImage =

`url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`;

document.getElementById("hero-title").innerText =
movie.title;

document.getElementById("hero-description").innerText =
movie.overview;

document.getElementById("play-btn")
.onclick = () => {

window.open(
`https://www.youtube.com/results?search_query=${movie.title}+official+trailer`
);

};

document.getElementById("info-btn")
.onclick = () => {

alert(
`${movie.title}

⭐ Rating: ${movie.vote_average}

📅 Release Date: ${movie.release_date}`
);

};

});

}
function loadMovies(url, containerId) {

  fetch(url)

  .then(response => response.json())

  .then(data => {

    const container =
      document.getElementById(containerId);

    container.innerHTML = "";

    data.results.forEach(movie => {

      if (!movie.poster_path) return;

      const card =
        document.createElement("div");

      card.className =
        "movie-card";

      const img =
        document.createElement("img");

      const title =
        document.createElement("p");

      img.src =
        `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

      title.innerText =
        movie.title || movie.name;

img.addEventListener("click", () => {

  openMovieModal(movie);

});

      const genres = {
28:"Action",
12:"Adventure",
16:"Animation",
35:"Comedy",
80:"Crime",
18:"Drama",
10751:"Family",
14:"Fantasy",
27:"Horror",
10402:"Music",
9648:"Mystery",
10749:"Romance",
878:"Sci-Fi",
53:"Thriller"
};

const movieGenres = movie.genre_ids
?.map(id => genres[id])
.filter(Boolean)
.join(" • ");

const overlay = document.createElement("div");

overlay.className = "movie-overlay";

overlay.innerHTML = `
<h3>${movie.title || movie.name}</h3>
<p>⭐ ${movie.vote_average}</p>
<p>${movieGenres || "Movie"}</p>
<button class="overlay-play">
▶ Play
</button>
`;
overlay.querySelector(".overlay-play").addEventListener("click", (e) => {
    e.stopPropagation();
    openMovieModal(movie);
});

card.appendChild(img);
card.appendChild(overlay);
card.appendChild(title);
container.appendChild(card);

    });
})


  .catch(error => {

    console.log(error);

  });

}

/* Trending */

loadMovies(

`https://api.themoviedb.org/3/trending/movie/day?api_key=${apiKey}`,

"trending"

);

/* Popular */

loadMovies(

`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`,

"popular"

);

/* Top Rated */

loadMovies(

`https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}`,

"toprated"

);

/* TV Shows */
loadMovies(
`https://api.themoviedb.org/3/tv/popular?api_key=${apiKey}`,
"tvshows"
);

/* Comedy */
loadMovies(
`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=35`,
"comedy"
);

/* Romance */
loadMovies(
`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=10749`,
"romance"
);

/* Horror */
loadMovies(
`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=27`,
"horror"
);

/* Sci-Fi */
loadMovies(
`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=878`,
"scifi"
);

/* Drama */
loadMovies(
`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=18`,
"drama"
);

/* Animation */
loadMovies(
`https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=16`,
"animation"
);
loadHeroMovie();
const searchInput = document.getElementById("search");

searchInput.addEventListener("input", async () => {

  const query = searchInput.value.trim();

  const searchSection =
    document.getElementById("search-results-section");

  const searchResults =
    document.getElementById("search-results");

  const homeContent =
    document.getElementById("home-content");

  if(query === ""){

    searchSection.style.display = "none";
    homeContent.style.display = "block";

    return;
  }

  const response = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(query)}`
  );

  const data = await response.json();

  searchResults.innerHTML = "";

  homeContent.style.display = "none";
  searchSection.style.display = "block";

  data.results.forEach(movie => {

    if(!movie.poster_path) return;

    const card = document.createElement("div");

    card.className = "movie-card";

    card.innerHTML = `
      <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}">
      <p>${movie.title}</p>
    `;

    card.addEventListener("click", () => {

  openMovieModal(movie);

});

    searchResults.appendChild(card);

  });

});
document
.getElementById("close-modal")
.addEventListener("click", () => {

  document.getElementById("movie-modal").style.display = "none";

  document.getElementById("trailer-container").innerHTML = "";

});
document
.getElementById("watchlist-btn")
.addEventListener("click", () => {

    let watchlist =
      JSON.parse(
        localStorage.getItem("watchlist")
      ) || [];

    const exists =
      watchlist.find(
        item => item.id === currentMovie.id
      );

    if(exists){
        alert("Already in My List ❤️");
        return;
    }

    watchlist.push(currentMovie);

    localStorage.setItem(
      "watchlist",
      JSON.stringify(watchlist)
    );

    alert("Added to My List ❤️");
    loadWatchlist();
});
function loadWatchlist(){

    const watchlist =
    JSON.parse(localStorage.getItem("watchlist")) || [];

    const container =
    document.getElementById("mylist");

    container.innerHTML = "";

    watchlist.forEach(movie => {

        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}">
            <p>${movie.title || movie.name}</p>
            <button class="remove-btn">❌ Remove</button>
        `;

        card.querySelector("img").onclick = () => {
            openMovieModal(movie);
        };

        card.querySelector(".remove-btn").onclick = (e) => {

            e.stopPropagation();

            let updated =
            watchlist.filter(item => item.id !== movie.id);

            localStorage.setItem(
                "watchlist",
                JSON.stringify(updated)
            );

            loadWatchlist();

        };

        container.appendChild(card);

    });

}
loadWatchlist(); 
window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});
function loadRecentMovies(){

    const recent =
    JSON.parse(localStorage.getItem("recentMovies")) || [];

    const container =
    document.getElementById("continue-watching");

    container.innerHTML = "";

    recent.forEach(movie => {

        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}">
            <p>${movie.title || movie.name}</p>
        `;

        card.onclick = () => openMovieModal(movie);

        container.appendChild(card);

    });

}
loadRecentMovies();
window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});