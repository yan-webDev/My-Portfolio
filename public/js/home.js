/* =========================================================
   HOME PAGE EFFECTS  (public/js/home.js)
   loader counter, typed announcement, project reveal, word split,
   hero tilt, divider line
   ========================================================= */
(function () {
    'use strict';
    var d = document.documentElement;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* clean up the old "pause motion" setting from earlier versions */
    try { localStorage.removeItem('ypoMotion'); localStorage.removeItem('ypoMotion2'); } catch (e) {}

    /* ---------- 1. Loader: counts 0 to 100, then wipes away and the hero pops in ---------- */
    var loader = document.getElementById('loader');
    function finishLoader() {
        if (d.classList.contains('go')) return;
        if (loader) {
            loader.classList.add('done');
            setTimeout(function () { if (loader && loader.parentNode) loader.parentNode.removeChild(loader); }, 1000);
        }
        d.classList.add('go');
    }
    if (loader && !d.classList.contains('no-loader')) {
        var num = document.getElementById('loaderNum'), bar = document.getElementById('loaderBar');
        var start = null, total = 1900;
        (function tick(ts) {
            if (d.classList.contains('go')) return;
            if (start === null) start = ts;
            var p = Math.min((ts - start) / total, 1);
            var eased = 1 - Math.pow(1 - p, 2.2);
            var v = Math.round(eased * 100);
            num.textContent = v; bar.style.width = v + '%';
            if (p < 1) requestAnimationFrame(tick); else setTimeout(finishLoader, 250);
        })(performance.now());
        document.getElementById('loaderSkip').addEventListener('click', finishLoader);
    } else {
        d.classList.add('go');
    }

    /* ---------- 2. Split project titles into words (slide up one by one) ---------- */
    document.querySelectorAll('[data-split]').forEach(function (el) {
        var words = el.textContent.trim().split(/\s+/);
        el.setAttribute('aria-label', el.textContent.trim());
        el.innerHTML = words.map(function (w, i) {
            return '<span class="w" aria-hidden="true"><span class="wi" style="--w:' + i + '">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span></span>';
        }).join(' ');
    });

    /* ---------- 3. Reveal each project row when it scrolls into view ---------- */
    var rows = document.querySelectorAll('.pj');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting && e.intersectionRatio >= 0.25) e.target.classList.add('in');
                else if (!e.isIntersecting) e.target.classList.remove('in');   /* fully out of view: reset so it replays */
            });
        }, { threshold: [0, 0.25] });
        rows.forEach(function (r) { io.observe(r); });
    } else {
        rows.forEach(function (r) { r.classList.add('in'); });
    }

    /* ---------- 3b. Announcement: the warning types itself out when it scrolls into view ---------- */
    var wH = document.getElementById('warnH'), wP = document.getElementById('warnP');
    function typeInto(el, text, speed, done) {
        el.innerHTML = '<span class="tv"></span><span class="tcaret"></span><span class="th"></span>';
        var tv = el.firstChild, caret = tv.nextSibling, th = el.lastChild, i = 0;
        th.textContent = text;
        (function step() {
            i++;
            tv.textContent = text.slice(0, i); th.textContent = text.slice(i);
            if (i < text.length) { setTimeout(step, speed); }
            else { if (done) { caret.parentNode.removeChild(caret); done(); } else { setTimeout(function () { if (caret.parentNode) caret.parentNode.removeChild(caret); }, 2500); } }
        })();
    }
    if (wH && wP && !reduce && 'IntersectionObserver' in window) {
        var tH = wH.getAttribute('data-type'), tP = wP.getAttribute('data-type');
        wH.setAttribute('aria-label', tH); wP.setAttribute('aria-label', tP);
        wH.innerHTML = '<span class="th" aria-hidden="true"></span>'; wH.firstChild.textContent = tH;     /* hidden, keeps the space */
        wP.innerHTML = '<span class="th" aria-hidden="true"></span>'; wP.firstChild.textContent = tP;
        var tio = new IntersectionObserver(function (entries) {
            if (!entries[0].isIntersecting) return;
            tio.disconnect();
            typeInto(wH, tH, 55, function () { setTimeout(function () { typeInto(wP, tP, 24); }, 250); });
        }, { threshold: 0.45 });
        tio.observe(document.querySelector('.warn-in'));
    }

    /* ---------- 4. Hero 3D scene follows the mouse (smoothly) ---------- */
    var s3 = document.getElementById('scene3d');
    if (s3 && finePointer && !reduce) {
        var trx = 0, try_ = 0, crx = 0, cry = 0;
        window.addEventListener('mousemove', function (e) {
            trx = -((e.clientY / window.innerHeight) - .5) * 26;
            try_ = ((e.clientX / window.innerWidth) - .5) * 34;
        }, { passive: true });
        (function loop() {
            crx += (trx - crx) * .06; cry += (try_ - cry) * .06;
            s3.style.setProperty('--rx', crx.toFixed(2) + 'deg');
            s3.style.setProperty('--ry', cry.toFixed(2) + 'deg');
            requestAnimationFrame(loop);
        })();
    }

    /* ---------- 4b. Project photos tilt toward the mouse, with a glare ---------- */
    if (finePointer && !reduce) {
        document.querySelectorAll('.pj-media').forEach(function (el) {
            el.addEventListener('mousemove', function (e) {
                var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                el.style.transform = 'perspective(900px) rotateY(' + ((x - .5) * 10) + 'deg) rotateX(' + (-(y - .5) * 10) + 'deg) scale(1.02)';
                el.style.setProperty('--mx', (x * 100) + '%'); el.style.setProperty('--my', (y * 100) + '%');
            });
            el.addEventListener('mouseleave', function () { el.style.transform = ''; });
        });
    }

    /* ---------- 4c. Divider line draws itself (and replays) when it scrolls into view ---------- */
    var dv = document.getElementById('divider');
    if (dv && 'IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            entries.forEach(function (e) { e.target.classList.toggle('in', e.isIntersecting); });
        }, { threshold: 0.6 }).observe(dv);
    } else if (dv) { dv.classList.add('in'); }

    /* ---------- 4d. Contact card: light follows the mouse ---------- */
    var cta = document.getElementById('cta2');
    if (cta && finePointer && !reduce) {
        cta.addEventListener('mousemove', function (e) {
            var r = cta.getBoundingClientRect();
            cta.style.setProperty('--sx', (e.clientX - r.left) + 'px'); cta.style.setProperty('--sy', (e.clientY - r.top) + 'px');
        });
    }
})();