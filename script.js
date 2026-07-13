const movieInput = document.getElementById("movieInput");
const searchBtn = document.getElementById("searchBtn");
const movieResult = document.getElementById("movieResult");

const API_KEY = "3cf1abe1";

searchBtn.addEventListener("click", searchMovie);
movieInput.addEventListener("keypress", function(event){
    if(event.key==="Enter"){
        searchMovie();
    }
}
);
async function searchMovie() {
    const movieName = movieInput.value.trim();

    if (movieName === "") {
        movieResult.innerHTML = "<h2>Please enter a movie name.</h2>";
        return;
    }

    movieResult.innerHTML = "<h2>🔍 Searching...</h2>";

    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&t=${movieName}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "False") {
            movieResult.innerHTML = "<h2>❌ Movie Not Found</h2>";
            return;
        }

        movieResult.innerHTML = `
            <img src="${data.Poster}" alt="${data.Title}">
            <h2>${data.Title}</h2>
            <p><strong>⭐ IMDb:</strong> ${data.imdbRating}</p>
            <p><strong>📅 Year:</strong> ${data.Year}</p>
            <p><strong>🎭 Genre:</strong> ${data.Genre}</p>
            <p><strong>⏱️ Runtime:</strong> ${data.Runtime}</p>
  <p><strong>🎬 Director:</strong> ${data.Director}</p>
   <p><strong>🎬 Actors:</strong> ${data.Actors}</p>
            <p>${data.Plot}</p>
        `;
       
    } catch (error) {
        movieResult.innerHTML = "<h2>⚠️ Something went wrong.</h2>";
    }
}
