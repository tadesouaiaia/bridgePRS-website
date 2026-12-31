'use strict';
document.querySelectorAll('pre > code').forEach(block => {
  const copy = document.createElement('button');
  copy.className = 'copy';
  copy.textContent = 'Copy';
  copy.type = 'button';
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(block.textContent.trim());
      copy.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(block);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Selected';
    }
    setTimeout(() => {copy.textContent = 'Copy';}, 1800);
  });
  block.parentNode.append(copy);
});

// The original Read the Docs theme manages the sidebar's mobile slide-out.
const menu = document.getElementById('site-menu');
if (menu && typeof MutationObserver === 'function') {
  const sidebar = document.querySelector('.wy-nav-side');
  sidebar.id = 'docs-sidebar';
  menu.setAttribute('aria-controls', sidebar.id);
  const sync = () => menu.setAttribute('aria-expanded', String(sidebar.classList.contains('shift')));
  new MutationObserver(sync).observe(sidebar, {attributes:true, attributeFilter:['class']});
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebar.classList.contains('shift')) {
      menu.click();
      menu.focus();
    }
  });
}
