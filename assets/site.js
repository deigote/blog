// Preserve WordPress query links on static hosting.
(() => {
  const q = new URLSearchParams(location.search);
  if (q.has('s')) { location.replace('/buscar/?q=' + encodeURIComponent(q.get('s'))); return; }
  if (q.has('feed')) { location.replace(q.get('feed')?.startsWith('comments') ? '/comments/feed.xml' : '/feed.xml'); return; }
  const id = q.get('p') || q.get('page_id') || q.get('attachment_id');
  const category = q.get('cat');
  if (id || category) fetch('/assets/routes.json').then(r => r.json()).then(routes => {
    const target = id ? routes.posts[id] : routes.categories[category];
    if (target) location.replace(target + location.hash);
  }).catch(() => {});
})();
