const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");
const statusText = document.getElementById("status");

const API_KEY = "d44236c7";

function renderMovies(movies) {
  results.innerHTML = "";

  movies.forEach((movie) => {
    const poster =
      movie.Poster !== "N/A"
        ? movie.Poster
        : "https://via.placeholder.com/300x450?text=No+Image";

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${poster}" alt="${movie.Title}" />
      <div class="card-content">
        <h3>${movie.Title}</h3>
        <p><strong>Year:</strong> ${movie.Year}</p>
        <p><strong>Type:</strong> ${movie.Type}</p>
      </div>
    `;

    results.appendChild(card);
  });
}

async function searchMovies(query) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    results.innerHTML = "";
    statusText.textContent = "Start typing to search movies...";
    return;
  }

  statusText.textContent = "Loading...";

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(trimmedQuery)}`
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();

    if (data.Response === "False") {
      results.innerHTML = "";
      statusText.textContent = data.Error;
      return;
    }

    statusText.textContent = `Found ${data.Search.length} results`;
    renderMovies(data.Search);
  } catch (error) {
    results.innerHTML = "";
    statusText.textContent = "Error while loading data.";
    console.error(error);
  }
}

function debounce(fn, delay = 500) {
  let timeoutId;

  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

const debouncedSearch = debounce(searchMovies, 500);

searchInput.addEventListener("input", (e) => {
  debouncedSearch(e.target.value);
});