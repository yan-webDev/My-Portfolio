/* =========================================================
   LANGUAGES 3D SECTION  (public/js/lang3d.js)
   Plays by itself: the camera flies forward through the room
   on a timer (no scrolling needed), then starts again.
   Hover a panel to pause it.
   ========================================================= */
(function () {
    'use strict';
    var sec = document.getElementById('languages');
    if (!sec || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var world = document.getElementById('l3World'), bar = document.getElementById('l3Bar');
    var titleEl = document.getElementById('l3Title'), obj = document.getElementById('l3Obj');
    var cards = Array.prototype.slice.call(sec.querySelectorAll('.l3-card'));
    var n = cards.length, GAP = 540, FIRST = 380, TITLE_Z = -1250;
    var CYCLE = 24000;                                   /* one full fly-through, in milliseconds */
    var mx = 0, my = 0, cmx = 0, cmy = 0, p = 0, t = 0, lastT = 0, visible = false, paused = false;

    /* a dark cover that fades in and out, so the restart is smooth */
    var stage = sec.querySelector('.l3-stage'), veil = document.createElement('div');
    veil.className = 'l3-veil'; veil.setAttribute('aria-hidden', 'true'); stage.appendChild(veil);

    /* hand-placed spots around the middle (x, y as share of screen; angles in degrees) */
    var spots = [
        { x: -.30, y: -.10, ry: 20, rx: 4, rz: -2 }, { x: .30, y: .06, ry: -22, rx: -5, rz: 2 },
        { x: -.24, y: .17, ry: 16, rx: 3, rz: 3 },  { x: .32, y: -.14, ry: -26, rx: 5, rz: -3 },
        { x: -.33, y: .03, ry: 24, rx: -4, rz: 2 },  { x: .26, y: .15, ry: -18, rx: 4, rz: -2 },
        { x: -.20, y: -.16, ry: 14, rx: 6, rz: -3 }, { x: .30, y: .02, ry: -24, rx: -3, rz: 3 }
    ];

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    function layout() {
        var w = window.innerWidth, h = window.innerHeight, narrow = w < 700;
        cards.forEach(function (c, i) {
            var last = i === n - 1, s = spots[i % spots.length];
            var x = last ? 0 : s.x * w * (narrow ? .45 : 1), y = last ? 0 : s.y * h;
            var z = -(FIRST + i * GAP);
            c.style.transform = 'translate(-50%,-50%) translate3d(' + x + 'px,' + y + 'px,' + z + 'px) rotateY(' + (last ? 0 : s.ry) + 'deg) rotateX(' + (last ? 0 : s.rx) + 'deg) rotateZ(' + (last ? 0 : s.rz) + 'deg)';
        });
        titleEl.style.transform = 'translate(-50%,-50%) translateZ(' + TITLE_Z + 'px)';
    }

    function render() {
        p = clamp(t / CYCLE, 0, 1);
        var fly = clamp(p / .9, 0, 1);                                    /* the last 10% the camera rests on the final panel */
        var shift = fly * (FIRST + (n - 1) * GAP);                        /* how far the camera has flown */
        cmx += (mx - cmx) * .08; cmy += (my - cmy) * .08;                 /* mouse makes the room tilt a little */
        world.style.transform = 'translateZ(' + shift + 'px) rotateY(' + (Math.sin(p * 6.2832) * 4 + cmx * 5) + 'deg) rotateX(' + (Math.cos(p * 6.2832) * 1.5 - cmy * 3) + 'deg)';

        var bob = Math.sin(p * 18) * 10;
        obj.style.transform = 'translate3d(0,' + bob + 'px,' + (-shift - 520) + 'px) rotateX(' + (-18 + Math.sin(p * 9) * 8) + 'deg) rotateY(' + (25 + p * 720) + 'deg)';

        var tRel = shift + TITLE_Z;                                       /* title fades once the camera reaches it */
        titleEl.style.opacity = (1 - clamp((tRel + 650) / 450, 0, 1)).toFixed(3);

        cards.forEach(function (c, i) {
            var rel = shift - (FIRST + i * GAP);                          /* card position in front of the camera (negative = ahead) */
            var fadeIn = clamp((rel + 1700) / 700, 0, 1);
            var fadeOut = 1 - clamp((rel + 120) / 300, 0, 1);
            if (i === n - 1) fadeOut = 1;
            var o = fadeIn * fadeOut;
            c.style.opacity = o.toFixed(3);
            c.style.pointerEvents = o > .6 ? 'auto' : 'none';
        });

        /* fade in at the start, fade out at the very end, then play again */
        var v = 1 - clamp(t / 700, 0, 1);
        if (t > CYCLE - 900) v = clamp((t - (CYCLE - 900)) / 900, 0, 1);
        veil.style.opacity = v.toFixed(3);
        if (bar) bar.style.width = (p * 100).toFixed(1) + '%';
    }

    function frame(now) {
        var dt = Math.min(50, now - (lastT || now)); lastT = now;
        if (visible && !paused) {
            t += dt;
            if (t >= CYCLE) t = 0;
        }
        if (visible) render();
        requestAnimationFrame(frame);
    }

    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) lastT = 0; }, { threshold: .15 }).observe(sec);
    } else { visible = true; }

    sec.addEventListener('mouseover', function (e) { if (e.target.closest && e.target.closest('.l3-card')) paused = true; });
    sec.addEventListener('mouseout', function (e) { if (e.target.closest && e.target.closest('.l3-card')) paused = false; });
    window.addEventListener('mousemove', function (e) {
        mx = (e.clientX / window.innerWidth) - .5; my = (e.clientY / window.innerHeight) - .5;
    }, { passive: true });
    window.addEventListener('resize', layout);
    layout(); render();
    requestAnimationFrame(frame);
})();
