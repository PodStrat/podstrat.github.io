(() => {
  'use strict';

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const range = (value, a, b) => clamp((value - a) / (b - a));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const ease = t => 1 - (1 - t) ** 3;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 820px) and (orientation: portrait), (max-width: 680px) and (min-height: 621px)');
  const landscape = matchMedia('(max-height: 620px) and (orientation: landscape)');
  const story = $('#story');
  const stage = $('#stage');
  const phone = $('.phone');
  const rig = $('.rig');
  const display = $('.display');
  const hitArea = $('.screen-hit');
  const native = new Image(1206, 2622);
  native.className = 'screen';
  native.alt = '';
  $('.case', display).before(native);
  const chapters = all('.chapters a');
  const links = ['#top', ...chapters.map(link => link.hash), '#setup'];
  const panels = all('.panel');
  const viewer = $('#viewer');
  const photo = $('.photo', viewer);
  const fullSize = new Image(1206, 2622);
  photo.append(fullSize);
  const transport = $('.transport');
  const motion = $('.backdrop');
  const localized = all('[data-en], [data-label-en]').map(el => {
    const attr = el.hasAttribute('data-label-en') ? 'aria-label' : null;
    return { el, attr, zh: attr ? el.getAttribute(attr) : el.textContent, en: el.dataset.labelEn || el.dataset.en };
  });

  // Native tap centres in percent, measured on the 1206 × 2622 captures.
  const tapTargets = {
    amzn1: [15,57], amzn3: [38,57], amzn6: [62,57], amzn: [85,57],
    etf: [15,47], stocks: [38,47], options: [85,47],
    valuation: [50,40], bear: [20,40], bull: [80,40],
    contents: [13,29], ask: [37,29], rates: [27,74]
  };
  // The first two stops share the interactive example. Only native app
  // views belong in the gallery and in the image loader.
  const views = {
    '#top': ['project'],
    '#review': ['project', 'renewal', 'light', 'limit', 'heavy'],
    '#risk': ['portfolio', 'etf', 'stocks', 'options'],
    '#fundamentals': ['business', 'contents', 'ask'],
    '#valuation': ['valuation', 'bear', 'bull'],
    '#technicals': ['amzn', 'amzn6', 'amzn3', 'amzn1'],
    '#macro': ['macro', 'rates'],
    '#setup': ['portfolio']
  };
  const frames = links.map(key => views[key]);
  const endScene = links.length - 1;
  const gallery = frames.slice(2, -1).flat();
  const isDemo = name => views['#risk'].includes(name) || views['#valuation'].includes(name) || name === 'ask';
  const shots = new Map();
  const screenSrc = name => 'media/' + name + '-' + root.dataset.theme + '.webp';
  let index = 0;
  let selected = 'project';
  let edited = false;
  let playing = false;
  let chosen = false;
  let lenis;
  let preview = 0;
  let screenRequest = 0;
  const en = () => root.lang === 'en';
  const label = (zh, english) => en() ? english : zh;

  const review = positionReview({
    label, reduced,
    onEdit() { cancel(); chosen = edited = true; },
    onOpen() { cancel(); lenis?.stop(); },
    onClose() { lenis?.start(); }
  });

  function screenTitle(name) {
    const choice = $('[data-view="' + name + '"]');
    const section = choice.closest('section');
    return 'Spontra · ' + $('h2 span', section).textContent + ' · ' + choice.textContent.trim();
  }

  function applyLanguage(value) {
    root.lang = value;
    for (const { el, attr, zh, en: english } of localized) {
      if (attr) el.setAttribute(attr, label(zh, english));
      else el.textContent = label(zh, english);
    }
    document.title = label('Spontra | 美股持仓复盘', 'Spontra | US stock portfolio review');
    $('meta[name="description"]').content = label(
      '对照公司公告复核买入理由，按自己的仓位上限试算组合风险。体验 Spontra 美股持仓复盘示例，查看 iPhone 上的公司研究、估值和持仓分析。',
      'Check why you bought against company filings and test portfolio risk against your own position limit. Explore Spontra for iPhone.'
    );
    $('#language').textContent = label('EN', '中文');
    $('#language').setAttribute('aria-label', label('EN · English', '中文 · 简体中文'));
    review.refresh();
    if (gallery.includes(selected)) $('.screen', display).alt = screenTitle(selected);
    if (viewer.open) showPreview(preview);
    themeLabel();
    playbackLabel();
  }

  function themeLabel() {
    $('#theme').setAttribute('aria-label', root.dataset.theme === 'dark'
      ? label('切换到浅色模式', 'Switch to light mode') : label('切换到深色模式', 'Switch to dark mode'));
  }
  function playbackLabel() {
    const text = playing ? label('暂停演示', 'Pause demo') : label('播放演示', 'Play demo');
    transport.setAttribute('aria-label', text);
    $('#tour span').textContent = text;
    $('#tour use').setAttribute('href', playing ? '#pause' : '#play');
  }

  $('#language').onclick = () => {
    applyLanguage(en() ? 'zh-CN' : 'en');
    storage.set('podstrat-lang', root.lang);
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', root.lang);
      history.replaceState(null, '', url);
    }
  };
  function applyTheme(value) {
    setTheme(value);
    themeLabel();
    paintBackdrop();
    if (gallery.includes(selected)) swapScreen(selected, false);
    render(progress, true);
    if (viewer.open) showPreview(preview);
  }
  $('#theme').onclick = () => {
    const value = root.dataset.theme === 'dark' ? 'light' : 'dark';
    storage.set('color-scheme', value);
    applyTheme(value);
  };
  scheme.addEventListener('change', () => applyTheme(storage.get('color-scheme')));
  window.addEventListener('storage', event => {
    if (event.key === 'color-scheme') applyTheme(event.newValue);
    if (event.key === 'podstrat-lang' && language(event.newValue)) applyLanguage(language(event.newValue));
  });

  // Match the iOS date cutoffs. A point represents a completed session.
  function plotFor(section, history, currency) {
    const plot = $('.plot', section);
    const date = $('time', section);
    const price = $('.metric strong', section);
    const change = $('.metric span', section);
    let start = 0;
    let current = history.length - 1;
    let coords = [];
    const end = history.length - 1;

    function inspect(i) {
      current = clamp(i, start, end);
      const [day, value] = history[current];
      const previous = history[current - 1]?.[1];
      const delta = value - previous;
      const sign = delta > 0 ? '+' : '';
      const [x, y] = coords[current - start];
      plot.style.setProperty('--cursor', x / 10 + '%');
      plot.style.setProperty('--price', y / 3 + '%');
      plot.setAttribute('aria-valuenow', current);
      date.dateTime = day;
      date.textContent = day.replaceAll('-', '.');
      price.textContent = currency ? '$' + value.toFixed(2) : value + ' bps';
      change.textContent = previous === undefined ? '' : sign +
        (currency ? (delta / previous * 100).toFixed(2) + '%' : delta + ' bps');
      change.classList.toggle('negative', delta < 0);
      plot.setAttribute('aria-valuetext', day + ' · ' + price.textContent);
    }
    function draw(months) {
      const cutoff = new Date(history[end][0]);
      cutoff.setUTCMonth(cutoff.getUTCMonth() - months);
      const firstDay = cutoff.toISOString().slice(0, 10);
      start = months ? history.findIndex(([day]) => day >= firstDay) : 0;
      const values = history.slice(start).map(point => point[1]);
      const low = Math.min(...values);
      const high = Math.max(...values);
      coords = values.map((v, i) => [1000 * i / (values.length - 1), 279 - range(v, low, high) * 258]);
      const d = 'M' + coords.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L');
      const id = section.id + '-fill';
      plot.innerHTML = '<svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">' +
        '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop stop-color="currentColor" stop-opacity=".2"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>' +
        '<path fill="url(#' + id + ')" d="' + d + 'V300H0Z"/><path stroke="currentColor" stroke-width="2" d="' + d + '"/></svg>';
      plot.setAttribute('aria-valuemin', start);
      plot.setAttribute('aria-valuemax', end);
      inspect(end);
    }
    const pointAt = event => {
      const rect = plot.getBoundingClientRect();
      inspect(start + Math.round((event.clientX - rect.left) / rect.width * (end - start)));
    };
    plot.onpointermove = pointAt;
    plot.onpointerdown = event => {
      cancel();
      pointAt(event);
    };
    plot.onpointerleave = event => { if (event.pointerType === 'mouse') inspect(end); };
    plot.onblur = () => inspect(end);
    plot.onkeydown = event => {
      const keys = {ArrowRight: current + 1, ArrowUp: current + 1, ArrowDown: current - 1,
        ArrowLeft: current - 1, Home: start, End: end};
      if (Object.hasOwn(keys, event.key)) {
        event.preventDefault();
        cancel();
        inspect(keys[event.key]);
      }
    };
    draw(0);
    return draw;
  }

  const redraw = plotFor($('#view-technicals'), series.amzn, true);
  plotFor($('#view-macro'), series.spread, false);
  const spectrum = $('.spectrum');
  const buckets = ['etf', 'stocks', 'cash', 'options'];
  for (let i = 0; i < 100; i++) {
    const line = document.createElement('i');
    line.dataset.kind = buckets[i < 43 ? 0 : i < 73 ? 1 : i < 93 ? 2 : 3];
    spectrum.append(line);
  }
  const scenarios = {
    bear: ['$14.57', '−22.3%', '9%'],
    valuation: ['$24.12', '+28.7%', '69.8%'],
    bull: ['$27.46', '+46.5%', '91%']
  };

  function select(name) {
    const panel = panels[index];
    const isNative = gallery.includes(name);
    document.body.toggleAttribute('data-demo', isDemo(name));
    hitArea.hidden = !isNative;
    review.show(!isNative);
    if (!isNative) {
      screenRequest++;
      display.removeAttribute('aria-busy');
      if (!edited) review.step(name);
      selected = name;
      return;
    }
    for (const button of all('[data-view]', panel)) {
      button.setAttribute('aria-pressed', String(button.dataset.view === name));
    }
    if (links[index] === '#technicals') redraw(Number(name.slice(4)));
    if (links[index] === '#risk') {
      const dim = kind => name !== 'portfolio' && kind !== name;
      for (const bar of spectrum.children) bar.classList.toggle('dim', dim(bar.dataset.kind));
      all('dl div', panel).forEach((item, i) => item.classList.toggle('dim', dim(buckets[i])));
    }
    if (links[index] === '#valuation') {
      const [value, diff, mark] = scenarios[name];
      $('.metric strong', panel).textContent = value;
      const move = $('.metric span', panel);
      move.textContent = diff;
      move.classList.toggle('negative', name === 'bear');
      $('.scale').style.setProperty('--mark', mark);
    }
    if (name !== selected && frames[index].includes(selected) && !reduced.matches) {
      const point = tapTargets[name];
      if (point) {
        const touch = $('.tap', display);
        touch.style.left = point[0] + '%';
        touch.style.top = point[1] + '%';
        touch.animate([
          {opacity: 0, transform: 'translate(-50%, -50%) scale(.5)'},
          {opacity: .95, transform: 'translate(-50%, -50%) scale(.85)', offset: .22},
          {opacity: 0, transform: 'translate(-50%, -50%) scale(2)'}
        ], {duration: 580, easing: 'ease-out'});
      }
    }
    selected = name;
    swapScreen(name);
  }

  function loadShot(src, priority = 'low') {
    if (shots.has(src)) return shots.get(src);
    const img = new Image();
    img.fetchPriority = priority;
    img.src = src;
    const ready = img.decode().then(() => img).catch(() => {
      shots.delete(src);
      return null;
    });
    shots.set(src, ready);
    if (shots.size > 7) shots.delete(shots.keys().next().value);
    return ready;
  }

  async function swapScreen(name, animate = true) {
    const src = screenSrc(name);
    const old = $('.screen', display);
    const request = ++screenRequest;
    if (old.src === new URL(src, document.baseURI).href && (!old.complete || old.naturalWidth)) {
      display.removeAttribute('aria-busy');
      return;
    }
    // A cold jump must never pair one company's screenshot with another panel.
    // Cached images resolve before paint. Longer loads reveal the launch mark.
    display.setAttribute('aria-busy', 'true');
    const started = performance.now();
    let img = await loadShot(src, 'high');
    if (!img && request === screenRequest) img = await loadShot(src, 'high');
    if (request !== screenRequest || !img) return;
    display.removeAttribute('aria-busy');
    img.alt = screenTitle(name);
    img.className = 'screen';
    img.getAnimations().forEach(animation => animation.cancel());
    old.getAnimations().forEach(animation => animation.cancel());
    $('.outgoing', display)?.remove();
    old.replaceWith(img);
    if (old.naturalWidth && animate && !reduced.matches && performance.now() - started < 120) {
      const slide = name === 'rates' || name === 'ask';
      const transition = slide
        ? [{clipPath: 'inset(100% 0 0 0)'}, {clipPath: 'inset(0)'}]
        : [{opacity: 0}, {opacity: 1}];
      // Keep the outgoing view under the transition, not a blank screen.
      old.className = 'outgoing';
      old.alt = '';
      img.before(old);
      img.animate(transition, {duration: slide ? 460 : 230, easing: 'cubic-bezier(.2,.7,.1,1)'})
        .finished.then(() => { if (old.className === 'outgoing') old.remove(); }, () => {});
    }
  }
  for (const button of all('[data-view]')) {
    button.addEventListener('click', () => {
      cancel();
      chosen = true;
      select(button.dataset.view);
    });
    button.addEventListener('pointerenter', () => loadShot(screenSrc(button.dataset.view)));
  }

  // The pinned shot alternates left and right. Each landing has a quiet hold.
  const stops = [0, .14, .29, .43, .56, .69, .82, 1];
  // A sticky panel has no unique document offset. Give each deep link a
  // destination on the scroll track, leaving native fragment navigation intact.
  const anchors = all('.anchor');
  story.prepend(...anchors);
  // Without motion there is no travel time to fetch a new view. Warm only
  // the main screens after the hero, keeping optional variations on demand.
  function warmShot(name) {
    if (gallery.includes(name)) loadShot(screenSrc(name));
  }
  const warmChapters = () => {
    if (navigator.connection?.saveData) return;
    for (const chapter of frames.slice(2, -1)) loadShot(screenSrc(chapter[0]));
  };
  if (reduced.matches) warmChapters();
  else if (!navigator.connection?.saveData) warmShot('portfolio');
  chapters.forEach((link, i) => {
    const warm = () => warmShot(frames[i + 1][0]);
    link.addEventListener('pointerenter', warm);
    link.addEventListener('focus', warm);
  });
  const rail = $('.progress i');
  const count = $('.count');
  const shadow = $('.shadow');
  const advance = $('.next');
  const final = panels.at(-1);
  const side = [1, 1, -1, 1, -1, 1, -1, 0];
  const housing = deviceHousing($('.housing'));
  const wings = ['valuation', 'amzn'].map(name => {
    const clone = document.createElement('div');
    clone.className = 'wing';
    clone.setAttribute('aria-hidden', 'true');
    clone.innerHTML = '<span class="glass"><span class="display"><img class="screen" alt=""><span class="island"></span></span></span>';
    clone.dataset.viewName = name;
    rig.before(clone);
    return clone;
  });
  let progress = -1;
  let total = 0;
  let width, height, extent, mobile, flat;
  let lastTick = 0;
  let lastScroll = -1;
  let movedAt = 0;
  let direction = 0;
  let scrollingTo = null;
  let run = null;

  function measure() {
    if (width === stage.clientWidth && height === stage.clientHeight && compact.matches === mobile && landscape.matches === flat) return;
    housing.resize();
    width = stage.clientWidth;
    height = stage.clientHeight;
    total = Math.max(1, story.offsetHeight - height);
    anchors.forEach((anchor, i) => anchor.style.top = stops[i + 1] * total + 'px');
    extent = Math.min(width, height * 1.77, 1980);
    mobile = compact.matches;
    flat = landscape.matches;
    paintBackdrop();
    if (progress >= 0) render(progress, true);
  }

  function focus(next) {
    index = next;
    chosen = edited && next < 2;
    document.body.dataset.scene = next;
    chapters.forEach((link, i) => {
      if (i + 1 === next) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    panels.forEach((panel, i) => panel.inert = next !== i);
    count.textContent = '0' + clamp(next, 1, chapters.length);
    advance.href = links[Math.min(endScene, next + 1)];
    select(frames[next][0]);
    if (!navigator.connection?.saveData && next > 0 && next < endScene) {
      const near = [frames[next + 1]?.[0], frames[next][1]].filter(Boolean);
      for (const name of near) warmShot(name);
    }
  }

  function render(p, force = false, jump = null) {
    if (!force && p === progress) return;
    progress = p;
    const to = stops.findIndex(t => t >= p);
    const b = jump ? jump.target : Math.max(1, to);
    const a = jump ? jump.origin : b - 1;
    const t = jump ? jump.at : range(p, stops[a], stops[b]);
    const nearest = t < .5 ? a : b;
    if (nearest !== index || !document.body.dataset.scene) focus(nearest);

    const still = reduced.matches;
    const travel = still ? Number(t >= .5) : smooth(range(t, .24, .76));
    const orbit = mix(side[a], side[b], travel);
    const hero = a === 0 ? 1 - travel : b === 0 ? travel : 0;
    const end = b === endScene ? travel : a === endScene ? 1 - travel : 0;
    const arc = still || !a || !b || a === endScene || b === endScene || travel === 1 ? 0 : Math.sin(Math.PI * travel);
    // On a small screen the same interactive surface expands out of the
    // device. Keep its controls and values intact across orientation changes.
    const fullReview = mobile && nearest === 1;
    review.expand(fullReview);
    // Preserve canvas sizing if the phone rotates while the demo is expanded.
    rig.style.visibility = fullReview ? 'hidden' : 'visible';
    if (mobile && !still && (a === 1 || b === 1)) {
      rig.style.opacity = 1 - .76 * smooth(range(a === 1 ? 1 - t : t, .31, .5));
    } else rig.style.opacity = 1;
    const x = mobile ? 0 : extent * orbit * (.211 - hero * .021);
    const y = height * (mobile ? .094 * hero - .038 * (1 - hero) - .048 * end : .012 * hero - (flat ? .065 : .088) * end);
    const size = mobile ? 1.144 - hero * .16 - end * .42 : 1.045 - hero * .068 - end * (flat ? .48 : .366);
    const yaw = still ? 0 : 19 * hero - 12 * side[a] * arc;
    const pitch = still ? 0 : hero * 5 + arc * 9;
    const roll = still ? 0 : (mobile ? 5 : 10) * hero - 5 * side[a] * arc;
    rig.style.transform = 'translate(-50%,-50%) translate3d(' + x + 'px,' + y + 'px,0) scale(' + ((size - arc * .13) / (mobile ? 1.144 : 1.045)) + ')';
    housing.draw(yaw, pitch);
    phone.style.transform = !yaw && !pitch && !roll ? 'none' : 'perspective(calc(var(--device) * 5.4)) rotateZ(' + roll + 'deg) rotateY(' + yaw + 'deg) rotateX(' + pitch + 'deg)';
    shadow.style.opacity = .75 - .52 * arc;
    const strength = .105 + .895 * hero + .48 * end;
    motion.style.opacity = strength;
    motion.style.transform = still ? 'none' : 'translate3d(0,' + (1 - hero - end) * 9 + '%,0) scale(' + (1 + p * .095) + ')';

    for (let i = 0; i < panels.length; i++) {
      const panel = panels[i];
      const active = i === nearest;
      const amount = !active ? 0 : still ? 1 : fullReview
        ? ease(range(i === a ? 1 - t : t, .478, .7))
        : i === a ? 1 - smooth(range(t, .27, .46)) : ease(range(t, .54, .77));
      panel.hidden = amount <= .005;
      panel.style.pointerEvents = amount > .6 ? 'auto' : 'none';
      if (panel.hidden) continue;
      panel.style.opacity = amount;
      if (i === endScene) {
        final.style.transform = 'translateY(' + (1 - amount) * 90 + '%)';
      } else if (mobile) {
        panel.style.transform = 'translateY(' + (1 - amount) * (i ? 50 : -36) + 'px)';
      } else {
        const offset = (1 - amount) * -side[i] * Math.min(width * .11, 145);
        panel.style.transform = 'translateY(-50%) translateX(' + offset + 'px)';
      }
    }
    wings.forEach((wing, i) => {
      wing.hidden = end < .002;
      if (!wing.hidden) {
        const src = screenSrc(wing.dataset.viewName);
        const image = $('img', wing);
        if (image.getAttribute('src') !== src) image.src = src;
        wing.style.opacity = end;
        wing.style.transform = 'translate(-50%, -50%) translateY(' + height * (mobile ? -.086 : flat ? -.065 : -.088) +
          'px) scale(' + size + ') translateX(' + (i ? 1 : -1) * (mobile ? 52 : 92) * end +
          '%) translateY(5%) rotate(' + (i ? 1 : -1) * end * 10 + 'deg) scale(.87)';
      }
    });
  }

  // One clock handles native scrolling, the smooth wheel and optional play/pause.
  function configureMotion() {
    lenis?.destroy();
    lenis = !reduced.matches && window.Lenis ? new Lenis({ lerp: .09, wheelMultiplier: .9, smoothWheel: true }) : null;
  }
  function place(y) {
    if (lenis) lenis.scrollTo(y, { immediate: true });
    else window.scrollTo({top: y, behavior: 'instant'});
  }
  function stopTour() {
    if (!playing) return;
    chosen = true;
    playing = false;
    document.body.classList.remove('playing');
    playbackLabel();
  }
  function cancel() { scrollingTo = null; run = null; stopTour(); }
  function go(i, instant = false) {
    cancel();
    const goal = stops[i];
    if (i === index) { chosen = false; select(frames[i][0]); }
    if (instant || reduced.matches || i === index) {
      place(goal * total);
      render(goal, true);
      return;
    }
    warmShot(frames[i][0]);
    scrollingTo = { origin: index, target: i, from: progress, goal, time: performance.now() };
  }
  // A short camera move between chapters, a longer hold for each action.
  // Use the same camera and the same controls for both playback and scrubbing.
  function toggle() {
    if (playing) { stopTour(); return; }
    if (index === frames.length - 1) return;
    scrollingTo = null;
    if (!run) {
      if (index < 2) {
        edited = false;
        select('project');
      }
      run = { scene: index, frame: frames[index].indexOf(selected), time: 0 };
    }
    chosen = false;
    playing = true;
    document.body.classList.add('playing');
    if ($('#tour').matches(':focus-visible')) transport.focus({ preventScroll: true });
    playbackLabel();
    lastTick = performance.now();
  }

  function play(dt) {
    run.time += dt;
    const { scene, frame } = run;
    const views = frames[scene];
    const last = frame === views.length - 1;
    const hold = [0, 3.25, 1.75, 2.4][scene] ?? 1.75;
    if (scene >= frames.length - 1) { cancel(); return; }
    const next = last ? frames[scene + 1][0] : views[frame + 1];
    if (run.time === dt) warmShot(next);
    if (run.time < hold) return;
    if (!last) {
      run.time = 0;
      run.frame++;
      select(next);
      return;
    }
    const k = clamp((run.time - hold) / 1.12);
    const p = mix(stops[scene], stops[scene + 1], smooth(k));
    place(p * total);
    render(p, true, { origin: scene, target: scene + 1, at: .23 + .54 * k });
    if (k >= 1) {
      run = { scene: scene + 1, frame: 0, time: 0 };
      if (run.scene === frames.length - 1) cancel();
    }
  }

  // Stop on a complete view even if the user lifts a finger mid-turn.
  // Only the camera settles. The browser keeps its actual scroll position.
  function scrub(now, dt) {
    const raw = clamp(window.scrollY / total);
    const moved = raw !== lastScroll;
    if (moved) {
      direction = Math.sign(raw - lastScroll);
      movedAt = now;
      lastScroll = raw;
    }
    let target = raw;
    const idle = now - movedAt > 125;
    if (idle) target = stops[index];
    else if ((raw - progress) * direction < 0) target = progress;
    const delta = target - progress;
    if (delta !== 0) {
      const follow = idle ? 16 : 29;
      const snap = reduced.matches || progress < 0 || Math.abs(delta) < .00006 || Math.abs(delta) > .12;
      render(snap ? target : progress + delta * (1 - Math.exp(-dt * follow)));
    }
    if (moved && !chosen && !reduced.matches && index > 0 && index < endScene && Math.abs(raw - stops[index]) < .065) {
      const variants = frames[index];
      const segment = Math.floor(range(raw - stops[index], .008, .05) * (variants.length - 1) + .5);
      if (variants[segment] !== selected) select(variants[segment]);
    }
  }

  const dialogs = all('dialog');
  function tick(now) {
    const dt = clamp((now - lastTick) / 1000, 0, .06);
    lastTick = now;
    lenis?.raf(now);
    if (playing) {
      play(dt);
    } else if (scrollingTo) {
      const { from, goal, time } = scrollingTo;
      const k = clamp((now - time) / 900);
      const p = mix(from, goal, smooth(k));
      place(p * total);
      render(p, true, { ...scrollingTo, at: .22 + .56 * k });
      if (k >= 1) scrollingTo = null;
    } else if (!run && !dialogs.some(dialog => dialog.open)) scrub(now, dt);
    const fill = range(window.scrollY / total, .02, .955).toFixed(4);
    if (rail.dataset.fill !== fill) {
      rail.dataset.fill = fill;
      rail.style.transform = 'scaleX(' + fill + ')';
    }
    requestAnimationFrame(tick);
  }
  function jump(hash, instant = false) {
    const target = hash === '#features' ? 1 : links.indexOf(hash);
    if (target >= 0) go(target, instant);
  }
  for (const anchor of all('a[href^="#"]')) {
    anchor.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      jump(anchor.hash);
      history.replaceState(null, '', anchor.hash === '#top' ? location.pathname + location.search : anchor.hash);
    });
  }
  window.addEventListener('hashchange', () => jump(location.hash));
  window.addEventListener('wheel', cancel, { passive: true });
  window.addEventListener('touchmove', cancel, { passive: true });
  document.addEventListener('keydown', event => {
    if (viewer.open) {
      if (event.key === 'ArrowRight') showPreview(preview + 1);
      if (event.key === 'ArrowLeft') showPreview(preview - 1);
    } else if (!event.defaultPrevented && ['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)) {
      if (event.key === ' ' && event.target.matches('button')) return;
      cancel();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTour();
  });
  $('#tour').onclick = toggle;
  transport.onclick = toggle;
  reduced.addEventListener('change', () => {
    cancel();
    configureMotion();
    if (reduced.matches) warmChapters();
    render(progress, true);
  });

  function showPreview(i) {
    preview = (i + gallery.length) % gallery.length;
    const name = gallery[preview];
    viewer.toggleAttribute('data-demo', isDemo(name));
    fullSize.alt = screenTitle(name);
    fullSize.src = screenSrc(name);
    photo.setAttribute('aria-label', fullSize.alt + ' · ' + label('放大', 'Zoom'));
    viewer.scrollTop = 0;
  }
  // Match taps to the action on the visible native view. Keyboard activation
  // and the rest of the phone open a full-size copy of the current screen.
  function targetAt(event) {
    if (index < 2 || index >= endScene || selected === 'ask' || scrollingTo) return null;
    const rect = display.getBoundingClientRect();
    const x = 100 * (event.clientX - rect.left) / rect.width;
    const y = 100 * (event.clientY - rect.top) / rect.height;
    if (selected === 'contents') return y < 26 || x > 68 || y > 86 ? 'business' : null;
    if (selected === 'rates') return y < 50 || (y < 55 && x > 82) ? 'macro' : null;
    const dx = links[index] === '#valuation' ? 15 : 11;
    const dy = links[index] === '#risk' || links[index] === '#valuation' ? 6 : 3.5;
    const hit = frames[index].find(key => {
      const point = tapTargets[key];
      return point && Math.abs(point[0] - x) < dx && Math.abs(point[1] - y) < dy;
    });
    return links[index] === '#risk' && hit === selected ? 'portfolio' : hit;
  }
  hitArea.onpointermove = event => {
    if (event.pointerType === 'mouse') hitArea.style.cursor = targetAt(event) ? 'pointer' : 'zoom-in';
  };
  hitArea.onclick = event => {
    const target = event.detail && targetAt(event);
    cancel();
    if (target) {
      chosen = true;
      select(target);
      return;
    }
    lenis?.stop();
    showPreview(gallery.indexOf(selected));
    viewer.showModal();
  };
  photo.onclick = () => {
    photo.setAttribute('aria-pressed', String(viewer.classList.toggle('zoomed')));
    viewer.scrollTop = 0;
  };
  $('.close', viewer).onclick = () => viewer.close();
  $('.prev-screen', viewer).onclick = () => showPreview(preview - 1);
  $('.next-screen', viewer).onclick = () => showPreview(preview + 1);
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  viewer.onclose = () => {
    viewer.classList.remove('zoomed');
    photo.setAttribute('aria-pressed', 'false');
    lenis?.start();
  };

  function paintBackdrop() {
    drawContours($('canvas', motion), width, height, root.dataset.theme === 'dark', mobile);
  }
  root.className = 'ready';
  if (!location.hash && window.scrollY === 0 && !reduced.matches) {
    rig.animate([{translate: '0 1svh', opacity: .5, scale: .93}, {translate: '0 0', opacity: 1, scale: 1}],
      {duration: 980, easing: 'cubic-bezier(.16,1,.3,1)'});
    $('#wordmark').animate([{translate: '0 4px'}, {translate: '0 0'}],
      {duration: 740, easing: 'cubic-bezier(.16,1,.3,1)'});
    $('canvas', motion).animate([{opacity: .2, transform:'scaleY(.82)'}, {opacity: 1, transform:'scaleY(1)'}],
      {duration: 1200, easing: 'cubic-bezier(.22,1,.36,1)'});
  }
  applyLanguage(root.lang);
  measure();
  configureMotion();
  render(clamp(window.scrollY / total));
  if (location.hash) jump(location.hash, true);
  new ResizeObserver(measure).observe(stage);
  requestAnimationFrame(tick);
})();
