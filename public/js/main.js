// =====================================================
// Front-end effects
// =====================================================
(function () {
    const nav = document.getElementById('siteNav');
    const progress = document.getElementById('scrollProgress');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Navbar shadow + scroll progress bar
    function onScroll() {
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 12);
        if (progress) {
            const h = document.documentElement.scrollHeight - window.innerHeight;
            progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 2. Reveal on scroll (fade up) with optional stagger via data-delay
    document.querySelectorAll('.reveal').forEach(function (el) {
        if (el.dataset.delay) el.style.setProperty('--d', el.dataset.delay + 's');
    });
    const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
        });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

    // 3. Cursor-follow spotlight on cards
    document.querySelectorAll('.card-x').forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
    });

    // 4. 3D tilt on cards that have class "tilt"
    if (!reduce) {
        document.querySelectorAll('.tilt').forEach(function (card) {
            card.addEventListener('pointermove', function (e) {
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - 0.5;
                const y = (e.clientY - r.top) / r.height - 0.5;
                card.style.setProperty('--ry', (x * 10) + 'deg');
                card.style.setProperty('--rx', (-y * 10) + 'deg');
            });
            card.addEventListener('pointerleave', function () {
                card.style.setProperty('--rx', '0deg');
                card.style.setProperty('--ry', '0deg');
            });
        });
    }

    // 5. Typing effect for hero roles
    const typedEl = document.getElementById('typed');
    if (typedEl) {
        let roles = [];
        try { roles = JSON.parse(typedEl.dataset.roles || '[]'); } catch (e) { roles = []; }
        if (roles.length) {
            if (reduce) { typedEl.textContent = roles[0]; }
            else {
                let r = 0, i = 0, deleting = false;
                (function tick() {
                    const word = roles[r];
                    typedEl.textContent = word.slice(0, i);
                    let delay = deleting ? 45 : 85;
                    if (!deleting && i === word.length) { deleting = true; delay = 1600; }
                    else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
                    else { i += deleting ? -1 : 1; }
                    setTimeout(tick, delay);
                })();
            }
        }
    }

    // 6. Accordion (used on project write-ups)
    document.querySelectorAll('.acc-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const open = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', String(!open));
            btn.closest('.acc-item').classList.toggle('active', !open);
            document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('open', !open);
        });
    });

    // 7. Portfolio filter tabs (no page reload) + cards pop in one by one
    const tabs = document.querySelectorAll('.filter-tab');
    if (tabs.length) {
        const groups = document.querySelectorAll('.proj-section');

        function animateVisible() {
            let n = 0;
            groups.forEach(function (g) {
                if (g.classList.contains('is-hidden')) return;
                g.querySelectorAll('.proj-item').forEach(function (item) {
                    item.style.setProperty('--i', n++);
                    item.classList.remove('pop-in');
                    void item.offsetWidth;          // restart the animation
                    item.classList.add('pop-in');
                });
            });
        }

        function applyFilter(f, updateUrl) {
            tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.filter === f); });
            groups.forEach(function (g) { g.classList.toggle('is-hidden', f !== 'all' && g.dataset.group !== f); });
            animateVisible();
            if (updateUrl) history.replaceState(null, '', f === 'all' ? '/portfolio' : '/portfolio?cat=' + f);
        }

        tabs.forEach(function (t) {
            t.addEventListener('click', function (e) { e.preventDefault(); applyFilter(t.dataset.filter, true); });
        });
        animateVisible();
    }

    // 8. Project page: highlight the sidebar link of the section being read
    const sideLinks = document.querySelectorAll('.proj-side a[href^="#"]');
    if (sideLinks.length) {
        const map = new Map();
        sideLinks.forEach(function (a) {
            const sec = document.querySelector(a.getAttribute('href'));
            if (sec) map.set(sec, a);
        });
        const spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    sideLinks.forEach(function (l) { l.classList.remove('active'); });
                    map.get(e.target).classList.add('active');
                }
            });
        }, { rootMargin: '-35% 0px -60% 0px' });
        map.forEach(function (a, sec) { spy.observe(sec); });
    }

    // 9. About page: journey carousel (centre card + overlapping side cards, loops round)
    const stage = document.getElementById('exploreStage');
    if (stage) {
        const cards = Array.prototype.slice.call(stage.querySelectorAll('.car-card'));
        const dotsBox = document.getElementById('exploreDots');
        const n = cards.length;
        let cur = 0;

        const dots = cards.map(function (c, i) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'car-dot';
            b.setAttribute('aria-label', 'Show card ' + (i + 1));
            b.addEventListener('click', function () { go(i); });
            dotsBox.appendChild(b);
            return b;
        });

        function render() {
            cards.forEach(function (c, i) {
                const d = (i - cur + n) % n;
                c.classList.toggle('is-active', d === 0);
                c.classList.toggle('is-next', d === 1);
                c.classList.toggle('is-prev', d === n - 1 && n > 2);
                // only the centre card can be reached with the keyboard
                c.tabIndex = d === 0 ? 0 : -1;
            });
            dots.forEach(function (d, i) { d.classList.toggle('active', i === cur); });
        }
        function go(i) { cur = (i + n) % n; render(); }

        document.getElementById('carPrev').addEventListener('click', function () { go(cur - 1); });
        document.getElementById('carNext').addEventListener('click', function () { go(cur + 1); });

        // click a side card -> it comes to the centre; click the centre card -> its pop-up opens
        function openCard(c) {
            const m = document.querySelector(c.dataset.modal);
            if (m && window.bootstrap) bootstrap.Modal.getOrCreateInstance(m).show();
        }
        cards.forEach(function (c, i) {
            c.setAttribute('role', 'button');
            c.addEventListener('click', function () {
                if (c.classList.contains('is-active')) openCard(c); else go(i);
            });
            c.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (c.classList.contains('is-active')) openCard(c); else go(i); }
            });
        });

        // swipe on phones
        let startX = null;
        stage.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
        stage.addEventListener('touchend', function (e) {
            if (startX === null) return;
            const dx = e.changedTouches[0].clientX - startX;
            if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
            startX = null;
        });

        render();
    }
})();