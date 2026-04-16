const listUrl = 'https://pokeapi.co/api/v2/pokemon?limit=16';// URL para obtener la lista de Pokémon y la cantidad a mostrar
const errorMessage = document.getElementById('error-message');
const searchInput = document.getElementById('search-input');
const pokemonList = document.getElementById('pokemon-list');

let pokemonData = [];// Almacena los datos de los Pokémon obtenidos

function showError(message) {// Muestra un mensaje de error en la interfaz
  errorMessage.textContent = message;// Actualiza el contenido del elemento de error con el mensaje proporcionado
  errorMessage.classList.remove('d-none');// Elimina la clase 'd-none' para mostrar el mensaje de error
}

function hideError() {// Oculta el mensaje de error en la interfaz
  errorMessage.classList.add('d-none');
}

function filterPokemon() {// Filtra los Pokémon según el término de búsqueda
  const query = searchInput.value.trim().toLowerCase();// Obtiene el término de búsqueda ingresado por el usuario, eliminando espacios y convirtiéndolo a minúsculas
  const filtered = pokemonData.filter(p => p.name.toLowerCase().includes(query));// Filtra la lista de Pokémon para incluir solo aquellos cuyo nombre contiene el término de búsqueda
  renderList(filtered);// Renderiza la lista filtrada de Pokémon en la interfaz
}

async function fetchPokemonList() {// Obtiene la lista de Pokémon desde la API y sus detalles
  hideError();// Oculta cualquier mensaje de error previo
  pokemonList.innerHTML = '';// Limpia la lista de Pokémon en la interfaz antes de cargar nuevos datos

  try {// Intenta obtener la lista de Pokémon desde la API
    const response = await fetch(listUrl);
    if (!response.ok) {
      throw new Error('No se pudo obtener la lista de Pokémon');
    }

    const data = await response.json();
    const urls = data.results.map(pokemon => pokemon.url);
    const total = urls.length;

    const details = [];
    const batchSize = 12;

    for (let i = 0; i < total; i += batchSize) {
      const batchUrls = urls.slice(i, i + batchSize);
      const batchResponses = await Promise.all(batchUrls.map(url => fetch(url)));
      const batchData = await Promise.all(batchResponses.map(async res => {
        if (!res.ok) throw new Error('Error al cargar detalles de Pokémon');
        return res.json();
      }));

      details.push(...batchData);
    }

    pokemonData = details.map(pokemon => ({
      name: pokemon.name,
      id: pokemon.id,
      types: pokemon.types,
      stats: pokemon.stats,
      imageUrl: pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default || ''
    }));

    renderList(pokemonData);
  } catch (error) {
    showError(`Error: ${error.message}`);
  }
}

fetchPokemonList();// Llama a la función para obtener y mostrar la lista de Pokémon al cargar la página
searchInput.addEventListener('input', filterPokemon);
