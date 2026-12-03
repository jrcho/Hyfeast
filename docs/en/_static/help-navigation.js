function initHelpNavigation(menu, items) {
  const root = new URL(document.documentElement.dataset.content_root, document.baseURI);
  const sidebar = menu.closest('.wy-side-scroll');
  const storageKey = 'hyfeast-help-navigation:' + root.href;
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem(storageKey)); } catch {}
  const expanded = new Set(saved?.expanded);
  const parents = new Map();
  const links = new Map();
  const branches = new Map();

  function drawToggle(icon) {
    const {width, height} = icon;
    if (!width || !height) return;
    const ctx = icon.getContext('2d');
    const x = Math.floor((width - 1) / 2);
    const y = Math.floor((height - 1) / 2);
    const radius = Math.min(x, y);
    const border = Math.max(1, Math.round(width / 12));
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = ctx.strokeStyle = getComputedStyle(icon).color;
    ctx.lineWidth = border;
    const frame = 2 * radius + 1 - border;
    ctx.beginPath();
    ctx.roundRect(x - radius + border / 2, y - radius + border / 2, frame, frame, border);
    ctx.stroke();

    // Both bars share one device pixel as their center and the same reach.
    const reach = Math.max(1, Math.min(Math.round(width / 4), radius - border - 1));
    const halfStroke = Math.floor(width / 24);
    const length = 2 * reach + 1;
    const thickness = 2 * halfStroke + 1;
    ctx.fillRect(x - reach, y - halfStroke, length, thickness);
    if (icon.parentElement.getAttribute('aria-expanded') === 'false') {
      ctx.fillRect(x - halfStroke, y - reach, thickness, length);
    }
  }

  const iconBox = 'devicePixelContentBoxSize' in ResizeObserverEntry.prototype
    ? 'device-pixel-content-box' : 'content-box';
  const iconSizes = new ResizeObserver(entries => {
    for (const {target, devicePixelContentBoxSize} of entries) {
      const pixels = devicePixelContentBoxSize?.[0];
      const rect = pixels ? null : target.getBoundingClientRect();
      target.width = pixels?.inlineSize ?? Math.round(rect.width * devicePixelRatio);
      target.height = pixels?.blockSize ?? Math.round(rect.height * devicePixelRatio);
      drawToggle(target);
    }
  });

  function indexItems(items, parent) {
    for (const [, path, children] of items) {
      parents.set(new URL(path, root).href, parent);
      if (children) indexItems(children, new URL(path, root).href);
    }
  }
  indexItems(items, null);

  function renderList(items, depth) {
    const list = document.createElement('ul');
    for (const [title, path, children] of items) {
      const row = document.createElement('li');
      row.style.setProperty('--depth', depth);
      const link = document.createElement('a');
      link.href = new URL(path, root).href;
      link.textContent = title;
      links.set(link.href, link);
      if (children) {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', (document.documentElement.lang === 'ko' ? '목차 펼치기/접기 ' : 'Expand/collapse ') + title);
        button.setAttribute('aria-expanded', 'false');
        const icon = document.createElement('canvas');
        icon.width = icon.height = 0;
        icon.setAttribute('aria-hidden', 'true');
        button.append(icon);
        iconSizes.observe(icon, {box: iconBox});
        let subtree;
        function setOpen(open) {
          if (open && !subtree) {
            subtree = renderList(children, depth + 1);
            row.append(subtree);
          }
          if (subtree) subtree.hidden = !open;
          button.setAttribute('aria-expanded', String(open));
          drawToggle(icon);
          if (open) expanded.add(link.href);
          else expanded.delete(link.href);
        }
        branches.set(link.href, setOpen);
        button.addEventListener('click', () => setOpen(!expanded.has(link.href)));
        row.append(button, link);
        if (expanded.has(link.href)) setOpen(true);
      } else {
        row.append(link);
      }
      list.append(row);
    }
    return list;
  }

  function selectLocation() {
    const page = new URL(location.href);
    page.search = '';
    const locationKey = parents.has(page.href) ? page.href : page.href.split('#')[0];
    const path = [];
    for (let key = locationKey; key; key = parents.get(key)) path.unshift(key);
    for (const key of path) branches.get(key)?.(true);
    menu.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const link = links.get(locationKey);
    link?.setAttribute('aria-current', page.hash && locationKey === page.href ? 'location' : 'page');
    return link;
  }

  menu.classList.replace('wy-menu-vertical', 'help-tree');
  menu.replaceChildren(renderList(items, 0));
  const current = selectLocation();
  if (saved?.destination === location.href) {
    sidebar.scrollTop = saved.top;
  } else if (current) {
    const row = current.getBoundingClientRect();
    const box = sidebar.getBoundingClientRect();
    if (row.bottom > box.bottom) sidebar.scrollTop += row.bottom - box.bottom;
  }

  let destination = location.href;
  menu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.href === location.href && branches.has(link.href)) {
      event.preventDefault();
      branches.get(link.href)(!expanded.has(link.href));
      return;
    }
    destination = link.href;
    for (const panel of document.querySelectorAll('[data-toggle="wy-nav-shift"].shift')) {
      panel.classList.remove('shift');
    }
  });
  window.addEventListener('hashchange', selectLocation);
  window.addEventListener('pagehide', () => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({expanded: [...expanded], top: sidebar.scrollTop, destination}));
    } catch {}
  });
}
