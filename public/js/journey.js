/* =========================================================
   ABOUT PAGE: MILESTONES (public/js/journey.js)
   Part 1: the cards drop in one by one, then scrolling (and a slow drift) turns a tilted ring of them around the centre piece.
           The scene stays pinned, then scrolls up and away.
   Part 2: follows the orbit; the cards as side-by-side panels (picture left, text right)
           scrolling sideways, picture and text growing in as each panel arrives.
   ========================================================= */
(function () {
    'use strict';
    var fly = document.getElementById('journey'), show = document.getElementById('showcase');
    if (!fly && !show) return;
    var world = document.getElementById('flyWorld'), core = fly && fly.querySelector('.fly-core'), hint = document.getElementById('flyHint');
    var orbit = fly ? Array.prototype.slice.call(fly.querySelectorAll('.fc')) : [];
    var track = document.getElementById('showTrack'), slides = track ? Array.prototype.slice.call(track.querySelectorAll('.jc')) : [];
    var numEl = document.getElementById('showNum'), barEl = document.getElementById('showBar');
    var mq = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    var is3d = false, ticking = false, mx = 0, my = 0, cmx = 0, cmy = 0, drift = 0, looping = false, activeSlide = -1;
    var enter = 0, flyVisible = false, lastT = 0;   /* orbit plays by itself: cards drop in once it is on screen, then the ring keeps turning */
    if (fly && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { flyVisible = es[0].isIntersecting; }, { threshold: .2 }).observe(fly); else flyVisible = true;

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function openCard(c) {                  /* a Milestones card opens its own details page */
        var url = c.getAttribute('data-href');
        if (url) window.location.href = url;
    }

    /* ----- Part 2: panels side by side, scrolling sideways ----- */
    function slideDist() { return Math.max(0, track.scrollWidth - window.innerWidth); }
    function sizeShow() {
        if (!show || !track) return;
        if (false) show.style.setProperty('--sh', (window.innerHeight + slideDist() * 1.1) + 'px'); else show.style.removeProperty('--sh');
    }
    function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
    function layoutShow() {
        return;   /* the milestones path is plain, nothing slides sideways any more */
        var r = show.getBoundingClientRect(), vh = window.innerHeight, W = window.innerWidth;
        var total = Math.max(1, show.offsetHeight - vh), p = clamp(-r.top / total, 0, 1), dist = slideDist();
        track.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
        var hid = r.top > 0 ? clamp(r.top / vh, 0, 1) : 0;                   /* 1 = section still below the screen, 0 = reached the top */
        var best = 1e9, idx = 0;
        slides.forEach(function (s, i) {
            var d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - p * dist - W / 2);
            if (d < best) { best = d; idx = i; }
            var left = s.offsetLeft - p * dist;                              /* panel's left edge on screen */
            /* picture: grows while the panel travels from the right edge to about a third of the screen.
               text: grows steadily (no ease) over the whole trip until the panel settles, piece by piece (see the --t rules in the CSS) */
            var e = smooth((W * 1.02 - left) / (W * .75));
            var e2 = clamp((W * .98 - left) / (W * .86), 0, 1);
            e = Math.min(e, smooth((1 - hid - .35) / .65)); e2 = Math.min(e2, clamp((1 - hid - .55) / .45, 0, 1));   /* the first panel grows in as the section arrives */
            s.style.setProperty('--e', e.toFixed(3)); s.style.setProperty('--e2', e2.toFixed(3));
        });
        if (idx !== activeSlide) { activeSlide = idx; if (numEl) numEl.textContent = String(idx + 1).padStart(2, '0'); }
        if (barEl) barEl.style.width = (p * 100).toFixed(1) + '%';
    }
    slides.forEach(function (s) {
        s.addEventListener('click', function () { openCard(s); });
        s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(s); } });
    });

    /* clicking an orbit card jumps down to its panel */
    function toSlide(i) { if (slides[i]) openCard(slides[i]); }   /* an orbit card opens its details page directly */
    orbit.forEach(function (c, i) {
        c.addEventListener('click', function () { toSlide(i); });
    });

    /* ----- Part 1: orbit ----- */
    function layoutOrbit() {
        if (!fly || !is3d) return;
        var n = orbit.length, vh = window.innerHeight, W = window.innerWidth;
        var p = (drift / 360) % 1;                                           /* time only: no scrolling needed */
        var step = 360 / n, spin = -drift;                  /* scroll turns the ring, and it also drifts slowly by itself */
        var R = clamp(W * .26, 250, 420);
        var sz = [1, .88, 1.08, .94, 1.04, .9];
        var q = enter;                  /* 0 to 1 while the scene scrolls into view: the cards drop in one by one */
        if (core) core.style.transform = 'translateZ(' + (-R) + 'px)';
        orbit.forEach(function (c, i) {
            var deg = i * step + spin, phi = deg * Math.PI / 180, front = Math.cos(phi);
            var x = R * Math.sin(phi), z = R * front - R;
            var dn = 1 - smooth((q - .12 - i * .1) / .28);                    /* 1 = still above the screen, 0 = landed */
            var y = front * R * .46 - x * .42 + (i - (n - 1) / 2) * 26 + Math.sin(p * Math.PI * 6 + i * 1.3) * vh * .05 - dn * dn * vh * 1.15;   /* tilted ring: right side up, left side down; front cards pass below the cube and back cards above it, so the cube is never covered */
            c.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + (Math.sin(phi) * 28).toFixed(1) + 'deg) rotateZ(' + (-x * .012).toFixed(1) + 'deg) scale(' + sz[i % 6] + ')';
            c.style.opacity = ((.3 + .7 * (front + 1) / 2) * (1 - dn)).toFixed(3);
            c.style.filter = 'brightness(' + (.5 + .5 * (front + 1) / 2).toFixed(2) + ')';
            c.style.pointerEvents = (front > .3 && dn < .1) ? 'auto' : 'none';
        });
        if (hint) hint.style.opacity = p < .03 ? 1 : 0;
    }

    function layout() { ticking = false; layoutOrbit(); layoutShow(); }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(layout); } }

    function loop() {                       /* slow drift + gentle mouse look */
        if (!is3d) { looping = false; return; }
        var now = performance.now(), dt = Math.min(50, now - (lastT || now)); lastT = now;
        if (flyVisible && enter < 1) enter = Math.min(1, enter + dt / 1800);
        drift += .16;
        cmx += (mx - cmx) * .06; cmy += (my - cmy) * .06;
        if (world) { world.style.setProperty('--ry', (cmx * 5).toFixed(2) + 'deg'); world.style.setProperty('--rx', (-cmy * 3).toFixed(2) + 'deg'); }
        if (flyVisible) layoutOrbit();
        requestAnimationFrame(loop);
    }
    window.addEventListener('mousemove', function (e) { mx = e.clientX / window.innerWidth - .5; my = e.clientY / window.innerHeight - .5; }, { passive: true });

    function setMode() {
        is3d = mq.matches;
        if (fly) fly.classList.toggle('fly-3d', is3d);
        sizeShow();
        if (is3d) {
            layout();
            if (!looping) { looping = true; requestAnimationFrame(loop); }
        } else {
            orbit.forEach(function (c) { ['transform', 'opacity', 'filter', 'pointer-events'].forEach(function (k) { c.style.removeProperty(k); }); });
            if (track) track.style.removeProperty('transform');
            slides.forEach(function (s) { s.style.removeProperty('--e'); s.style.removeProperty('--e2'); });
        }
    }
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', function () { setMode(); request(); });
    window.addEventListener('load', function () { sizeShow(); request(); });
    if (mq.addEventListener) mq.addEventListener('change', setMode);
    setMode();
})();