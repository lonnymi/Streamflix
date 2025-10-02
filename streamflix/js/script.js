
const API_KEY = '22b3f0119bae632f618d3d76faad003b';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

function showLoading(isLoading) {
  const el = document.getElementById('loading');
  if (!el) return;
  el.style.display = isLoading ? 'block' : 'none';
}
function showError(msg) {
  const el = document.getElementById('error');
  if (!el) return alert(msg);
  el.textContent = msg;
}


async function getMovieWithFetch(movieId) {
  try {
    showLoading(true);
    const url = `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=fr-FR`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
    const movie = await response.json();
    displayMovieInfo(movie);
    return movie;
  } catch (error) {
    console.error('Erreur lors de la récupération du film:', error);
    showError(`Erreur: ${error.message}`);
  } finally {
    showLoading(false);
  }
}

function displayMovieInfo(movie) {
  const t = document.getElementById('movie-title');
  const o = document.getElementById('movie-overview');
  const p = document.getElementById('movie-poster');
  if (t) t.textContent = movie.title;
  if (o) o.textContent = movie.overview;
  if (p) {
    p.src = IMAGE_BASE_URL + movie.poster_path;
    p.alt = `Affiche de ${movie.title}`;
  }
}


getMovieWithFetch(27205);
