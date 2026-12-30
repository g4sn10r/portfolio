(() => {
  const categories = window.PORTFOLIO_CATEGORIES || [];
  const projects = window.PORTFOLIO_PROJECTS || [];
  const activeProjects = projects.filter(project => !project.pendingAsset);
  const desktop = document.querySelector('.desktop-area');
  const dock = document.querySelector('#dock-open-windows');
  const windows = new Map();
  const categoryRows = new Map();
  const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeWindowId = 'menu-window';
  let zIndex = 5;
  let clearDarkroom;
  const debugMode = new URLSearchParams(window.location.search).get('debug') === '1';
  let debugPanel;
  let debugLogList;
  let debugActiveLabel;

  function debugLog(message) {
    if (!debugMode || !debugLogList) return;
    const item = document.createElement('div');
    item.textContent = `${new Date().toLocaleTimeString()} ${message}`;
    debugLogList.append(item);
    while (debugLogList.children.length > 10) debugLogList.firstElementChild.remove();
  }

  if (debugMode) {
    debugPanel = document.createElement('aside');
    debugPanel.setAttribute('aria-label', 'Debug events');
    debugPanel.style.cssText = 'position:fixed;z-index:99999;left:8px;bottom:8px;width:min(330px,calc(100vw - 16px));max-height:34vh;overflow:auto;padding:9px 11px;border:1px solid #67686c;border-radius:8px;background:rgba(12,13,15,.94);color:#f5f5f7;font:11px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;box-shadow:0 4px 20px #0008;pointer-events:none;';
    const heading = document.createElement('strong');
    heading.textContent = 'Debug';
    debugActiveLabel = document.createElement('div');
    debugActiveLabel.textContent = 'Active window: menu-window';
    debugLogList = document.createElement('div');
    debugPanel.append(heading, debugActiveLabel, debugLogList);
    document.body.append(debugPanel);
    window.addEventListener('error', event => debugLog(`JS error: ${event.message}`));
    window.addEventListener('unhandledrejection', event => debugLog(`Promise error: ${event.reason?.message || event.reason}`));
    document.addEventListener('pointerdown', event => {
      const target = event.target.closest?.('.category-link, .folder-item');
      if (target) debugLog(`pointerdown: ${target.getAttribute('aria-label') || target.textContent.trim()}`);
    }, true);
    document.addEventListener('click', event => {
      const target = event.target.closest?.('.category-link, .folder-item');
      if (target) debugLog(`click: ${target.getAttribute('aria-label') || target.textContent.trim()}`);
    }, true);
  }

  function primaryImage(project) {
    return project.images?.[0]?.thumb || null;
  }

  function updateClock() {
    document.querySelector('#live-clock').textContent = new Intl.DateTimeFormat(undefined, {hour: '2-digit', minute: '2-digit'}).format(new Date());
  }
  updateClock();
  window.setInterval(updateClock, 1000);

  function setDarkroom(category) {
    window.clearTimeout(clearDarkroom);
    categoryRows.forEach(row => row.classList.toggle('is-previewed', row.dataset.category === category.id));
    const project = activeProjects.find(item => item.category === category.id);
    const image = document.querySelector('#darkroom-image');
    const imagePath = project && primaryImage(project);
    if (!imagePath) {
      document.body.classList.remove('darkroom-active');
      image.removeAttribute('src');
      return;
    }
    if (image.getAttribute('src') === imagePath) {
      document.body.classList.add('darkroom-active');
      return;
    }
    document.body.classList.remove('darkroom-active');
    const path = imagePath;
    image.onload = () => {
      if (image.getAttribute('src') === path) requestAnimationFrame(() => document.body.classList.add('darkroom-active'));
    };
    image.src = path;
    if (image.complete && image.naturalWidth) requestAnimationFrame(() => document.body.classList.add('darkroom-active'));
  }

  function clearDarkroomSoon() {
    window.clearTimeout(clearDarkroom);
    clearDarkroom = window.setTimeout(() => {
      categoryRows.forEach(row => row.classList.remove('is-previewed'));
      document.body.classList.remove('darkroom-active');
    }, 140);
  }

  function buildFolderButton(category) {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'category-link';
    row.dataset.category = category.id;

    const folder = document.createElement('span');
    folder.className = 'folder-icon';
    folder.setAttribute('aria-hidden', 'true');
    folder.append(document.createElement('span'));

    const name = document.createElement('span');
    name.className = 'category-name';
    name.append(document.createTextNode(category.label));
    const count = activeProjects.filter(project => project.category === category.id).length;
    const countLabel = document.createElement('span');
    countLabel.className = 'category-count';
    countLabel.textContent = `(${String(count).padStart(2, '0')})`;
    name.append(countLabel);
    row.setAttribute('aria-label', `Open ${category.label} folder (${count} projects)`);

    const fan = document.createElement('span');
    fan.className = 'folder-fan';
    fan.setAttribute('aria-hidden', 'true');
    activeProjects.filter(project => project.category === category.id).slice(0, 3).forEach((project, index) => {
      const thumb = document.createElement('span');
      thumb.className = `fan-thumb fan-thumb-${index + 1}${primaryImage(project) ? '' : ' is-placeholder'}`;
      if (project.surface === 'light') thumb.classList.add('has-light-surface');
      const thumbPath = primaryImage(project);
      if (thumbPath) {
        const image = document.createElement('img');
        image.src = thumbPath;
        image.alt = '';
        image.loading = 'lazy';
        image.decoding = 'async';
        thumb.append(image);
      } else {
        const placeholder = document.createElement('span');
        placeholder.className = 'project-placeholder';
        placeholder.setAttribute('aria-hidden', 'true');
        thumb.append(placeholder);
      }
      fan.append(thumb);
    });

    row.append(folder, name, fan);
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      row.addEventListener('pointerenter', () => setDarkroom(category));
      row.addEventListener('pointerdown', () => setDarkroom(category));
      row.addEventListener('focus', () => setDarkroom(category));
      row.addEventListener('pointerleave', clearDarkroomSoon);
      row.addEventListener('blur', clearDarkroomSoon);
    }
    row.addEventListener('click', () => openFolder(category));
    categoryRows.set(category.id, row);
    return row;
  }

  categories.forEach(category => document.querySelector('#category-links').append(buildFolderButton(category)));

  function makeControls(section, label) {
    const controls = document.createElement('div');
    controls.className = 'window-controls';
    [['close-window', 'Close'], ['minimize-window', 'Minimize'], ['maximize-window', 'Expand']].forEach(([className, action]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `window-control ${className}`;
      button.setAttribute('aria-label', `${action} ${label} window`);
      if (className === 'maximize-window') button.setAttribute('aria-pressed', 'false');
      controls.append(button);
    });
    return controls;
  }

  function makeWindow(id, title, type, content, options = {}) {
    const section = document.createElement('section');
    section.className = `app-window ${type}-window`;
    section.id = id;
    section.dataset.window = id;
    section.setAttribute('aria-label', title);
    const bar = document.createElement('header');
    bar.className = 'window-bar';
    bar.append(makeControls(section, title));
    const heading = document.createElement('span');
    heading.className = 'window-title';
    heading.textContent = title;
    bar.append(heading);
    const spacer = document.createElement('span');
    spacer.className = 'window-bar-spacer';
    spacer.setAttribute('aria-hidden', 'true');
    bar.append(spacer);
    section.append(bar, content);
    desktop.append(section);
    const state = {id, title, type, element: section, minimized: false, open: true, project: options.project || null, category: options.category || null};
    windows.set(id, state);
    wireWindow(state);
    placeWindow(state);
    return state;
  }

  function placeWindow(state) {
    if (!window.matchMedia('(min-width: 760px)').matches) return;
    if (state.type === 'menu') return;
    const rect = desktop.getBoundingClientRect();
    const existing = Math.max(0, windows.size - 2);
    const width = state.type === 'project' ? 850 : 700;
    const offset = (existing % 4) * 34;
    state.element.style.width = `min(${width}px, calc(100vw - 48px))`;
    state.element.style.left = `${Math.max(24, Math.min(rect.width - width - 24, (rect.width - width) / 2 + offset))}px`;
    state.element.style.top = `${Math.min(170, 84 + offset)}px`;
    state.element.style.transform = 'none';
  }

  function addMobileBack(container, destination, label, fallback) {
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'mobile-back';
    back.textContent = `←  ${label}`;
    back.addEventListener('click', () => {
      if (windows.has(destination)) focusWindow(destination);
      else if (fallback) fallback();
    });
    container.append(back);
  }

  function openFolder(category) {
    const id = `folder-${category.id}`;
    if (windows.has(id)) {
      focusWindow(id);
      return;
    }
    const body = document.createElement('div');
    body.className = 'window-body folder-body';
    addMobileBack(body, 'menu-window', 'Folders', () => focusWindow('menu-window'));
    const grid = document.createElement('div');
    grid.className = 'folder-grid';
    activeProjects.filter(project => project.category === category.id).forEach(project => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'folder-item';
      card.setAttribute('aria-label', `Open ${project.title}`);
      const frame = document.createElement('span');
      frame.className = 'folder-item-image';
      if (primaryImage(project)) {
        if (project.surface === 'light') frame.classList.add('has-light-surface');
        const image = document.createElement('img');
        image.src = primaryImage(project);
        image.alt = project.title;
        image.loading = 'lazy';
        image.decoding = 'async';
        frame.append(image);
      } else {
        const placeholder = document.createElement('span');
        placeholder.className = 'project-placeholder';
        placeholder.setAttribute('aria-hidden', 'true');
        frame.append(placeholder);
      }
      const title = document.createElement('span');
      title.className = 'folder-item-title';
      title.textContent = project.title;
      card.append(frame, title);
      card.addEventListener('click', () => openProject(project, category));
      grid.append(card);
    });
    body.append(grid);
    const state = makeWindow(id, category.label, 'folder', body, {category});
    focusWindow(state.id);
  }

  function loadVideoPlayer(project, container) {
    if (container.querySelector('iframe')) return;
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(project.videoId)}?autoplay=0&rel=0&playsinline=1`;
    player.title = project.title;
    player.loading = 'eager';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share';
    player.allowFullscreen = true;
    container.replaceChildren(player);
  }

  function showVideoPoster(project, container) {
    container.replaceChildren();
    const poster = document.createElement('button');
    poster.type = 'button';
    poster.className = 'video-poster';
    poster.setAttribute('aria-label', `Load video player for ${project.title}`);
    const image = document.createElement('img');
    image.src = primaryImage(project);
    image.alt = `${project.title} thumbnail`;
    image.decoding = 'async';
    const play = document.createElement('span');
    play.className = 'video-play-icon';
    play.setAttribute('aria-hidden', 'true');
    play.textContent = '▶';
    poster.append(image, play);
    poster.addEventListener('click', () => loadVideoPlayer(project, container), {once: true});
    container.append(poster);
  }

  function releaseVideoPlayer(state) {
    if (!state.project?.videoId) return;
    state.element.querySelectorAll('.video-player-frame').forEach(container => showVideoPoster(state.project, container));
  }

  function openProject(project, category) {
    const id = `work-${project.id}`;
    if (windows.has(id)) {
      focusWindow(id);
      return;
    }
    const body = document.createElement('div');
    body.className = 'window-body work-body';
    addMobileBack(body, `folder-${category.id}`, category.label, () => openFolder(category));
    const gallery = document.createElement('div');
    gallery.className = 'work-gallery';
    gallery.setAttribute('aria-label', `${project.title} images`);
    if (project.videoId) {
      const frame = document.createElement('figure');
      frame.className = 'work-preview video-preview';
      const playerFrame = document.createElement('div');
      playerFrame.className = 'video-player-frame';
      loadVideoPlayer(project, playerFrame);
      frame.append(playerFrame);
      gallery.append(frame);
    } else (project.images || []).forEach((item, index) => {
      const frame = document.createElement('figure');
      frame.className = 'work-preview';
      if (project.surface === 'light') frame.classList.add('has-light-surface');
      const image = document.createElement('img');
      image.src = item.preview;
      image.alt = `${project.title} — image ${index + 1}`;
      image.loading = 'lazy';
      image.decoding = 'async';
      frame.append(image);
      if (item.label) {
        const label = document.createElement('figcaption');
        label.className = 'work-asset-caption';
        label.textContent = item.label;
        frame.append(label);
      }
      gallery.append(frame);
    });
    const caption = document.createElement('div');
    caption.className = 'work-caption';
    const title = document.createElement('h2'); title.textContent = project.title;
    caption.append(title);
    if (project.roles?.length) {
      const roles = document.createElement('p');
      roles.className = 'work-roles';
      roles.textContent = project.roles.join(' · ');
      caption.append(roles);
    }
    if (project.caption) {
      const description = document.createElement('p');
      description.textContent = project.caption;
      caption.append(description);
    }
    if (project.videoId) {
      const link = document.createElement('a');
      link.className = 'youtube-link';
      link.href = `https://www.youtube.com/watch?v=${encodeURIComponent(project.videoId)}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open on YouTube ↗';
      caption.append(link);
    }
    body.append(gallery, caption);
    const state = makeWindow(id, project.title, 'project', body, {project, category});
    focusWindow(state.id);
  }

  function wireWindow(state) {
    const section = state.element;
    if (section.dataset.wired === 'true') return;
    section.dataset.wired = 'true';
    section.querySelector('.close-window').addEventListener('click', () => closeWindow(state.id));
    section.querySelector('.minimize-window').addEventListener('click', () => minimizeWindow(state.id));
    section.querySelector('.maximize-window').addEventListener('click', event => toggleMaximize(state, event.currentTarget));
    if (window.matchMedia('(min-width: 760px) and (pointer: fine)').matches) {
      section.addEventListener('pointerdown', () => focusWindow(state.id));
      section.addEventListener('focusin', () => focusWindow(state.id));
    }
    const titlebar = section.querySelector('.window-bar');
    titlebar.addEventListener('pointerdown', event => {
      if (!window.matchMedia('(min-width: 760px) and (pointer: fine)').matches || event.target.closest('.window-controls') || section.classList.contains('is-maximized')) return;
      event.preventDefault();
      titlebar.setPointerCapture(event.pointerId);
      const rect = section.getBoundingClientRect();
      const desktopRect = desktop.getBoundingClientRect();
      if (!section.dataset.positioned) {
        section.style.left = `${rect.left - desktopRect.left}px`;
        section.style.top = `${rect.top - desktopRect.top}px`;
        section.style.transform = 'none';
        section.dataset.positioned = 'true';
      }
      const startX = event.clientX, startY = event.clientY;
      const originX = parseFloat(section.style.left), originY = parseFloat(section.style.top);
      const onMove = moveEvent => {
        const maxX = Math.max(0, desktop.clientWidth - section.offsetWidth);
        const maxY = Math.max(0, desktop.clientHeight - section.offsetHeight - 100);
        section.style.left = `${Math.min(maxX, Math.max(0, originX + moveEvent.clientX - startX))}px`;
        section.style.top = `${Math.min(maxY, Math.max(0, originY + moveEvent.clientY - startY))}px`;
      };
      const stop = () => {
        titlebar.removeEventListener('pointermove', onMove);
        titlebar.removeEventListener('pointerup', stop);
        titlebar.removeEventListener('pointercancel', stop);
      };
      titlebar.addEventListener('pointermove', onMove);
      titlebar.addEventListener('pointerup', stop);
      titlebar.addEventListener('pointercancel', stop);
    });
  }

  function focusWindow(id) {
    const state = windows.get(id);
    if (!state) return;
    const previous = windows.get(activeWindowId);
    if (previous && previous.id !== id) releaseVideoPlayer(previous);
    state.open = true;
    state.minimized = false;
    state.element.hidden = false;
    activeWindowId = id;
    if (debugActiveLabel) debugActiveLabel.textContent = `Active window: ${id}`;
    windows.forEach((windowState, windowId) => {
      const active = windowId === id;
      windowState.element.classList.toggle('is-active', active);
      windowState.element.classList.toggle('is-inactive', windowState.open && !active && !windowState.minimized);
      if (!windowState.open || windowState.minimized) windowState.element.classList.remove('is-inactive');
      if (active) windowState.element.style.zIndex = String(++zIndex);
    });
    renderDock();
  }

  function toggleMaximize(state, button) {
    const maximized = state.element.classList.toggle('is-maximized');
    button.setAttribute('aria-pressed', String(maximized));
    button.setAttribute('aria-label', `${maximized ? 'Restore' : 'Expand'} ${state.title} window`);
  }

  function minimizeWindow(id) {
    const state = windows.get(id);
    if (!state) return;
    releaseVideoPlayer(state);
    state.minimized = true;
    state.element.hidden = true;
    state.element.classList.remove('is-active');
    const next = [...windows.values()].filter(item => item.open && !item.minimized && item.id !== id).at(-1);
    if (next) focusWindow(next.id);
    else { activeWindowId = ''; renderDock(); }
  }

  function closeWindow(id) {
    const state = windows.get(id);
    if (!state) return;
    state.open = false;
    state.minimized = false;
    state.element.hidden = true;
    state.element.classList.remove('is-active', 'is-inactive');
    if (state.type === 'folder' || state.type === 'project') {
      state.element.remove();
      windows.delete(id);
    }
    if (activeWindowId === id) {
      const next = [...windows.values()].filter(item => item.open && !item.minimized).at(-1);
      if (next) focusWindow(next.id);
      else activeWindowId = '';
    }
    renderDock();
  }

  function dockIcon(state) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `dock-window${state.id === activeWindowId ? ' is-active' : ''}${state.minimized ? ' is-minimized' : ''}`;
    if (state.project?.surface === 'light') button.classList.add('has-light-surface');
    button.title = state.title;
    button.setAttribute('aria-label', `${state.minimized ? 'Restore' : 'Focus'} ${state.title} window`);
    if (state.type === 'project' && primaryImage(state.project)) {
      const image = document.createElement('img');
      image.src = primaryImage(state.project);
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      button.append(image);
    } else {
      const icon = document.createElement('span');
      icon.className = state.type === 'project' ? 'dock-project-placeholder' : 'dock-folder-icon';
      icon.setAttribute('aria-hidden', 'true');
      button.append(icon);
    }
    button.addEventListener('click', () => focusWindow(state.id));
    return button;
  }

  function renderDock() {
    dock.replaceChildren();
    windows.forEach(state => {
      if (state.type !== 'about' && state.type !== 'contact' && (state.open || state.minimized)) dock.append(dockIcon(state));
    });
    const about = document.querySelector('[data-action="about"]');
    const contact = document.querySelector('[data-action="contact"]');
    about.classList.toggle('is-active', activeWindowId === 'about-window');
    contact.classList.toggle('is-active', activeWindowId === 'contact-window');
    about.classList.toggle('is-minimized', Boolean(windows.get('about-window')?.minimized));
    contact.classList.toggle('is-minimized', Boolean(windows.get('contact-window')?.minimized));
  }

  document.querySelector('.owner-name').addEventListener('click', () => focusWindow('menu-window'));
  document.querySelectorAll('[data-action="about"], [data-action="contact"]').forEach(button => button.addEventListener('click', () => focusWindow(`${button.dataset.action}-window`)));
  document.querySelectorAll('[data-back]').forEach(button => button.addEventListener('click', () => focusWindow(button.dataset.back)));
  document.querySelectorAll('.copy-email').forEach(button => button.addEventListener('click', async () => {
    const original = button.textContent;
    try { await navigator.clipboard.writeText('mikolajgasinski7@gmail.com'); button.textContent = 'Copied'; }
    catch { window.location.href = 'mailto:mikolajgasinski7@gmail.com'; button.textContent = 'Opened email'; }
    window.setTimeout(() => { button.textContent = original; }, 1800);
  }));
  document.querySelectorAll('.mood-dot').forEach(button => button.addEventListener('click', () => {
    document.body.dataset.mood = button.dataset.mood;
    document.querySelectorAll('.mood-dot').forEach(dot => {
      const active = dot === button;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && activeWindowId) {
      event.preventDefault();
      closeWindow(activeWindowId);
    }
  });

  [
    {id: 'menu-window', title: 'Folders', type: 'menu', open: true},
    {id: 'about-window', title: 'About', type: 'about', open: false},
    {id: 'contact-window', title: 'Contact', type: 'contact', open: false}
  ].forEach(config => {
    const state = {...config, element: document.querySelector(`#${config.id}`), minimized: false};
    windows.set(state.id, state);
    wireWindow(state);
  });
  renderDock();
})();
