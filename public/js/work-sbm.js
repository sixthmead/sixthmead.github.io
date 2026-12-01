/* =========================================================
   LG 스탠바이미 2 Max PDP 케이스 스터디 (standbyme-2-max.html) 전용 인터랙션
   1) [data-reveal]  화면에 들어오면 .is-in → 아래에서 올라오며 나타남
   2) [data-scrub]   큰 문장을 단어로 나눠 스크롤에 따라 하나씩 진해짐
                     (data-key="3,4" 처럼 강조할 단어 번호를 적으면 레드로)
   3) [data-count]   숫자 카운트
   4) [data-arch]    스크롤에 맞춰 브라우저 안의 PDP 전체 페이지가 내려가고
                     지금 보이는 챕터가 왼쪽 목록에 표시됨 (목록을 누르면 그 챕터로 이동)
   5) [data-tabdemo] PDP 탭 비교 모듈 데모 (UHD 디스플레이 / 79cm 대화면)
   6) [data-rail]    엔터테인먼트 가로 레일 (이전 / 다음 + 진행 막대)
   7) [data-wall]    모바일 PDP 카드 벽 — 스크롤에 따라 홀짝 열이 반대로 움직임
   - '움직임 줄이기' 설정이면 움직임은 건너뛰고 결과만 보여 줌
   ========================================================= */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const hasIO = 'IntersectionObserver' in window;
  const pad = (n) => String(n).padStart(2, '0');

  /* ---------- 1) 등장 ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (hasIO && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- 2) 단어 스크럽 ---------- */
  const scrubs = [...document.querySelectorAll('[data-scrub]')].map((el) => {
    const words = el.textContent.trim().split(/\s+/);
    const keys = (el.dataset.key || '').split(',').filter(Boolean).map(Number);
    el.setAttribute('aria-label', words.join(' '));
    el.innerHTML = words.map((w, i) => `<span class="w${keys.includes(i + 1) ? ' is-key' : ''}" aria-hidden="true">${w}</span>`).join(' ');
    return { el, words: [...el.querySelectorAll('.w')] };
  });
  if (reduce) scrubs.forEach(({ words }) => words.forEach((w) => w.classList.add('on')));

  /* ---------- 3) 숫자 카운트 ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (hasIO && !reduce) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const end = Number(el.dataset.count);
        const dec = (el.dataset.count.split('.')[1] || '').length;
        const t0 = performance.now();
        const tick = (t) => {
          const k = clamp((t - t0) / 1400);
          el.textContent = (end * (1 - Math.pow(1 - k, 4))).toFixed(dec);
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- 4) PDP 전체 페이지 스크롤 ----------
     start: Figma PC 캔버스(1780 × 22526) 안에서 각 챕터가 시작하는 y 값 */
  const CANVAS_H = 22526;
  const CHAPTERS = [
    { start: 0,     t: 'Key Visual',     d: '제품과 라이프스타일을 한 장에 담은 첫 화면' },
    { start: 944,   t: '선택의 이유',     d: '네 가지 핵심 가치를 카드로 요약한 목차 모듈' },
    { start: 2300,  t: 'Max 스크린',      d: '탭 비교로 4K 화질과 79cm 화면 크기를 한 자리에서' },
    { start: 4747,  t: '슈퍼 포터블',     d: '스탠드 · 벽걸이 · 스마트 캠 — 탈착 스크린의 쓰임새' },
    { start: 8321,  t: '인테리어핏',      d: '오리지널 디자인 · 무드메이커 · LG Gallery+' },
    { start: 10895, t: '편리한 사용성',   d: '미러링 · 음성 인식 · 풀터치 · mini 리모컨' },
    { start: 13100, t: 'Max 즐거움',      d: '스케치 앱 · 보드게임 · OTT · LG 버디' },
    { start: 14934, t: '입체 사운드',     d: '서라운드 · 돌비 비전 & 애트모스' },
    { start: 16344, t: 'webOS',          d: 'webOS 26 과 Re:New 업그레이드 프로그램' },
    { start: 17778, t: '구성품 · 비교',   d: '모델별 구성품 표와 스탠바이미 2 비교표로 마무리' },
  ];

  const arch = document.querySelector('[data-arch]');
  let archUpdate = () => {};
  if (arch) {
    const track = arch.querySelector('.sb-arch-track');
    const stick = arch.querySelector('.sb-arch-stick');
    const view = arch.querySelector('.sb-browser-view');
    const img = view.querySelector('img');
    const thumb = arch.querySelector('.sb-browser-rail i');
    const list = arch.querySelector('[data-arch-list]');
    const nowName = arch.querySelector('[data-arch-now]');
    const nowNum = arch.querySelector('[data-arch-num]');

    list.innerHTML = CHAPTERS.map((c, i) =>
      `<li><button type="button" data-i="${i}"><span class="sb-mono">${pad(i + 1)}</span><strong>${c.t}</strong><em>${c.d}</em></button></li>`
    ).join('');
    const btns = [...list.querySelectorAll('button')];
    let cur = -1;

    const metrics = () => {
      const imgH = img.getBoundingClientRect().height || 1;
      const viewH = view.clientHeight;
      return { imgH, viewH, max: Math.max(1, imgH - viewH) };
    };

    const setActive = (i) => {
      if (i === cur) return;
      cur = i;
      btns.forEach((b, k) => {
        b.classList.toggle('is-on', k === i);
        b.classList.toggle('is-past', k < i);
        if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      if (nowName) nowName.textContent = CHAPTERS[i].t;
      if (nowNum) nowNum.textContent = `${pad(i + 1)} / ${pad(CHAPTERS.length)}`;
    };

    archUpdate = () => {
      if (reduce) return;
      const r = track.getBoundingClientRect();
      const range = r.height - stick.offsetHeight;
      const p = clamp(-r.top / Math.max(1, range));
      const { imgH, viewH, max } = metrics();
      const y = p * max;
      img.style.transform = `translate3d(0, ${-y}px, 0)`;
      thumb.style.height = `${(viewH / imgH) * 100}%`;
      thumb.style.top = `${(y / imgH) * 100}%`;
      const probe = ((y + viewH * 0.3) / imgH) * CANVAS_H;
      let i = 0;
      CHAPTERS.forEach((c, k) => { if (probe >= c.start) i = k; });
      setActive(i);
    };

    list.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const c = CHAPTERS[Number(b.dataset.i)];
      const { imgH, max } = metrics();
      const p = clamp(((c.start / CANVAS_H) * imgH) / max);
      const top = track.getBoundingClientRect().top + window.scrollY;
      const range = track.offsetHeight - stick.offsetHeight;
      window.scrollTo({ top: top + p * range + 2, behavior: reduce ? 'auto' : 'smooth' });
    });

    if (reduce) {
      // 움직임 줄이기: 창 안에서 직접 스크롤, 목록 클릭은 창 안 위치로 이동
      view.addEventListener('scroll', () => {
        const probe = ((view.scrollTop + view.clientHeight * 0.3) / img.offsetHeight) * CANVAS_H;
        let i = 0;
        CHAPTERS.forEach((c, k) => { if (probe >= c.start) i = k; });
        setActive(i);
      }, { passive: true });
    }
    setActive(0);
    img.addEventListener('load', () => archUpdate());
  }

  /* ---------- 5) 탭 비교 데모 ---------- */
  document.querySelectorAll('[data-tabdemo]').forEach((demo) => {
    const tabs = [...demo.querySelectorAll('[role="tab"]')];
    const imgs = [...demo.querySelectorAll('[data-tab-img]')];
    let timer = null;
    const go = (i) => {
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { go(i); stop(); });
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        go(n); tabs[n].focus(); stop();
      });
    });
    // 화면에 보이는 동안만 4초마다 자동 전환 (사용자가 누르면 멈춤)
    const stop = () => { clearInterval(timer); timer = null; demo.dataset.manual = '1'; };
    if (hasIO && !reduce) {
      new IntersectionObserver(([e]) => {
        if (demo.dataset.manual) return;
        if (e.isIntersecting && !timer) {
          timer = setInterval(() => {
            const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
            go((i + 1) % tabs.length);
          }, 4000);
        } else if (!e.isIntersecting) { clearInterval(timer); timer = null; }
      }, { threshold: 0.5 }).observe(demo);
    }
  });

  /* ---------- 6) 가로 레일 ---------- */
  document.querySelectorAll('[data-rail]').forEach((wrap) => {
    const rail = wrap.querySelector('.sb-rail');
    const prev = wrap.querySelector('[data-rail-prev]');
    const next = wrap.querySelector('[data-rail-next]');
    const bar = wrap.querySelector('.sb-rail-bar i');
    const step = () => (rail.querySelector('li')?.getBoundingClientRect().width || 300) + 14;
    const sync = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const p = max > 0 ? rail.scrollLeft / max : 0;
      const w = max > 0 ? rail.clientWidth / rail.scrollWidth : 1;
      bar.style.width = `${w * 100}%`;
      bar.style.transform = `translateX(${p * (1 / w - 1) * 100}%)`;
      prev.disabled = rail.scrollLeft < 4;
      next.disabled = rail.scrollLeft > max - 4;
    };
    prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
    rail.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });

  /* ---------- 7) 모바일 PDP 카드 벽 ---------- */
  const wall = document.querySelector('[data-wall]');
  const wallCols = wall ? [...wall.children] : [];
  const wallUpdate = () => {
    if (!wall) return;
    const r = wall.getBoundingClientRect();
    if (!reduce && (r.bottom < 0 || r.top > window.innerHeight)) return;
    // 0: 무대가 화면 아래에서 들어올 때 → 1: 위로 다 나갈 때
    const p = reduce ? 0.5 : clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
    wallCols.forEach((col, i) => {
      const range = Math.max(0, col.offsetHeight - wall.clientHeight); // 빈 곳이 안 보이는 만큼만 이동
      col.style.transform = `translate3d(0, ${-(i % 2 ? 1 - p : p) * range}px, 0)`;
    });
  };

  /* 스크롤마다 갱신 */
  let ticking = false;
  const update = () => {
    ticking = false;
    archUpdate();
    wallUpdate();
    if (reduce) return;
    const vh = window.innerHeight;
    scrubs.forEach(({ el, words }) => {
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.6));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
