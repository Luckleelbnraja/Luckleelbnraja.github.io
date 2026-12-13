export function parseHashRoute(rawHash = window.location.hash) {
  const cleaned = rawHash.replace(/^#/, '');
  const [pathPart, queryOrSection] = cleaned.split('?');
  const normalized = (pathPart || '/').trim() || '/';

  if (normalized === '/' || normalized === '/about' || normalized === '/contact') {
    const section = normalized === '/' ? queryOrSection || null : normalized.slice(1);
    return { name: 'home', path: '/', section, slug: null };
  }

  if (normalized === '/projects') {
    return { name: 'projects', path: '/projects', section: null, slug: null };
  }

  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length).replace(/\/+$/, '');
    if (slug) {
      return { name: 'project-doc', path: `/projects/${slug}`, section: null, slug };
    }
    return { name: 'projects', path: '/projects', section: null, slug: null };
  }

  if (normalized === '/resume') {
    return { name: 'resume', path: '/resume', section: null, slug: null };
  }

  if (normalized === '/cv') {
    return { name: 'cv', path: '/cv', section: null, slug: null };
  }

  return { name: 'home', path: '/', section: null, slug: null };
}

export function navigateTo(hashPath) {
  const target = hashPath.startsWith('#') ? hashPath : `#${hashPath}`;
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = target;
}

export function scrollToHomeSection(sectionId) {
  const isHome = parseHashRoute().name === 'home';
  const performScroll = () => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isHome) {
    performScroll();
    return;
  }

  window.location.hash = '#/';
  window.setTimeout(performScroll, 80);
}
