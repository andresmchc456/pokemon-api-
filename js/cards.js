const typeColors = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC'
};

function adjustColor(color, percent) {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, (num >> 16) + amt);
  const G = Math.min(255, (num >> 8 & 0x00FF) + amt);
  const B = Math.min(255, (num & 0x0000FF) + amt);
  return '#' + (0x1000000 + (R << 16) + (G << 8) + B).toString(16).slice(1);
}

function renderList(data) {
  pokemonList.innerHTML = '';

  if (!data.length) {
    pokemonList.innerHTML = '<div class="alert alert-secondary w-100">No se encontró ningún Pokémon.</div>';
    return;
  }

  data.forEach(pokemon => {
    const primaryType = pokemon.types[0]?.type?.name || 'normal';
    const bgColor = typeColors[primaryType] || '#A8A878';
    const stats = pokemon.stats || [];
    const hpStat = stats.find(s => s.stat.name === 'hp')?.base_stat || 0;
    const attackStat = stats.find(s => s.stat.name === 'attack')?.base_stat || 0;
    const defenseStat = stats.find(s => s.stat.name === 'defense')?.base_stat || 0;
    const speedStat = stats.find(s => s.stat.name === 'speed')?.base_stat || 0;

    const card = document.createElement('div');
    card.className = 'card pokemon-card';
    card.style = `width: 18rem; background: linear-gradient(135deg, ${bgColor} 0%, ${adjustColor(bgColor, 30)} 100%);`;
    card.innerHTML = `
      <img src="${pokemon.imageUrl}" class="card-img-top" alt="${pokemon.name}">
      <div class="card-body">
        <div class="pokemon-card-header">
          <span class="pokemon-id">#${pokemon.id.toString().padStart(3, '0')}</span>
          <span class="pokemon-hp">HP ${hpStat}</span>
        </div>
        <h5 class="card-title pokemon-name">${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h5>
        <span class="pokemon-type" style="background-color: ${bgColor};">${primaryType}</span>
        <div class="pokemon-stats">
          <div class="stat">
            <span class="stat-value">${attackStat}</span>
            <span class="stat-label">Ataque</span>
          </div>
          <div class="stat">
            <span class="stat-value">${defenseStat}</span>
            <span class="stat-label">Defensa</span>
          </div>
          <div class="stat">
            <span class="stat-value">${speedStat}</span>
            <span class="stat-label">Velocidad</span>
          </div>
        </div>
      </div>
    `;
    pokemonList.appendChild(card);
  });
}