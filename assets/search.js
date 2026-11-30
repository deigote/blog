// Local search over the exported published reviews. No remote services or libraries.
(() => {
  const form = document.getElementById('archive-search');
  const input = document.getElementById('query');
  const results = document.getElementById('results');
  const count = document.getElementById('result-count');
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let index;
  async function search(event) {
    event?.preventDefault();
    const query = input.value.trim();
    history.replaceState(null, '', '/buscar/' + (query ? '?q=' + encodeURIComponent(query) : ''));
    results.replaceChildren();
    if (!query) { count.textContent = 'Escribe el título de una entrada, una etiqueta o cualquier palabra.'; return; }
    count.textContent = 'Buscando…';
    try {
      if (!index) {
        const response = await fetch('/assets/search-index.json');
        if (!response.ok) throw new Error('Índice no disponible');
        index = (await response.json()).map(post => ({...post, normalized: normalize(post.title + ' ' + post.tags.join(' ') + ' ' + post.text)}));
      }
      const words = normalize(query).split(/\s+/);
      const matches = index.filter(post => words.every(word => post.normalized.includes(word)));
      count.textContent = matches.length + (matches.length === 1 ? ' entrada encontrada.' : ' entradas encontradas.');
      for (const post of matches) {
        const row = document.createElement('li');
        const link = document.createElement('a');
        link.href = post.path; link.textContent = post.title;
        const date = document.createElement('time');
        date.dateTime = post.date; date.textContent = post.date;
        const excerpt = document.createElement('p');
        excerpt.textContent = post.text.slice(0, 210) + '…';
        row.append(link, document.createElement('br'), date, excerpt);
        results.append(row);
      }
    } catch (error) {
      count.textContent = 'No se pudo cargar la búsqueda. Puedes usar los índices de entradas y etiquetas.';
    }
  }
  form.addEventListener('submit', search);
  input.value = new URLSearchParams(location.search).get('q') || '';
  search();
})();
