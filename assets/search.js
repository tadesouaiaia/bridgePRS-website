'use strict';
const field = document.getElementById('search-query');
const results = document.getElementById('search-results');
function renderMatches() {
  const terms = field.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  results.replaceChildren();
  if (!terms.length) return;
  const hits = window.bridgePages.filter(page => {
    const haystack = (page.title + ' ' + page.text).toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
  for (const hit of hits) {
    const h = document.createElement('h3');
    const a = document.createElement('a');
    a.href = hit.location;
    a.textContent = hit.title;
    h.append(a);
    const snippet = document.createElement('p');
    const start = Math.max(0,hit.text.toLowerCase().indexOf(terms[0])-60);
    snippet.textContent = (start ? '…' : '') + hit.text.slice(start,start+210) +
      (hit.text.length > start+210 ? '…' : '');
    results.append(h,snippet);
  }
  if (!hits.length) results.textContent = 'No matches. Try a different search term.';
}
field.value = new URLSearchParams(window.location.search).get('q') || '';
field.addEventListener('input',renderMatches);
renderMatches();
