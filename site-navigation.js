(() => {
  'use strict';

  const upstream = 'agi-master.cloud';
  const retiredPages = new Set(['support.html', 'tutorial-requests.html', 'about.html']);
  const retiredSections = new Set(['#evidence', '#stories', '#faq', '#question-template', '#mystery']);
  const here = new URL('./', location.href);
  const localPages = new Set([
    'index.html', 'tutorials.html', 'api-credits.html', 'residential-ip.html',
    'passport.html', 'claude-subscribe.html', 'claude-network.html', 'google-account.html',
    'google-pro-jp.html', 'gemini-student-unlock.html', 'sheerid-student-guide.html',
    'gemini-black-friday.html', 'google-ultra.html', 'grok-trial.html',
  ]);

  function reviewLink(link) {
    if (!link.hasAttribute('href')) return true;
    const url = new URL(link.href, location.href);
    if (url.hostname !== upstream && url.origin !== location.origin) return true;
    const file = url.pathname.split('/').at(-1) || 'index.html';
    if (retiredPages.has(file) || retiredSections.has(url.hash) ||
        (url.hostname === upstream && !localPages.has(file) && !url.pathname.startsWith('/assets/'))) {
      link.setAttribute('data-site-retired', '');
      link.removeAttribute('href');
      return false;
    }
    if (url.hostname === upstream) {
      const path = url.pathname.startsWith('/assets/') ? url.pathname.slice(1) : file;
      link.href = new URL(path + url.search + url.hash, here).href;
    }
    return true;
  }

  document.querySelectorAll('a[href]').forEach(reviewLink);
  new MutationObserver((changes) => {
    for (const change of changes) {
      if (change.type === 'attributes') {
        if (change.target.matches('a[href]')) reviewLink(change.target);
        continue;
      }
      for (const node of change.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        if (node.matches('a[href]')) reviewLink(node);
        node.querySelectorAll('a[href]').forEach(reviewLink);
      }
    }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });

  function guardNavigation(event) {
    const target = event.target.closest?.('[data-site-retired], a[href]');
    if (!target) return;
    if (!target.hasAttribute('data-site-retired') && reviewLink(target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }
  document.addEventListener('click', guardNavigation, true);
  document.addEventListener('auxclick', guardNavigation, true);

})();
