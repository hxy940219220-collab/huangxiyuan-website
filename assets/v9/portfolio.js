(() => {
  'use strict';
  const $ = (root, selector) => root.querySelector(selector);
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const precise = matchMedia('(hover:hover) and (pointer:fine)');
  function enter(el, x = 0, delay = 0) {
    if (!motion.matches || !el.animate) return;
    el.animate([
      { transform: 'translate(' + x + 'px,7px) scale(.98)', opacity: .46 },
      { transform: 'none', opacity: 1 }
    ], { duration: 390, delay, fill: 'backwards', easing:'cubic-bezier(.18,.85,.28,1)' });
  }

  // Share the same play control as the main films. Flipping between slides only changes stills.
  const card = document.querySelector('.film-teaser');
  const slides = [
    ['daylift-film','DAY LIFT','00:37','assets/v7/daylift-mini-0.webp'],
    ['drama-film','夫君，成全你','00:45','assets/v7/drama-mini-0.webp'],
    ['battle-film','最甜的一战','00:20','assets/v5/mini-02.webp'],
    ['cat-film','猫咪独舞','00:12','assets/v4/thumb-05.webp'],
    ['rain-film','雨中对决','00:30','assets/v3/rain-teaser.jpg'],
    ['tvc-film','葡萄汽水','00:15','assets/v2/teaser.jpg']
  ];
  let current = 0;
  function flip(step) {
    current = (current + step + slides.length) % slides.length;
    const [id,title,time,poster] = slides[current];
    const link = $(card,'.pill-btn');
    $(card,'.teaser-thumb').src = poster;
    $(card,'.teaser-time').textContent = time;
    $(card,'.teaser-num').textContent = String(current + 1).padStart(2,'0') + ' / ' + String(slides.length).padStart(2,'0');
    $(card,'h2').textContent = title;
    const film = document.getElementById(id).closest('.film');
    $(card,'.teaser-kind').textContent = $(film,'.film-kind').textContent;
    link.dataset.play = id;
    link.href = '#' + id;
    enter($(card,'.teaser-image'), step * 13);
    enter($(card,'h2'), step * 8);
  }
  $(card,'.teaser-next').onclick = () => flip(1);
  $(card,'.teaser-prev').onclick = () => flip(-1);
  $(card,'.teaser-arrows').hidden = false;
  card.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      flip(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let start;
  card.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  card.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(40, Math.abs(end.clientY - start.clientY) * 1.5)) {
      if (event.cancelable) event.preventDefault();
      flip(dx < 0 ? 1 : -1);
    }
    start = null;
  }, {passive:false});

  // The contact sheet is independent of the video until the first play gesture.
  document.querySelectorAll('.film--storyboard').forEach(film => {
    const title = $(film,'.film-subtitle').textContent;
    const video = $(film,'video');
    const cover = $(film,'.film-play');
    const still = $(cover,'img');
    const initialAlt = still.alt;
    const shots = Array.from(film.querySelectorAll('.shot-strip button'));
    const caption = $(film,'.frame-caption');
    const head = $(film,'.frame-head span');
    const initialPoster = still.getAttribute('src');
    const initialSet = still.getAttribute('srcset');
    const initialCaption = caption.textContent;
    const initialFrame = shots.findIndex(button => button.getAttribute('aria-pressed') === 'true');
    let frame = initialFrame;
    function mark(index) {
      if (index === frame) return;
      frame = index;
      shots.forEach((button,i) => button.setAttribute('aria-pressed',String(i === frame)));
      caption.textContent = frame < 0 ? initialCaption : '0' + (index + 1) + '　' + shots[index].dataset.title;
    }
    shots.forEach((button,index) => {
      button.onclick = () => {
        mark(index);
        if (video.readyState > 0 && !video.error) {
          video.currentTime = Number(button.dataset.time);
          cover.hidden = true;
        } else {
          still.removeAttribute('srcset');
          still.src = button.dataset.frame;
          still.alt = title + ' · ' + button.dataset.title;
          enter(still, 0);
        }
      };
    });
    video.addEventListener('playing', () => {
      head.textContent = '跳转镜头';
      caption.setAttribute('aria-live','off');
    });
    video.addEventListener('timeupdate', () => {
      if (video.ended || !video.readyState) return;
      let next = 0;
      while (next < shots.length - 1 && video.currentTime >= +shots[next + 1].dataset.time) next++;
      mark(next);
    });
    function resetPoster() {
      mark(initialFrame);
      if (initialSet) still.setAttribute('srcset',initialSet);
      still.src = initialPoster;
      still.alt = initialAlt;
      head.textContent = '分镜预览';
      caption.setAttribute('aria-live','polite');
    }
    video.addEventListener('ended', resetPoster);
    video.addEventListener('emptied', resetPoster);
    $(film,'.frames').hidden = false;
  });

  // A poster-only contact sheet allows direct navigation on narrow screens.
  const panel = document.getElementById('work-index');
  if (typeof panel.showModal === 'function') {
    const gallery = $(panel,'.index-gallery');
    const works = Array.from(document.querySelectorAll('[data-category]'));
    function buildIndex() {
      works.forEach((item,i) => {
        const button = document.createElement('button');
        button.type = 'button';
        const image = new Image();
        image.alt = '';
        image.decoding = 'async';
        const preview = $(item,'.film-play img, .still-link img');
        image.src = item.dataset.indexPoster || preview.currentSrc || preview.src;
        const name = document.createElement('strong');
        const number = document.createElement('small');
        number.textContent = String(i + 1).padStart(2,'0');
        name.append(number, $(item,'.film-subtitle, .still-caption h3').textContent);
        const meta = document.createElement('span');
        meta.className = 'index-meta';
        meta.textContent = $(item,'.film-kind').textContent + ' · ' + $(item,'.film-style').textContent;
        button.append(image,name,meta);
        gallery.appendChild(button);
        button.onclick = () => {
          panel.close();
          document.documentElement.classList.remove('viewing');
          if (item.hidden) document.querySelector('[data-filter=all]').click();
          const target = $(item,'.film-play:not([hidden]), .still-link') || $(item,'video');
          target.focus({preventScroll:true});
          item.scrollIntoView({block:'start',behavior:motion.matches?'smooth':'instant'});
        };
      });
    }
    document.querySelectorAll('.open-index').forEach(trigger => {
      trigger.hidden = false;
      trigger.onclick = () => {
        if (!gallery.childElementCount) buildIndex();
        document.querySelectorAll('video').forEach(player => player.pause());
        panel.showModal();
        panel.scrollTop = 0;
        document.documentElement.classList.add('viewing');
        Array.from(gallery.children).forEach((tile,i)=>enter(tile,0,i*24));
      };
    });
    $(panel,'.index-close').onclick = () => panel.close();
    panel.addEventListener('close',()=>document.documentElement.classList.remove('viewing'));
    panel.onclick = event => {
      if (event.target !== panel) return;
      const box = panel.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) panel.close();
    };
  }

  // Use pointer events, not a permanent rendering loop, for the desktop effects.
  document.querySelectorAll('.icon-btn, .film-play, .still-link').forEach(el => {
    const tilt = el.classList.contains('still-link');
    const player = el.classList.contains('film-play');
    const target = player ? $(el,'.play-orbit') : el;
    let raf = 0;
    function reset() {
      cancelAnimationFrame(raf);
      raf = 0;
      el.classList.remove('is-tilting');
      ['--pull-x','--pull-y','--rx','--ry','--gx','--gy'].forEach(prop => target.style.removeProperty(prop));
    }
    el.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !motion.matches || !precise.matches || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (event.clientX - rect.left)/rect.width;
        const y = (event.clientY - rect.top)/rect.height;
        if (tilt) {
          target.style.setProperty('--rx',(0.5-y)*5+'deg');
          target.style.setProperty('--ry',(x-0.5)*6+'deg');
          target.style.setProperty('--gx',x*100+'%');
          target.style.setProperty('--gy',y*100+'%');
          el.classList.add('is-tilting');
        } else {
          const scale = player ? 30 : 11;
          target.style.setProperty('--pull-x',(x-.5)*scale+'px');
          target.style.setProperty('--pull-y',(y-.5)*scale+'px');
        }
      });
    },{passive:true});
    el.addEventListener('pointerleave',reset);
    el.addEventListener('pointercancel',reset);
    el.addEventListener('blur',reset);
  });
})();
