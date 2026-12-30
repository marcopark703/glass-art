/* ==========================================================================
   GLASS ART — Digital Archive (Vol. 001, 2013)
   Renders the issue from data/issues.json, the Vol. 002 board from
   data/open-calls.json, and drives the lightbox / tabs / print button.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  var state = {
    pages: [],      // flattened list of the 19 archive pages
    idx: -1,
    zoom: false,
    spread: false,
    lastFocus: null
  };

  var lb, lbStage, lbImg, lbImg2, lbFolio, lbLabel, lbCaption, lbCount,
      lbPrev, lbNext, lbClose, lbZoom, lbSpread;

  /* ------------------------------------------------------------------------
     Hero
     ------------------------------------------------------------------------ */
  function renderHero(issue) {
    var hero = issue.hero || {};
    function setText(sel, val) {
      var n = $(sel);
      if (n && val) n.textContent = val;
    }
    setText('#heroDate', hero.date);
    setText('#heroVol', hero.vol);
    setText('#heroTheme', hero.themeEn);
    setText('#heroThemeKr', hero.themeKr);
    setText('#heroPlace', hero.themePlace);
    setText('#heroKicker', hero.kicker);
    setText('#heroNotice', hero.notice);
    setText('#heroCoverCaption', hero.coverCaption);
    if (hero.cover) {
      var coverImg = $('#heroCoverImg') || $('.hero__cover img');
      if (coverImg) {
        if (coverImg.getAttribute('src') !== hero.cover) coverImg.setAttribute('src', hero.cover);
        if (hero.coverAlt) coverImg.setAttribute('alt', hero.coverAlt);
      }
    }
    var stats = $('#heroStats');
    if (stats && Array.isArray(issue.stats)) {
      stats.textContent = '';
      issue.stats.forEach(function (s) {
        var wrap = el('div', 'stat');
        wrap.appendChild(el('dt', null, s.k));
        wrap.appendChild(el('dd', null, s.v));
        stats.appendChild(wrap);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Top bar — 히어로를 지나 스크롤해야 등장
     #hero가 상단 바 높이 위로 완전히 빠지면 .topbar.is-visible.
     ------------------------------------------------------------------------ */
  function initTopbar() {
    var bar = $('.topbar');
    var hero = $('#hero');
    if (!bar || !hero) return;
    var shown = false;
    function setShown(on) {
      if (on === shown) return;
      shown = on;
      bar.classList.toggle('is-visible', on);
    }
    var barH = Math.max(0, Math.round(bar.getBoundingClientRect().height)) || 60;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        var e = entries[entries.length - 1];
        setShown(!e.isIntersecting);
      }, { rootMargin: '-' + (barH + 12) + 'px 0px 0px 0px', threshold: 0 });
      io.observe(hero);
    } else {
      var onScroll = function () {
        var r = hero.getBoundingClientRect();
        setShown(r.bottom <= barH + 12);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
    }
  }

  /* ------------------------------------------------------------------------
     Index navigation
     ------------------------------------------------------------------------ */
  function folioRange(sec) {
    var folios = (sec.pages || []).map(function (p) { return p.folio; });
    if (!folios.length) return '';
    var nums = folios.filter(function (f) { return /^지면 /.test(f); }).map(function (f) { return parseInt(f.replace(/[^0-9]/g, ''), 10); });
    var hasBack = folios.some(function (f) { return f.indexOf('뒷표지') !== -1; });
    var out = '';
    if (nums.length) {
      var min = Math.min.apply(null, nums);
      var max = Math.max.apply(null, nums);
      var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
      out = min === max ? '지면 ' + pad(min) : '지면 ' + pad(min) + '–' + pad(max);
    }
    if (hasBack) out += (out ? ' · ' : '') + '뒷표지';
    return out;
  }

  function renderIndex(issue) {
    var list = $('#indexList');
    if (!list) return;
    list.textContent = '';
    var items = (issue.sections || []).map(function (sec) {
      return { id: sec.id, no: sec.no, nav: sec.nav, range: folioRange(sec) };
    });
    if (issue.colophon) {
      items.push({ id: issue.colophon.id, no: issue.colophon.no, nav: issue.colophon.nav, range: 'Colophon' });
    }
    items.forEach(function (it) {
      var li = el('li', 'index__item');
      var a = el('a');
      a.setAttribute('href', '#' + it.id);
      a.appendChild(el('span', 'index__no', it.no));
      a.appendChild(el('span', 'index__label', it.nav));
      if (it.range) a.appendChild(el('span', 'index__folio', it.range));
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------------
     Chapters & plates
     ------------------------------------------------------------------------ */
  function registerPage(page, sec) {
    var folioText = page.folio || '';
    state.pages.push({
      img: page.img,
      folio: page.folio,
      folioNum: /^지면\s*\d/.test(folioText) ? parseInt(folioText.replace(/[^0-9]/g, ''), 10) : NaN,
      hasHeader: /^지면\s*\d/.test(folioText),
      pdfPage: page.pdfPage,
      label: page.label,
      caption: page.caption,
      tags: page.tags || [],
      spread: page.spread || null,
      section: sec.id,
      sectionTitle: sec.title
    });
    return state.pages.length - 1;
  }

  /* ------------------------------------------------------------------------
     Running header — 원서 규칙 그대로
     짝수 지면: 쪽번호 · Glass Art 로고 · Vol. 001
     홀수 지면: 쪽번호 · 2013 JUNE · Published by ART 507
     하단 1px 실선.
     ------------------------------------------------------------------------ */
  function buildRunhead(folioText, opts) {
    opts = opts || {};
    var wrap = el('div', 'runhead' + (opts.scope ? ' runhead--' + opts.scope : ''));
    var num = folioText ? parseInt(String(folioText).replace(/[^0-9]/g, ''), 10) : NaN;
    var odd = !isNaN(num) && (num % 2 === 1);
    var folioLabel = opts.label || (isNaN(num) ? '' : (num < 10 ? '0' + num : '' + num));
    wrap.appendChild(el('span', 'runhead__folio', folioLabel));

    var center = el('span', 'runhead__center');
    if (odd) {
      var date = el('span', 'runhead__date');
      date.appendChild(el('span', 'runhead__year', '2013'));
      date.appendChild(el('strong', 'runhead__month', 'JUNE'));
      center.appendChild(date);
    } else {
      var logo = el('img', 'runhead__logo');
      logo.src = 'assets/brand/glass-art-wordmark.png';
      logo.alt = 'Glass Art';
      logo.width = 3708;
      logo.height = 752;
      logo.decoding = 'async';
      center.appendChild(logo);
    }
    wrap.appendChild(center);

    var right = el('span', 'runhead__right');
    if (odd) {
      right.appendChild(el('em', 'runhead__by', 'Published by'));
      right.appendChild(el('strong', 'runhead__pub', 'ART 507'));
    } else {
      right.appendChild(el('em', 'runhead__vol', 'Vol. 001'));
    }
    wrap.appendChild(right);
    wrap.setAttribute('aria-hidden', 'true');
    return wrap;
  }

  function buildCaption(page) {
    var cap = el('figcaption', 'plate__cap');
    cap.appendChild(el('span', 'plate__folio', page.folio));
    cap.appendChild(el('span', 'plate__label', page.label));
    if (page.caption) cap.appendChild(el('p', 'plate__text', page.caption));
    (page.tags || []).forEach(function (t) { cap.appendChild(el('span', 'tag', t)); });
    return cap;
  }

  function buildPlateButton(page, idx) {
    var btn = el('button', 'plate__btn');
    btn.type = 'button';
    btn.setAttribute('data-idx', String(idx));
    btn.setAttribute('aria-label', page.folio + ' — ' + page.label + ' 크게 보기');
    // 원서 지면의 상단 러닝헤더(스캔 상단 65px 띠)는 화면·인쇄에서 HTML 러닝헤더로 대신한다.
    var hasHeader = /^지면\s*\d/.test(page.folio || '');
    if (hasHeader) btn.appendChild(buildRunhead(page.folio));
    var crop = el('span', 'plate__crop' + (hasHeader ? ' plate__crop--head' : ''));
    var img = el('img');
    img.src = page.img;
    img.alt = page.folio + ' — ' + page.label;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.width = 1165;
    img.height = 1700;
    crop.appendChild(img);
    var zoom = el('span', 'plate__zoom', '+');
    zoom.setAttribute('aria-hidden', 'true');
    btn.appendChild(crop);
    btn.appendChild(zoom);
    btn.addEventListener('click', function () { openLightbox(idx); });
    return btn;
  }

  function buildPlate(page, idx) {
    var fig = el('figure', 'plate');
    fig.appendChild(buildPlateButton(page, idx));
    fig.appendChild(buildCaption(page));
    return fig;
  }

  function buildSpread(group) {
    var wrap = el('figure', 'spread');
    var frame = el('div', 'spread__frame');
    var capWrap = el('div', 'spread__cap');
    group.forEach(function (item) {
      frame.appendChild(buildPlateButton(item.page, item.idx));
      capWrap.appendChild(buildCaption(item.page));
    });
    var hint = el('p', 'spread__hint', '지면 ' + group[0].page.folio.replace('지면 ', '') + '–' + group[group.length - 1].page.folio.replace('지면 ', '') +
      ' — PC에서는 두 쪽이 나란히 이어집니다. 클릭하면 라이트박스에서 스프레드(2쪽 펼침)로 볼 수 있습니다.');
    capWrap.appendChild(hint);
    wrap.appendChild(frame);
    wrap.appendChild(capWrap);
    return wrap;
  }

  function buildNotes(notes, extraClass) {
    var ul = el('ul', 'notes' + (extraClass ? ' ' + extraClass : ''));
    notes.forEach(function (n) {
      var li = el('li', 'note' + (n.kind === 'correction' ? ' note--correction' : ''));
      if (n.title) li.appendChild(el('strong', 'note__title', n.title));
      li.appendChild(document.createTextNode(n.text));
      ul.appendChild(li);
    });
    return ul;
  }

  function renderChapters(issue) {
    var host = $('#chapters');
    if (!host) return;
    host.textContent = '';

    (issue.sections || []).forEach(function (sec) {
      var art = el('article', 'chapter');
      art.id = sec.id;
      art.setAttribute('data-no', sec.no);

      // 챕터(섹션) 상단 러닝헤더 — 섹션 첫 지면의 쪽번호 패리티를 따른다.
      var secFirst = (sec.pages || [])[0];
      if (secFirst) art.appendChild(buildRunhead(secFirst.folio, { scope: 'chapter' }));

      var head = el('header', 'chapter__head');
      head.appendChild(el('p', 'chapter__no', sec.no));
      var body = el('div', 'chapter__body');
      if (sec.kicker) body.appendChild(el('p', 'kicker', sec.kicker));
      body.appendChild(el('h2', 'chapter__title', sec.title));
      if (sec.subtitle) body.appendChild(el('p', 'chapter__sub', sec.subtitle));
      if (sec.lead) body.appendChild(el('p', 'chapter__lead', sec.lead));
      if (sec.badge) body.appendChild(el('p', 'badge', sec.badge));
      head.appendChild(body);
      art.appendChild(head);

      // 인쇄에서는 교정 노트를 챕터 오프너 페이지에 함께 싣는다(별도 노트 쪽에 러닝헤더가 없지 않도록).
      if (sec.notes && sec.notes.length) art.appendChild(buildNotes(sec.notes, 'notes--print'));

      var plates = el('div', 'plates');
      var pages = sec.pages || [];
      var i = 0;
      while (i < pages.length) {
        var p = pages[i];
        if (p.spread) {
          var group = [];
          var key = p.spread;
          while (i < pages.length && pages[i].spread === key) {
            group.push({ page: pages[i], idx: registerPage(pages[i], sec) });
            i++;
          }
          plates.appendChild(buildSpread(group));
        } else {
          var idx = registerPage(p, sec);
          plates.appendChild(buildPlate(p, idx));
          i++;
        }
      }
      art.appendChild(plates);

      if (sec.notes && sec.notes.length) {
        art.appendChild(buildNotes(sec.notes, 'notes--screen'));
      }
      host.appendChild(art);
    });

    if (issue.colophon) renderColophon(issue.colophon, host);
  }

  function renderColophon(c, host) {
    var art = el('article', 'colophon');
    art.id = c.id || 'colophon';

    art.appendChild(buildRunhead(null, { scope: 'chapter', label: 'COLOPHON' }));

    var head = el('header', 'chapter__head');
    head.appendChild(el('p', 'chapter__no', c.no || '08'));
    var body = el('div', 'chapter__body');
    body.appendChild(el('p', 'kicker', c.kicker || 'COLOPHON'));
    body.appendChild(el('h2', 'chapter__title', c.title || '발행정보'));
    if (c.subtitle) body.appendChild(el('p', 'chapter__sub', c.subtitle));
    head.appendChild(body);
    art.appendChild(head);

    var dl = el('dl', 'colophon__rows');
    (c.rows || []).forEach(function (r) {
      dl.appendChild(el('dt', null, r.k));
      dl.appendChild(el('dd', null, r.v));
    });
    art.appendChild(dl);

    var grid = el('div', 'colophon__grid');
    var card1 = el('div', 'colophon__card');
    card1.appendChild(el('h3', null, '수록 · 제외 지면'));
    var p1 = el('p', null, '수록 — ' + (c.included || ''));
    p1.style.margin = '0 0 12px';
    card1.appendChild(p1);
    var ul = el('ul');
    (c.excluded || []).forEach(function (x) { ul.appendChild(el('li', null, x)); });
    card1.appendChild(ul);

    var card2 = el('div', 'colophon__card');
    card2.appendChild(el('h3', null, '저작권 · 아카이브 안내'));
    card2.appendChild(el('p', null, c.copyright || ''));
    grid.appendChild(card1);
    grid.appendChild(card2);
    art.appendChild(grid);

    host.appendChild(art);
  }

  /* ------------------------------------------------------------------------
     NEWS & OPEN CALL (Vol. 002 board)
     ------------------------------------------------------------------------ */
  function renderNews(board) {
    if (!board) return;
    if (board.eyebrow) {
      var eb = $('.news__head .kicker');
      if (eb) eb.textContent = board.eyebrow;
    }
    if (board.title) $('#newsTitle').textContent = board.title;
    if (board.lead) $('#newsLead').textContent = board.lead;
    if (board.statusNote) $('#newsStatus').textContent = board.statusNote;

    var plans = $('#plansGrid');
    if (plans && Array.isArray(board.plans)) {
      plans.textContent = '';
      board.plans.forEach(function (pl) {
        var card = el('article', 'plan');
        var top = el('div', 'plan__top');
        top.appendChild(el('span', 'plan__name', pl.name));
        top.appendChild(el('span', 'plan__state', pl.state));
        card.appendChild(top);
        card.appendChild(el('h3', 'plan__title', pl.title));
        card.appendChild(el('p', 'plan__sched', pl.schedule));
        card.appendChild(el('p', 'plan__desc', pl.desc));
        plans.appendChild(card);
      });
    }

    var grid = $('#boardGrid');
    if (grid && Array.isArray(board.cards)) {
      grid.textContent = '';
      board.cards.forEach(function (cd) {
        var card = el('article', 'entry');
        var top = el('div', 'entry__top');
        top.appendChild(el('span', 'entry__type', cd.type));
        top.appendChild(el('span', 'entry__state', cd.state));
        card.appendChild(top);
        card.appendChild(el('h3', 'entry__title', cd.title));
        card.appendChild(el('p', 'entry__body', cd.body));
        var foot = el('div', 'entry__foot');
        foot.appendChild(el('span', null, cd.meta));
        foot.appendChild(el('span', null, 'Vol. 002'));
        card.appendChild(foot);
        grid.appendChild(card);
      });
    }

    var sub = $('#submitPanel');
    if (sub && board.submit) {
      var s = board.submit;
      sub.textContent = '';
      var left = el('div', 'submit__info');
      left.appendChild(el('h3', 'submit__title', s.title));
      left.appendChild(el('p', 'submit__desc', s.desc));
      var ol = el('ol', 'fields');
      (s.fields || []).forEach(function (f) { ol.appendChild(el('li', null, f)); });
      left.appendChild(ol);
      sub.appendChild(left);

      var cta = el('div', 'submit__cta');
      if (s.formUrl) {
        var a = el('a', 'btn', s.ctaLabel || '제출 폼 열기');
        a.href = s.formUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        cta.appendChild(a);
      } else {
        var b = el('button', 'submit__btn', s.ctaLabel || '제출 폼 연결 예정');
        b.type = 'button';
        b.disabled = true;
        b.setAttribute('aria-disabled', 'true');
        cta.appendChild(b);
      }
      if (s.ctaNote) cta.appendChild(el('p', 'submit__note', s.ctaNote));
      sub.appendChild(cta);
    }
  }

  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
    if (!tabs.length) return;
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next); }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------------ */
  function initLightboxRefs() {
    lb = $('#lightbox');
    lbStage = $('#lbStage');
    lbImg = $('#lbImg');
    lbImg2 = $('#lbImg2');
    lbFolio = $('#lbFolio');
    lbLabel = $('#lbLabel');
    lbCaption = $('#lbCaption');
    lbCount = $('#lbCount');
    lbPrev = $('#lbPrev');
    lbNext = $('#lbNext');
    lbClose = $('#lbClose');
    lbZoom = $('#lbZoom');
    lbSpread = $('#lbSpread');
  }

  function spreadPairFor(page) {
    var out = [];
    for (var i = 0; i < state.pages.length; i++) {
      if (state.pages[i].spread === page.spread) out.push({ page: state.pages[i], idx: i });
    }
    return out;
  }

  function setZoom(on) {
    state.zoom = !!on && !!(lbImg.getAttribute('src'));
    lbStage.classList.toggle('is-zoom', state.zoom);
    lbZoom.setAttribute('aria-pressed', state.zoom ? 'true' : 'false');
    lbZoom.textContent = state.zoom ? '원래 크기' : '확대';
    if (!state.zoom) {
      lbStage.scrollTop = 0;
      lbStage.scrollLeft = 0;
    } else {
      lbStage.scrollTop = 0;
      lbStage.scrollLeft = 0;
    }
  }

  function renderLightbox() {
    var page = state.pages[state.idx];
    if (!page) return;
    var canSpread = !!page.spread;
    if (!canSpread) state.spread = false;
    var spreadOn = canSpread && state.spread;

    if (spreadOn) {
      var pair = spreadPairFor(page);
      lbImg.src = pair[0].page.img;
      lbImg.alt = pair[0].page.folio + ' — ' + pair[0].page.label;
      if (pair[1]) {
        lbImg2.src = pair[1].page.img;
        lbImg2.alt = pair[1].page.folio + ' — ' + pair[1].page.label;
        lbImg2.hidden = false;
      } else {
        lbImg2.hidden = true;
        lbImg2.removeAttribute('src');
      }
      lbFolio.textContent = pair[0].page.folio + '–' + pair[pair.length - 1].page.folio.replace('지면 ', '') + ' · 스프레드';
      lbLabel.textContent = '이왈종 6인의 만찬 테이블';
      lbCaption.textContent = pair.map(function (x) { return x.page.folio + ' ' + x.page.caption; }).join(' / ');
    } else {
      lbImg.src = page.img;
      lbImg.alt = page.folio + ' — ' + page.label;
      lbImg2.hidden = true;
      lbImg2.removeAttribute('src');
      lbFolio.textContent = page.folio;
      lbLabel.textContent = page.label;
      lbCaption.textContent = page.caption + (page.tags && page.tags.length ? ' · ' + page.tags.join(' · ') : '');
    }

    lb.classList.toggle('is-spread', spreadOn);
    lbSpread.hidden = !canSpread;
    lbSpread.setAttribute('aria-pressed', spreadOn ? 'true' : 'false');
    lbSpread.textContent = spreadOn ? '스프레드 끄기' : '스프레드 보기';

    lbCount.textContent = (state.idx + 1 < 10 ? '0' : '') + (state.idx + 1) + ' / ' + state.pages.length;
    lbPrev.disabled = state.idx <= 0;
    lbNext.disabled = state.idx >= state.pages.length - 1;

    lbLabel.title = lbLabel.textContent;
    setZoom(false);
  }

  function openLightbox(idx) {
    if (idx < 0 || idx >= state.pages.length) return;
    state.lastFocus = document.activeElement;
    state.idx = idx;
    var page = state.pages[idx];
    state.spread = !!(page.spread && window.innerWidth >= 900);
    lb.hidden = false;
    document.body.classList.add('no-scroll');
    renderLightbox();
    try { lbClose.focus({ preventScroll: true }); } catch (e) { lbClose.focus(); }
  }

  function closeLightbox() {
    if (lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove('no-scroll');
    lbImg.removeAttribute('src');
    lbImg2.removeAttribute('src');
    state.zoom = false;
    state.spread = false;
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
      try { state.lastFocus.focus({ preventScroll: true }); } catch (e) { state.lastFocus.focus(); }
    }
  }

  function go(delta) {
    var next = state.idx + delta;
    if (next < 0 || next >= state.pages.length) return;
    state.idx = next;
    var page = state.pages[next];
    if (page.spread) {
      if (window.innerWidth >= 900) state.spread = true;
    } else {
      state.spread = false;
    }
    renderLightbox();
  }

  function toggleSpread() {
    var page = state.pages[state.idx];
    if (!page || !page.spread) return;
    state.spread = !state.spread;
    renderLightbox();
  }

  function initLightbox() {
    initLightboxRefs();
    if (!lb) return;

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function () { go(-1); });
    lbNext.addEventListener('click', function () { go(1); });
    lbZoom.addEventListener('click', function () { setZoom(!state.zoom); });
    lbSpread.addEventListener('click', toggleSpread);

    lbStage.addEventListener('click', function (e) {
      if (e.target === lbPrev || e.target === lbNext) return;
      setZoom(!state.zoom);
    });

    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      switch (e.key) {
        case 'Escape': e.preventDefault(); closeLightbox(); break;
        case 'ArrowLeft': e.preventDefault(); go(-1); break;
        case 'ArrowRight': e.preventDefault(); go(1); break;
        case '+': case '=': e.preventDefault(); setZoom(true); break;
        case '-': case '0': e.preventDefault(); setZoom(false); break;
        case 's': case 'S': if (state.pages[state.idx] && state.pages[state.idx].spread) { e.preventDefault(); toggleSpread(); } break;
        default: break;
      }
    });

    // Touch swipe (only when not zoomed)
    var touchX = 0, touchY = 0, touching = false;
    lbStage.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      touching = true;
      touchX = e.touches[0].clientX;
      touchY = e.touches[0].clientY;
    }, { passive: true });
    lbStage.addEventListener('touchend', function (e) {
      if (!touching || state.zoom) return;
      touching = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - touchX;
      var dy = t.clientY - touchY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        go(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    // Keep focus inside the dialog
    lb.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = lb.querySelectorAll('button:not([hidden]):not([disabled])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function showLoadError(err) {
    var host = $('#chapters');
    if (!host) return;
    host.textContent = '';
    var box = el('p', 'notice', '지면 데이터를 불러오지 못했습니다. 잠시 후 새로고침해 주세요. (' + (err && err.message ? err.message : 'load error') + ')');
    box.style.margin = '40px auto';
    box.style.maxWidth = '48em';
    host.appendChild(box);
  }

  function boot() {
    initTopbar();
    initLightbox();
    initTabs();

    var printBtn = $('#printBtn');
    if (printBtn) {
      printBtn.addEventListener('click', function () { window.print(); });
    }

    Promise.all([
      fetch('data/issues.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('issues.json ' + r.status); return r.json(); }),
      fetch('data/open-calls.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error('open-calls.json ' + r.status); return r.json(); }).catch(function () { return null; })
    ]).then(function (res) {
      var data = res[0];
      var board = res[1] && res[1].board ? res[1].board : null;
      var issue = data.issues && data.issues[0];
      if (!issue) throw new Error('issue data missing');
      state.pages = [];
      renderHero(issue);
      renderIndex(issue);
      renderChapters(issue);
      if (board) renderNews(board);
      document.documentElement.setAttribute('data-ready', 'true');
    }).catch(function (err) {
      showLoadError(err);
      document.documentElement.setAttribute('data-ready', 'error');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
