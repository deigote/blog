// Preserve old comment anchors when following a static permalink redirect.
(() => {
  const target = document.querySelector('link[rel="canonical"]')?.href;
  if (target) location.replace(target + (target.includes('#') ? '' : location.hash));
})();
