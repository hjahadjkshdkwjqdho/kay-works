'use strict';
(() => {
  const root = 'assets/unfinished/';
  const assets = window.UNFINISHED_IMAGES;
  const image = (key, { className = '', motion = '', sizes = '100vw', eager = false } = {}) => {
    const asset = assets[key];
    const sourceSet = asset.small ? ` srcset="${root}${key}-small.webp ${asset.small}w, ${root}${key}.webp ${asset.width}w" sizes="${sizes}"` : '';
    return `<figure class="uf-image ${className}"${motion ? ` data-uf-motion="${motion}"` : ''}>
      <img ${eager ? 'data-uf-hero fetchpriority="high"' : ''} loading="lazy" src="${root}${key}.webp"${sourceSet} width="${asset.width}" height="${asset.height}" alt="${asset.alt}" decoding="async" draggable="false">
    </figure>`;
  };

  const mark = `<img src="${root}logo.png" width="554" height="435" alt="未竟 Unfinished 原始品牌字标" loading="lazy" decoding="async" draggable="false">`;
  const products = [
    ['lotion', '焕颜弹润乳液', 'Revitalizing Firming Lotion', 186, 560],
    ['essence', '痕迹精华', 'Trace Essence', 350, 525],
    ['cream', '痕迹面霜', 'Trace Cream', 440, 370]
  ];
  const arrow = '<svg viewBox="0 0 36 18" aria-hidden="true"><path d="M1 9h33m-8-8 8 8-8 8"/></svg>';
  const dialog = document.createElement('dialog');
  dialog.id = 'unfinished-case';
  dialog.className = 'uf-dialog';
  dialog.setAttribute('aria-labelledby', 'uf-title');
  dialog.innerHTML = `
    <nav class="uf-nav" aria-label="未竟项目导航">
      <button class="uf-kay" type="button" aria-label="KAY，返回作品集" data-uf-close>KAY</button>
      <h1 id="uf-title">UNFINISHED</h1>
      <button class="uf-back" type="button" data-uf-close>Back to works</button>
    </nav>
    <div class="uf-scroll" tabindex="0" aria-label="未竟品牌设计案例">
      <section class="uf-hero" aria-label="品牌开场">
        ${image('opening', { className: 'uf-opening', eager: true })}
        <button class="uf-jump" aria-controls="uf-trace" type="button">痕迹系列 ${arrow}</button>
      </section>

      <section class="uf-identity" aria-labelledby="uf-concept-title">
        <div class="uf-grid uf-concept">
          <p class="uf-label" lang="en">Brand identity</p>
          <div class="uf-concept-copy">
            <h2 id="uf-concept-title" lang="en">Embrace the trace.</h2>
            <p>以肌肤与织物的纹理为起点。</p>
          </div>
        </div>
        <div class="uf-grid uf-identity-grid" data-uf-motion="stationery">
          <div class="uf-identity-mark">
            <figure class="uf-mark-plate">${mark}</figure>
            <div class="uf-colors" aria-label="暖瓷白、奶油米、暖沙、琥珀棕">
              <span style="--uf-swatch:#fffcf5"></span><span style="--uf-swatch:#eae1d0"></span><span style="--uf-swatch:#d8c7ab"></span><span style="--uf-swatch:#a07547"></span>
            </div>
          </div>
          ${image('brand-world', { className: 'uf-stationery' })}
        </div>
      </section>

      <section class="uf-imagery" aria-label="品牌摄影">
        ${image('campaign', { className: 'uf-campaign', motion: 'panorama' })}
        <div class="uf-grid uf-imagery-grid" data-uf-motion="portrait-pair">
          ${image('portrait', { className: 'uf-portrait', sizes: '(max-width: 700px) 88vw, 45vw' })}
          ${image('ritual', { className: 'uf-ritual', sizes: '(max-width: 700px) 61vw, 28vw' })}
        </div>
      </section>

      <section class="uf-packaging" aria-labelledby="uf-packaging-title">
        <section class="uf-trace" id="uf-trace" aria-label="痕迹系列，选择瓶身查看细节" data-uf-motion="trace">
          <div class="uf-trace-art">
            ${products.map(([key, name, , w, h], i) => `
              <button type="button" class="uf-flacon uf-${key}" style="aspect-ratio:${w}/${h}" data-product="${i}" aria-label="${name}" aria-pressed="false">
                <span><img src="${root}${key}.svg" alt="" width="${w}" height="${h}" loading="lazy" decoding="async" draggable="false"></span>
              </button>`).join('')}
          </div>
          <div class="uf-trace-footer">
            <h3 aria-live="polite" aria-atomic="true"><span>痕迹系列</span><small lang="en">Trace Collection</small></h3>
            <div class="uf-trace-controls">
              <button type="button" data-uf-step="-1" aria-label="上一款">${arrow}</button>
              <button type="button" class="uf-trace-reset" aria-label="查看全系列" hidden>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M4 16 16 4"/></svg>
              </button>
              <button type="button" data-uf-step="1" aria-label="下一款">${arrow}</button>
            </div>
          </div>
        </section>
        <div class="uf-grid uf-matrix-grid" data-uf-motion="packaging">
          <h2 id="uf-packaging-title" class="uf-section-heading" lang="en">Packaging</h2>
          ${image('packaging', { className: 'uf-matrix', sizes: '(max-width: 700px) 94vw, 70vw' })}
        </div>
        <div class="uf-packaging-duet" data-uf-motion="material-pair">
          <div class="uf-grid uf-duet-grid">
            ${image('extension', { className: 'uf-extension', sizes: '(max-width: 700px) 90vw, 53vw' })}
            ${image('amber-study', { className: 'uf-amber', sizes: '(max-width: 700px) 65vw, 28vw' })}
          </div>
        </div>
        <div class="uf-grid uf-material-grid" data-uf-motion="paper">
          ${image('emboss', { className: 'uf-emboss' })}
          ${image('manifesto', { className: 'uf-manifesto' })}
        </div>
      </section>

      <section class="uf-applications" aria-label="品牌传播">
        <div class="uf-expand-track" data-uf-motion="expand">
          <div class="uf-expand-sticky">
            ${image('time-campaign', { className: 'uf-outdoor' })}
          </div>
        </div>
        <div class="uf-grid uf-social-grid" data-uf-motion="editorial">
          <h2 class="uf-label" lang="en">Social</h2>
          ${image('social-board', { className: 'uf-social', sizes: '(max-width: 700px) 100vw, 74vw' })}
        </div>
      </section>

      <section class="uf-space" aria-labelledby="uf-space-title">
        <h2 id="uf-space-title" class="uf-grid uf-section-heading" lang="en">Spatial experience</h2>
        ${image('space', { className: 'uf-facade', motion: 'panorama' })}
      </section>

      <section class="uf-ending" aria-label="未竟之美">
        <div class="uf-signoff" data-uf-motion="signoff">
          <figure class="uf-signoff-mark">${mark}</figure>
          <p lang="en">The beauty of unfinished.</p>
        </div>
      </section>
    </div>`;
  document.body.append(dialog);

  const nav = dialog.querySelector('.uf-nav');
  const scroll = dialog.querySelector('.uf-scroll');
  const hero = dialog.querySelector('[data-uf-hero]');
  const trace = scroll.querySelector('.uf-trace');
  const bottles = [...trace.querySelectorAll('.uf-flacon')];
  const reset = trace.querySelector('.uf-trace-reset');
  const caption = trace.querySelector('h3');
  const finale = dialog.querySelector('.uf-ending');
  const moving = [...scroll.querySelectorAll('[data-uf-motion]')];
  const clamp = value => Math.max(0, Math.min(1, value));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 700px)');
  let session, resizeObserver, frame = 0, savedFocus, heroTimeout, layout;
  let selected = -1, gesture = null, swiped = false;

  function selectProduct(index) {
    if (selected === index) return;
    const restoreFocus = reset === document.activeElement || bottles.includes(document.activeElement);
    const previous = selected;
    selected = index;
    const focused = index >= 0;
    trace.classList.toggle('uf-focused', focused);
    bottles.forEach((bottle, i) => {
      bottle.setAttribute('aria-pressed', String(index === i));
      bottle.inert = focused && index !== i;
    });
    reset.hidden = !focused;
    const [, name, english] = products[index] || [null, '痕迹系列', 'Trace Collection'];
    caption.firstElementChild.textContent = name;
    caption.lastElementChild.textContent = english;
    if (!reduced.matches) caption.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 530, easing: 'cubic-bezier(.22,.7,.2,1)' });
    if (restoreFocus) bottles[focused ? index : previous]?.focus({ preventScroll: true });
  }

  function stepProduct(direction) {
    const start = selected === -1 && direction < 0 ? 0 : selected;
    selectProduct((start + direction + products.length) % products.length);
  }

  function centerTrace(smooth) {
    const top = trace.getBoundingClientRect().top - scroll.getBoundingClientRect().top + scroll.scrollTop;
    scroll.scrollTo({ top, behavior: smooth && !reduced.matches ? 'smooth' : 'instant' });
  }

  function centerLight() {
    trace.style.removeProperty('--uf-x');
    trace.style.removeProperty('--uf-y');
  }

  scroll.querySelector('.uf-jump').addEventListener('click', () => {
    selectProduct(-1);
    centerTrace(true);
    bottles[0].focus({ preventScroll: true });
  });
  trace.addEventListener('click', event => {
    if (swiped && event.detail) return;
    const button = event.target.closest('button');
    if (button?.hasAttribute('data-uf-step')) stepProduct(Number(button.dataset.ufStep));
    else if (button?.hasAttribute('data-product')) {
      const index = Number(button.dataset.product);
      selectProduct(index === selected ? -1 : index);
    } else if (button === reset || !event.target.closest('.uf-trace-footer')) selectProduct(-1);
  });
  scroll.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (!layout || Math.abs(scroll.scrollTop - layout.traceTop) > layout.viewHeight * .4) return;
    event.preventDefault();
    stepProduct(event.key === 'ArrowLeft' ? -1 : 1);
  });
  trace.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType !== 'mouse') return;
    const rect = trace.getBoundingClientRect();
    trace.style.setProperty('--uf-x', (2 * (event.clientX - rect.left) / rect.width - 1).toFixed(3));
    trace.style.setProperty('--uf-y', (2 * (event.clientY - rect.top) / rect.height - 1).toFixed(3));
  });
  trace.addEventListener('pointerleave', centerLight);
  trace.addEventListener('pointerdown', event => {
    swiped = false;
    gesture = event.pointerType === 'touch' && event.isPrimary ? event : null;
  });
  trace.addEventListener('pointercancel', () => { gesture = null; });
  trace.addEventListener('pointerup', event => {
    if (gesture?.pointerId !== event.pointerId) return;
    const dx = event.clientX - gesture.clientX, dy = event.clientY - gesture.clientY;
    gesture = null;
    swiped = Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.25);
    if (swiped) stepProduct(dx < 0 ? 1 : -1);
  });

  function measure() {
    const position = scroll.scrollTop;
    const stageTop = scroll.getBoundingClientRect().top;
    layout = {
      viewHeight: scroll.clientHeight,
      traceTop: trace.getBoundingClientRect().top - stageTop + position,
      endingTop: finale.getBoundingClientRect().top - stageTop + position,
      scenes: moving.map(scene => {
        const { top, height } = scene.getBoundingClientRect();
        return { scene, top: top - stageTop + position, height };
      })
    };
    schedule();
  }

  function paint() {
    frame = 0;
    if (!dialog.open || !layout) return;

    const { viewHeight, endingTop, scenes } = layout;
    const position = scroll.scrollTop;
    const tone = endingTop - position <= viewHeight * .24 ? 'dark' : 'light';
    if (dialog.dataset.tone !== tone) dialog.dataset.tone = tone;
    if (selected >= 0 && (position > layout.traceTop + viewHeight || position < layout.traceTop - viewHeight)) selectProduct(-1);
    if (!reduced.matches) {
      for (const { scene, top, height } of scenes) {
        const relativeTop = top - position;
        if (scene === trace) {
          const visible = relativeTop < viewHeight && relativeTop > -height;
          trace.classList.toggle('uf-inview', visible);
          if (visible) trace.style.setProperty('--uf-travel-y', Math.max(-1, Math.min(1, relativeTop / viewHeight)).toFixed(3));
          continue;
        }
        const expansion = scene.dataset.ufMotion === 'expand' && !compact.matches;
        const start = viewHeight * (expansion ? .56 : .88);
        const range = expansion ? start + viewHeight * .30 : start + height * .47;
        const progress = clamp((start - relativeTop) / range);
        const eased = (progress * progress * (3 - 2 * progress)).toFixed(4);
        if (scene.style.getPropertyValue('--uf-progress') !== eased) {
          scene.style.setProperty('--uf-progress', eased);
        }
      }
    }
  }

  function schedule() {
    if (dialog.open && !frame) frame = requestAnimationFrame(paint);
  }

  function open(source, fromHistory = false) {
    if (dialog.open) return;
    savedFocus = source || document.activeElement;
    session = new AbortController();
    const { signal } = session;
    dialog.dataset.tone = 'light';
    dialog.classList.remove('uf-hero-ready');
    moving.forEach(element => element.style.removeProperty('--uf-progress'));
    dialog.showModal();
    scroll.scrollTop = 0;
    hero.loading = 'eager';
    document.title = '未竟 Unfinished — KAY';
    if (!fromHistory) history.pushState({ ...history.state, kayUnfinished: true }, '', '#unfinished');
    scroll.focus({ preventScroll: true });

    scroll.addEventListener('scroll', schedule, { passive: true, signal });
    reduced.addEventListener('change', schedule, { signal });
    compact.addEventListener('change', measure, { signal });
    resizeObserver = new ResizeObserver(measure);
    [scroll, nav, ...scroll.children, ...moving].forEach(element => resizeObserver.observe(element));
    measure();

    const unveil = () => {
      if (!signal.aborted) dialog.classList.add('uf-hero-ready');
    };
    if (reduced.matches) unveil();
    else {
      hero.decode().catch(() => {}).then(unveil);
      heroTimeout = setTimeout(unveil, 900);
    }
  }

  function closeNow() {
    if (!dialog.open) return;
    selectProduct(-1);
    centerLight();
    gesture = null;
    session.abort();
    resizeObserver?.disconnect();
    clearTimeout(heroTimeout);
    cancelAnimationFrame(frame);
    frame = 0;
    dialog.close();
    document.title = 'KAY — Selected Works';
    savedFocus?.focus({ preventScroll: true });
    savedFocus = null;
  }

  function close() {
    closeNow();
    if (!isCase()) return;
    if (history.state?.kayUnfinished) history.back();
    else history.replaceState(history.state, '', location.pathname + location.search);
  }

  const isCase = () => location.hash === '#unfinished' || location.hash === '#unfinished/trace';
  function sync() {
    if (!isCase()) return closeNow();
    open(null, true);
    if (location.hash === '#unfinished/trace') centerTrace(false);
    else scroll.scrollTop = 0;
  }

  dialog.querySelectorAll('[data-uf-close]').forEach(button => button.addEventListener('click', close));
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    if (selected >= 0) selectProduct(-1);
    else close();
  });
  window.addEventListener('popstate', sync);
  window.addEventListener('hashchange', sync);
  window.openUnfinishedCase = open;
  sync();
})();
