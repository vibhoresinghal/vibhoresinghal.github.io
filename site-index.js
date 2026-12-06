/* Everything on the site, in one list. Add a project by adding one line.
   group: made | life | elsewhere     href: a page or link     icon: an image, or 'clock' for the live day dial */
const SITE_INDEX = [
  { group: 'made', title: 'ReelsFolio', note: 'My portfolio. Films and product work, scrolled like a reel.', href: 'https://vibhoresinghal.com/reelsfolio/', icon: 'images/logos/reelsfolio.png?v=11', find: 'portfolio films reels videos work' },
  { group: 'made', title: 'ReelsFolio Analytics', note: 'Who watched what on my portfolio, and for how long.', href: 'https://vibhoresinghal.com/reelsfolio/analytics.html', icon: 'images/logos/reelsfolio-analytics.png?v=3', find: 'analytics dashboard stats views likes visitors watch time' },
  { group: 'made', title: 'Work', note: 'My PayZapp projects, each a story you scroll through.', href: '/work/', icon: 'images/logos/work.svg?v=2', find: 'portfolio case studies payzapp projects recruiters milestone recap valentine' },
  { group: 'made', title: 'Flows', note: 'Interactive prototypes: PayZapp, and mocks for video.', href: '/flows/', icon: 'images/logos/flows.png', find: 'prototypes payzapp milestone recap valentine island ipl' },
  { group: 'made', title: 'HueRex', note: 'A Figma plugin to edit colour across a selection. Loved by 500+ people.', href: 'https://www.figma.com/community/plugin/1510039474871692985/huerex-bulk-edit-colors', icon: 'images/logos/huerex.png', find: 'figma plugin color hue' },
  { group: 'made', title: 'File Cleanup', note: 'A skill that turns busy Figma files into clear handovers.', href: '/filecleanup/', icon: '/filecleanup/favicon.svg', find: 'figma codex skill tidy' },
  { group: 'made', title: 'Digital creations', note: 'Illustrated letters and characters on an endless canvas.', href: 'digital-creations.html', icon: 'images/creations/a.jpg', find: '36 days of type illustration art' },
  { group: 'life', title: 'My day', note: 'Twenty-four hours in Bangalore, on one dial.', href: 'day.html', icon: 'clock', find: 'clock routine schedule what my day looks like' },
  { group: 'life', title: 'My notebook', note: 'Familiar faces, pencil on paper.', href: 'notebook.html', icon: 'images/index/notebook.webp', find: 'sketchbook drawing sketches' },
  { group: 'elsewhere', title: 'Home', note: 'The index', href: 'index.html', home: true, find: 'index intro start' },
  { group: 'elsewhere', title: 'Résumé', note: 'Experience on one page', href: 'resume.html', find: 'resume cv' },
  { group: 'elsewhere', title: 'LinkedIn', href: 'https://www.linkedin.com/in/vibhoresinghal' },
  { group: 'elsewhere', title: 'X', note: '@vibhxre', href: 'https://x.com/vibhxre', find: 'twitter' },
  { group: 'elsewhere', title: 'GitHub', href: 'https://github.com/vibhoresinghal', find: 'code contributions' },
  { group: 'elsewhere', title: 'Email', note: 'vibhoresinghal60@gmail.com', href: 'mailto:vibhoresinghal60@gmail.com', find: 'contact mail chat' }
];

(() => {
  const isExternal = href => /^https?:/.test(href) && !href.startsWith('https://vibhoresinghal.com/');
  const opensElsewhere = href => isExternal(href) || href.startsWith('https://vibhoresinghal.com/reelsfolio');
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };
  const svg = (path, className) => {
    const holder = document.createElement('span');
    holder.innerHTML = `<svg class="${className}" viewBox="0 0 16 16" aria-hidden="true">${path}</svg>`;
    return holder.firstChild;
  };
  const ARROW = '<path d="M5 11 11 5M6 5h5v5"/>';
  const GLASS = '<circle cx="7" cy="7" r="4.2"/><path d="m10.2 10.2 3.3 3.3"/>';

  /* The day dial, small: the same routine colours as the My day page, with Bangalore's real time. */
  function dayDial() {
    const arcs = [[7,8,'#e67e61'],[8,9,'#d3a34e'],[9,12.5,'#de7549'],[12.5,13.5,'#83aa75'],[13.5,18,'#709bc1'],[18,20,'#5fa391'],[20,23,'#cd8d78'],[23,31,'#7b909e']];
    const point = (hour, radius) => {
      const angle = (hour / 24) * Math.PI * 2 + Math.PI / 2;
      return [(20 + Math.cos(angle) * radius).toFixed(2), (20 + Math.sin(angle) * radius).toFixed(2)];
    };
    const now = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).split(':').map(Number);
    const paths = arcs.map(([from, to, tone]) => {
      const a = point(from + .22, 13), b = point(to - .22, 13);
      return `<path d="M${a}A13 13 0 ${to - from > 12 ? 1 : 0} 1 ${b}" stroke="${tone}"/>`;
    }).join('');
    const hour = now[0] + now[1] / 60;
    const dial = document.createElement('span');
    dial.innerHTML = `<svg class="index-dial" viewBox="0 0 40 40" aria-hidden="true"><g class="index-dial-arcs">${paths}</g><path class="index-dial-hand" d="M${point(hour, 6)}L${point(hour, 17)}"/></svg>`;
    return dial.firstChild;
  }
  function tile(item) {
    const holder = make('span', 'index-tile');
    if (item.icon === 'clock') holder.append(dayDial());
    else if (item.icon) {
      const image = make('img');
      image.src = item.icon;
      image.alt = '';
      image.width = image.height = 40;
      holder.append(image);
    } else holder.append(svg(item.symbol || ARROW, 'index-symbol'));
    return holder;
  }
  function link(item, className) {
    const anchor = make('a', className);
    anchor.href = item.href;
    if (opensElsewhere(item.href)) { anchor.target = '_blank'; anchor.rel = 'noopener noreferrer'; }
    return anchor;
  }

  document.querySelectorAll('[data-site-index]').forEach(mount => {
    SITE_INDEX.filter(item => item.group === mount.dataset.siteIndex).forEach(item => {
      const anchor = link(item, 'index-row');
      const copy = make('span', 'index-copy');
      copy.append(make('span', 'index-title', item.title), make('span', 'index-note', item.note));
      anchor.append(tile(item), copy, svg(ARROW, 'index-arrow'));
      const row = make('li');
      row.append(anchor);
      mount.append(row);
    });
  });

  /* Quick find */
  const dialog = document.createElement('dialog');
  if (!dialog.showModal) return;
  dialog.className = 'finder';
  dialog.setAttribute('aria-label', 'Find anything');
  dialog.innerHTML = `<div class="finder-field"><svg class="index-symbol" viewBox="0 0 16 16" aria-hidden="true">${GLASS}</svg><input type="text" role="combobox" aria-expanded="true" aria-controls="finder-results" aria-autocomplete="list" aria-label="Find anything" placeholder="Projects, pages, photos" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button type="button" class="finder-close">Close</button></div><ul class="finder-results" id="finder-results" role="listbox" aria-label="Results"></ul><p class="finder-empty" role="status" hidden></p>`;
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('ul');
  const empty = dialog.querySelector('.finder-empty');
  const normal = text => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const GROUPS = { made: 'Made', life: 'Life', work: 'Work', elsewhere: 'Elsewhere' };
  let items = [];
  let shown = [];
  let selected = 0;

  function collect() {
    const here = [];
    document.querySelectorAll('main .job, main .entry').forEach(element => {
      const title = element.querySelector('.entry-name, .entry-title, .brand')?.textContent.trim();
      if (!title) return;
      const work = element.classList.contains('job');
      here.push({
        group: work ? 'work' : 'life', title, element,
        note: element.querySelector(work ? '.job-role' : '.entry-meta')?.textContent.trim() || '',
        icon: element.querySelector('.brand img')?.getAttribute('src') || element.querySelector('.gallery-shot img')?.getAttribute('src'),
        find: element.querySelector('.entry-panel')?.textContent || ''
      });
    });
    const atHome = Boolean(document.querySelector('[data-site-index]'));
    const links = SITE_INDEX.filter(item => !(item.home && atHome));
    const order = Object.keys(GROUPS);
    items = [...links, ...here].sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
  }
  function score(item, words) {
    const title = normal(item.title), rest = normal([item.note, item.find, GROUPS[item.group]].filter(Boolean).join(' '));
    let total = 0;
    for (const word of words) {
      if (title.startsWith(word)) total += 6;
      else if (title.includes(word)) total += 4;
      else if (rest.includes(word)) total += 1;
      else return 0;
    }
    return total;
  }
  function mark(index) {
    selected = Math.max(0, Math.min(shown.length - 1, index));
    list.querySelectorAll('[role="option"]').forEach((option, i) => {
      option.setAttribute('aria-selected', String(i === selected));
      if (i === selected) { input.setAttribute('aria-activedescendant', option.id); option.scrollIntoView({ block: 'nearest' }); }
    });
    if (!shown.length) input.removeAttribute('aria-activedescendant');
  }
  function render() {
    const words = normal(input.value).split(/\s+/).filter(Boolean);
    shown = words.length
      ? items.map(item => [score(item, words), item]).filter(([points]) => points).sort((a, b) => b[0] - a[0]).map(([, item]) => item)
      : items;
    list.replaceChildren();
    let group = '';
    shown.forEach((item, index) => {
      if (!words.length && item.group !== group) {
        group = item.group;
        const heading = make('li', 'finder-group', GROUPS[group]);
        heading.setAttribute('role', 'presentation');
        list.append(heading);
      }
      const option = make('li', 'finder-option');
      option.id = 'finder-option-' + index;
      option.setAttribute('role', 'option');
      const copy = make('span', 'finder-copy');
      copy.append(make('span', 'index-title', item.title));
      if (item.note) copy.append(make('span', 'index-note', item.note));
      option.append(tile(item), copy);
      option.addEventListener('pointermove', () => { if (selected !== index) mark(index); });
      option.addEventListener('click', event => go(item, event.metaKey || event.ctrlKey));
      list.append(option);
    });
    empty.hidden = shown.length > 0;
    empty.textContent = shown.length ? '' : `Nothing here called “${input.value.trim()}”. Try a project, a place, or a photo.`;
    mark(0);
    if (!words.length) list.scrollTop = 0;
  }
  function go(item, newTab = false) {
    if (!item) return;
    dialog.close();
    if (item.element) {
      const toggle = item.element.querySelector('.entry-toggle');
      if (toggle?.getAttribute('aria-expanded') === 'false') toggle.click();
      item.element.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      toggle?.focus({ preventScroll: true });
      return;
    }
    const anchor = link(item);
    if (newTab) { anchor.target = '_blank'; anchor.rel = 'noopener noreferrer'; }
    anchor.click();
  }
  function open() {
    const root = document.documentElement;
    if (dialog.open || root.classList.contains('is-gated') || root.classList.contains('is-viewing')) return;
    collect();
    input.value = '';
    dialog.showModal();
    render();
    input.focus();
  }
  input.addEventListener('input', render);
  dialog.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = selected + (event.key === 'ArrowDown' ? 1 : -1);
      mark((next + shown.length) % Math.max(1, shown.length));
    } else if (event.key === 'Enter' && event.target === input) {
      event.preventDefault();
      go(shown[selected], event.metaKey || event.ctrlKey);
    }
  });
  dialog.querySelector('.finder-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener('keydown', event => {
    const command = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
    const slash = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !event.target.closest?.('input, textarea, select, [contenteditable="true"]');
    if (!command && !slash) return;
    if (document.documentElement.classList.contains('is-gated')) return;
    event.preventDefault();
    open();
  });

  const button = make('button', 'find-toggle');
  button.type = 'button';
  button.setAttribute('aria-label', 'Find anything');
  button.setAttribute('aria-keyshortcuts', '/ Meta+K Control+K');
  button.append(svg(GLASS, 'index-symbol'));
  button.addEventListener('click', open);
  document.querySelector('.theme-toggle')?.before(button);
  document.querySelectorAll('[data-find]').forEach(element => element.addEventListener('click', open));
  // The homepage already has a find bar, so the corner button waits until that scrolls away.
  const bar = document.querySelector('.find-bar');
  if (bar && 'IntersectionObserver' in window) {
    button.classList.add('is-waiting');
    new IntersectionObserver((entries) => button.classList.toggle('is-waiting', entries[entries.length - 1].isIntersecting)).observe(bar);
  }
})();
