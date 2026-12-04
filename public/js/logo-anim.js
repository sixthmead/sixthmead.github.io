/* =========================================================
   헤더 로고 액션 v2 — Figma "Symbol Play"
   - 두 겹의 심벌: ATOMIK(시안 #1BD3E3) 위에 STUDIO(레드 #F41D07, multiply)
   - ① ATOMIK → ② 2초에 STUDIO 차례로 트랜스포머처럼 변신: 가운데 접힌 부품들이
        가로 슬라이드 → 90° 회전·확장 → 세로로 맞물려 철컥 잠김
        (겹치는 부분이 multiply 로 진하게 바뀜)
     ③ 마지막에 로고 전체가 살짝 "쿵"
   - 페이지 로드 시 1회 + 로고에 마우스를 올리면 다시 재생
   - 이전 버전(트랜스포머형 v1)은 _backup/logo-anim-v1-transformer/ 에 보관
   ========================================================= */
(function () {
  var SVG = '<svg viewBox="0 0 296 48" width="296" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Yi Jinkwang" style="isolation:isolate"><g class="logo-atomik"><g class="lt-a" data-l="A"><path d="M48 0L0 48H17.6L33.6 32V48H48V0Z" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/></g><g class="lt-a" data-l="T"><path d="M56 16H104V32H56V16Z" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/><path d="M72 0H88V48H72V0Z" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/></g><g class="lt-a" data-l="O"><path d="M136 0C122.744 0 112 10.744 112 24C112 37.256 122.744 48 136 48C149.256 48 160 37.256 160 24C160 10.744 149.256 0 136 0ZM136 40C127.164 40 120 32.836 120 24C120 15.164 127.164 8 136 8C144.836 8 152 15.164 152 24C152 32.836 144.836 40 136 40Z" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/><path d="M136 16C140.42 16 144 19.58 144 24C144 28.42 140.42 32 136 32C131.58 32 128 28.42 128 24C128 19.58 131.58 16 136 16Z" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/></g><g class="lt-a" data-l="M"><path d="M168 24H216V48H168V24Z" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/><path d="M192 24H168V0" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/><path d="M216 0V24H192" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/></g><g class="lt-a" data-l="I"><path d="M224 0H240V48H224V0Z" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/></g><g class="lt-a" data-l="K"><path d="M248 0H264V48H248V0Z" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/><path d="M264 24V0H288" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/><path d="M248 48V0L296 48" fill-rule="evenodd" clip-rule="evenodd" fill="#1BD3E3"/></g></g><g class="logo-studio" transform="translate(5.0235 0)" style="mix-blend-mode:multiply"><g class="lt-s" data-l="S"><path d="M27.1529 15.2236C28.9358 17.0064 30.3501 19.123 31.3149 21.4525C32.2798 23.7819 32.7765 26.2786 32.7765 28.8C32.7765 31.3214 32.2798 33.8181 31.3149 36.1475C30.3501 38.477 28.9358 40.5936 27.1529 42.3765C25.37 44.1593 23.2534 45.5736 20.924 46.5385C18.5945 47.5034 16.0978 48 13.5764 48C11.0551 48 8.55838 47.5034 6.22892 46.5385C3.89947 45.5736 1.78288 44.1593 0 42.3764L13.5765 28.8L27.1529 15.2236Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F41D07"/><path d="M36.7529 5.62355C34.97 3.84067 32.8534 2.42641 30.524 1.46152C28.1945 0.496624 25.6978 0 23.1765 0C20.6551 0 18.1584 0.496621 15.8289 1.46151C13.4995 2.4264 11.3829 3.84066 9.60001 5.62355C7.81712 7.40643 6.40286 9.52302 5.43797 11.8525C4.47308 14.1819 3.97646 16.6786 3.97646 19.2C3.97646 21.7214 4.47308 24.2181 5.43797 26.5475C6.40286 28.877 7.81712 30.9936 9.6 32.7764L23.1765 19.2L36.7529 5.62355Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F41D07"/></g><g class="lt-s" data-l="T"><path d="M42.9765 16H90.9765V32H42.9765V16Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F41D07"/><path d="M58.9765 0H74.9765V48H58.9765V0Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F41D07"/></g><g class="lt-s" data-l="U"><path d="M98.9765 0H146.976V24C146.976 37.256 136.232 48 122.976 48C109.72 48 98.9765 37.256 98.9765 24V0Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F41D07"/></g><g class="lt-s" data-l="D"><path d="M154.976 0H178.976C192.232 0 202.976 10.744 202.976 24C202.976 37.256 192.232 48 178.976 48H154.976V0Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F41D07"/></g><g class="lt-s" data-l="I"><path d="M210.976 0H226.976V48H210.976V0Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F41D07"/></g><g class="lt-s" data-l="O"><path d="M258.976 0C245.72 0 234.976 10.744 234.976 24C234.976 37.256 245.72 48 258.976 48C272.232 48 282.976 37.256 282.976 24C282.976 10.744 272.232 0 258.976 0ZM258.976 40C250.14 40 242.976 32.836 242.976 24C242.976 15.164 250.14 8 258.976 8C267.812 8 274.976 15.164 274.976 24C274.976 32.836 267.812 40 258.976 40Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F41D07"/><path d="M258.976 16C263.396 16 266.976 19.58 266.976 24C266.976 28.42 263.396 32 258.976 32C254.556 32 250.976 28.42 250.976 24C250.976 19.58 254.556 16 258.976 16Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F41D07"/></g></g></svg>';

  var img = document.querySelector('.logo img[src$="logo.svg"]');
  if (!img) return;

  var wrap = document.createElement('span');
  wrap.innerHTML = SVG;
  var svg = wrap.firstChild;
  img.replaceWith(svg);

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !svg.animate) return;

  var MECH = 'cubic-bezier(0.75, 0, 0.15, 1)';   // 빠르게 움직이고 딱 멈춤
  var SROT = [90, -90, 180, -180];                // 90° 단위로만 접혀 있음

  // 그룹 안 부품(path)을 준비: 가운데(코어)에 가까운 부품부터 순서 매김
  function parts(sel, cx) {
    var list = Array.prototype.slice.call(svg.querySelectorAll(sel + ' path')).map(function (p, i) {
      p.style.transformBox = 'fill-box';          // 각 부품 자기 중심 기준으로 회전·확대
      p.style.transformOrigin = 'center';
      var b = p.getBBox();
      var dx = cx - (b.x + b.width / 2);
      return { p: p, i: i, dx: dx, dist: Math.abs(dx) };
    });
    list.slice().sort(function (x, y) { return x.dist - y.dist; })
      .forEach(function (o, rank) { o.rank = rank; });
    return list;
  }
  var AP = parts('.lt-a', 148);   // ATOMIK 가로 가운데
  var SP = parts('.lt-s', 141.5);   // STUDIO 가로 가운데 (STUDIO 그룹 좌표)
  var running = false;

  function t(x, y, r, s) {
    return 'translate(' + x + 'px,' + y + 'px) rotate(' + r + 'deg) scale(' + s + ')';
  }

  // 트랜스포머 변신: 가운데 접혀 층층이 쌓인 부품들이
  // 가로 슬라이드 → 90° 회전·확장 → 세로로 맞물려 철컥 잠김 (코어에 가까운 부품부터)
  // 가장 늦게 끝나는 애니메이션을 돌려줌
  // dur: 부품 하나의 변신 시간, gap: 부품 사이 시작 간격 (ms)
  function transform(list, start, dur, gap) {
    var maxDelay = -1, last;
    list.forEach(function (o) {
      var sy = ((o.rank % 2) ? 1 : -1) * (6 + (o.rank % 4) * 7);
      var r0 = SROT[(o.i + o.rank) % SROT.length];
      var dx = o.dx;
      var kick = dx === 0 ? 0 : -Math.sign(dx) * 3;
      var delay = start + o.rank * gap;
      var anim = o.p.animate([
        { offset: 0,    transform: t(dx, sy, r0, 0.2),  opacity: 0, easing: MECH },
        { offset: 0.1,  transform: t(dx, sy, r0, 0.5),  opacity: 1, easing: 'linear' },
        { offset: 0.16, transform: t(dx, sy, r0, 0.5),  opacity: 1, easing: MECH },
        { offset: 0.4,  transform: t(0, sy, r0, 0.5),   opacity: 1, easing: 'linear' },
        { offset: 0.46, transform: t(0, sy, r0, 0.5),   opacity: 1, easing: MECH },
        { offset: 0.66, transform: t(0, sy, 0, 1),      opacity: 1, easing: 'linear' },
        { offset: 0.71, transform: t(0, sy, 0, 1),      opacity: 1, easing: MECH },
        { offset: 0.86, transform: t(kick, 0, 0, 1.05), opacity: 1, easing: 'ease-out' },
        { offset: 0.93, transform: t(-kick / 3, 0, 0, 0.98), opacity: 1, easing: 'ease-in-out' },
        { offset: 1,    transform: t(0, 0, 0, 1),       opacity: 1 }
      ], { duration: dur, delay: delay, fill: 'backwards' });
      if (delay > maxDelay) { maxDelay = delay; last = anim; }
    });
    return last;
  }

  function play() {
    if (running) return;
    running = true;

    // ① ATOMIK 변신 → ② 2초에 STUDIO 등장, 빠르게 변신해 3.5초에 끝남
    //    (STUDIO 는 기다리는 동안 첫 장면=투명 상태로 숨어 있음)
    transform(AP, 0, 1900, 45);
    var last = transform(SP, 2000, 1500 - (SP.length - 1) * 30, 30);   // 시작+간격+변신 = 3.5초

    // ③ 다 맞물리면 전체가 살짝 "쿵"
    last.onfinish = function () {
      svg.animate([
        { transform: 'translateY(0)' },
        { transform: 'translateY(1.5px)', offset: 0.35 },
        { transform: 'translateY(0)' }
      ], { duration: 220, easing: 'ease-out' });
      running = false;
    };
  }

  play();
  svg.closest('.logo').addEventListener('mouseenter', play);
})();
