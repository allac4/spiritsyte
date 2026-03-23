(function () {
    'use strict';

    // ====== DATA ======
    var playerData = {
        magixx: {
            nick: 'magixx', name: 'Борис Воробьёв', role: 'Капитан / IGL', badge: 'Captain', badgeIcon: 'i-shield', image: 'img/magixx.webp',
            bio: '<p>Борис «magixx» Воробьёв — капитан и внутриигровой лидер (IGL) Team Spirit CS2. Принял бразды правления в 2025 году после ухода chopper.</p><p>magixx привнёс свежий стратегический подход, сочетая агрессивный стиль с глубоким пониманием тактики Counter-Strike 2.</p><p>Помимо лидерских качеств, остаётся одним из самых стабильных игроков Team Spirit.</p>',
            stats: [{ num: '1.15', label: 'Rating 3.0' }, { num: 'IGL', label: 'Роль' }, { num: '2019', label: 'В Spirit с' }]
        },
        donk: {
            nick: 'donk', name: 'Данил Крышковец', role: 'Rifler / Star Player', badge: 'Star Player', badgeIcon: 'i-star', image: 'img/donk.webp',
            bio: '<p>Данил «donk» Крышковец — главная звезда Team Spirit CS2 и один из самых талантливых игроков в истории Counter-Strike 2. MVP множества турниров.</p><p>Невероятная скорость реакции и рейтинг выше 1.30 на крупнейших турнирах делают donk кошмаром для соперников.</p><p>Эксперты называют donk будущим Counter-Strike — игроком нового поколения.</p>',
            stats: [{ num: '1.35', label: 'Rating 3.0' }, { num: 'Entry', label: 'Роль' }, { num: '2023', label: 'В Spirit с' }]
        },
        sh1ro: {
            nick: 'sh1ro', name: 'Дмитрий Соколов', role: 'AWPer', badge: 'Primary AWP', badgeIcon: 'i-target', image: 'img/sh1ro.webp',
            bio: '<p>Дмитрий «sh1ro» Соколов — элитный AWP-игрок Team Spirit CS2 и один из лучших снайперов в истории Counter-Strike.</p><p>Пришёл после Gambit/C9, где также завоевал Major. Прозвище «Ледяной» за хладнокровие.</p>',
            stats: [{ num: '1.22', label: 'Rating 3.0' }, { num: 'Sniper', label: 'Роль' }, { num: '2024', label: 'В Spirit с' }]
        },
        zont1x: {
            nick: 'zont1x', name: 'Мирослав Плахотя', role: 'Rifler / Support', badge: 'Rifler', badgeIcon: 'i-crosshair', image: 'img/zont1x.webp',
            bio: '<p>Мирослав «zont1x» Плахотя — надёжный райфлер и ключевой игрок поддержки Team Spirit CS2.</p><p>Контроль утилит, удержание позиций, клатчи в решающих раундах.</p>',
            stats: [{ num: '1.08', label: 'Rating 3.0' }, { num: 'Anchor', label: 'Роль' }, { num: '2025', label: 'В Spirit с' }]
        },
        tN1R: {
            nick: 'tN1R', name: 'Андрей Татаринович', role: 'Rifler / Entry', badge: 'New Talent', badgeIcon: 'i-flame', image: 'img/tN1R.webp',
            bio: '<p>Андрей «tN1R» Татаринович — молодой перспективный райфлер Team Spirit CS2, присоединившийся в 2025.</p><p>Агрессивный стиль, уверенные entry-фраги и огромный потенциал роста.</p>',
            stats: [{ num: '1.12', label: 'Rating 3.0' }, { num: 'Support', label: 'Роль' }, { num: '2025', label: 'В Spirit с' }]
        }
    };

    var trophyData = {
        'major-chengdu': {
            title: 'Perfect World Shanghai Major 2024', badge: 'CS2 Major Championship', badgeIcon: 'i-trophy',
            place: '1-е место — Чемпионы Major', location: 'Ченджу, Китай', dates: '1 — 15 декабря 2024',
            prize: '$1,250,000', teams: '24 команды', image: 'img/trophy-major.jpeg', year: '2024',
            desc: '<p>Perfect World Shanghai Major 2024 — первый Major-турнир по Counter-Strike 2 в Ченджу, Китай. Призовой фонд $1,250,000.</p><p>Team Spirit CS2 прошли все стадии, в гранд-финале одержав убедительную победу. MVP — donk.</p>',
            stats: [{ num: 'MVP', label: 'donk' }, { num: '16:2', label: 'Карт W/L' }, { num: '1.32', label: 'Rating donk' }]
        },
        'iem-katowice': {
            title: 'IEM Katowice 2024', badge: 'Intel Extreme Masters', badgeIcon: 'i-star',
            place: '1-е место', location: 'Катовице, Польша', dates: '31 янв — 11 фев 2024',
            prize: '$1,000,000', teams: '16 команд', image: 'img/trophy-katowice.jpg', year: '2024',
            desc: '<p>IEM Katowice — легендарный турнир по CS2 в Spodek Arena, Катовице. Team Spirit доминировали от начала до конца.</p><p>Отправная точка доминирования Spirit в 2024 году.</p>',
            stats: [{ num: 'MVP', label: 'sh1ro' }, { num: '12:3', label: 'Карт W/L' }, { num: '1.28', label: 'Rating sh1ro' }]
        },
        'blast-world-final': {
            title: 'BLAST World Final 2025', badge: 'BLAST Premier', badgeIcon: 'i-star',
            place: '1-е место', location: 'Абу-Даби, ОАЭ', dates: '12 — 16 ноября 2025',
            prize: '$1,000,000', teams: '8 команд', image: 'img/trophy-blast-wf.jpg', year: '2025',
            desc: '<p>BLAST World Final — главный турнир BLAST Premier по CS2. 8 лучших команд в Абу-Даби за $1,000,000.</p><p>Team Spirit завоевали титул, завершив феноменальный сезон 2025.</p>',
            stats: [{ num: 'MVP', label: 'donk' }, { num: '10:2', label: 'Карт W/L' }, { num: '$500K', label: 'Приз' }]
        },
        'iem-cologne': {
            title: 'IEM Cologne 2025', badge: 'Intel Extreme Masters', badgeIcon: 'i-star',
            place: '1-е место', location: 'Кёльн, Германия', dates: '14 — 27 июля 2025',
            prize: '$1,000,000', teams: '24 команды', image: 'img/trophy-cologne.png', year: '2025',
            desc: '<p>IEM Cologne — «Кафедральный собор Counter-Strike» в LANXESS Arena, Кёльн.</p><p>Spirit доминировали на каждом этапе, закрепив статус лидеров мировой сцены CS2.</p>',
            stats: [{ num: 'MVP', label: 'magixx' }, { num: '14:4', label: 'Карт W/L' }, { num: '1.25', label: 'Rating' }]
        },
        'blast-spring': {
            title: 'BLAST Spring Final 2024', badge: 'BLAST Premier', badgeIcon: 'i-star',
            place: '1-е место', location: 'Копенгаген, Дания', dates: '12 — 16 июня 2024',
            prize: '$500,000', teams: '8 команд', image: 'img/trophy-blast-spring.webp', year: '2024',
            desc: '<p>BLAST Spring Final 2024 — финал весеннего сезона BLAST Premier по CS2 в Копенгагене.</p><p>Team Spirit не проиграли ни одной серии. Третий крупный титул 2024 года.</p>',
            stats: [{ num: 'MVP', label: 'donk' }, { num: '8:1', label: 'Карт W/L' }, { num: '$250K', label: 'Приз' }]
        }
    };

    // ====== PROGRESS BAR ======
    var pb = document.getElementById('progressBar');
    window.addEventListener('scroll', function () {
        pb.style.width = (window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100) + '%';
    });

    // ====== HEADER SCROLL ======
    var header = document.getElementById('header');
    window.addEventListener('scroll', function () {
        header.classList.toggle('scrolled', window.scrollY > 60);
    });

    // ====== BURGER MENU ======
    var burger = document.getElementById('burger');
    var nav = document.getElementById('nav');
    burger.addEventListener('click', function () {
        var active = burger.classList.toggle('active');
        nav.classList.toggle('active');
        burger.setAttribute('aria-expanded', active);
    });
    document.querySelectorAll('[data-nav]').forEach(function (l) {
        l.addEventListener('click', function () {
            burger.classList.remove('active');
            nav.classList.remove('active');
            burger.setAttribute('aria-expanded', 'false');
        });
    });

    // ====== PARTICLES ======
    var c = document.getElementById('particles-canvas');
    var ctx = c.getContext('2d');
    var pts = [];
    var N = 50;

    function resize() { c.width = innerWidth; c.height = innerHeight; }
    resize();
    addEventListener('resize', resize);

    function Pt() { this.r(); }
    Pt.prototype.r = function () {
        this.x = Math.random() * c.width;
        this.y = Math.random() * c.height;
        this.s = Math.random() * 1.5 + .3;
        this.vx = (Math.random() - .5) * .3;
        this.vy = (Math.random() - .5) * .3;
        this.o = Math.random() * .4 + .05;
    };
    Pt.prototype.u = function () {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > c.width || this.y < 0 || this.y > c.height) this.r();
    };
    Pt.prototype.d = function () {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.s, 0, 6.28);
        ctx.fillStyle = 'rgba(255,255,255,' + this.o + ')';
        ctx.fill();
    };

    for (var i = 0; i < N; i++) pts.push(new Pt);

    (function loop() {
        ctx.clearRect(0, 0, c.width, c.height);
        for (var i = 0; i < pts.length; i++) {
            pts[i].u();
            pts[i].d();
            for (var j = i + 1; j < pts.length; j++) {
                var dx = pts[i].x - pts[j].x;
                var dy = pts[i].y - pts[j].y;
                var d = Math.sqrt(dx * dx + dy * dy);
                if (d < 110) {
                    ctx.beginPath();
                    ctx.moveTo(pts[i].x, pts[i].y);
                    ctx.lineTo(pts[j].x, pts[j].y);
                    ctx.strokeStyle = 'rgba(255,255,255,' + (0.04 * (1 - d / 110)) + ')';
                    ctx.lineWidth = .5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(loop);
    })();

    // ====== REVEAL ANIMATIONS ======
    var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                e.target.querySelectorAll('.char').forEach(function (ch, i) {
                    ch.style.transitionDelay = (i * .03) + 's';
                });
                if (e.target.hasAttribute('data-delay')) {
                    var el = e.target;
                    setTimeout(function () { el.removeAttribute('data-delay'); }, 1200);
                }
            }
        });
    }, { threshold: .12 });

    document.querySelectorAll('.reveal,.reveal-right,.split-title').forEach(function (el) {
        obs.observe(el);
    });

    // ====== SPLIT TITLE ======
    document.querySelectorAll('.split-title').forEach(function (t) {
        var html = t.innerHTML;
        var lines = html.split('<br>');
        t.innerHTML = '';
        lines.forEach(function (line) {
            line.trim().split(' ').forEach(function (w) {
                if (!w) return;
                var ws = document.createElement('span');
                ws.className = 'word';
                w.split('').forEach(function (ch) {
                    var cs = document.createElement('span');
                    cs.className = 'char';
                    cs.textContent = ch;
                    ws.appendChild(cs);
                });
                t.appendChild(ws);
            });
            t.appendChild(document.createElement('br'));
        });
    });

    // ====== COUNTER ANIMATION ======
    var cObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) {
                var el = e.target;
                var target = +el.dataset.count;
                var dur = 2200;
                var st = performance.now();
                (function tick(now) {
                    var p = Math.min((now - st) / dur, 1);
                    var v = 1 - Math.pow(1 - p, 3);
                    el.textContent = Math.floor(v * target);
                    if (p < 1) requestAnimationFrame(tick);
                    else el.textContent = target;
                })(st);
                cObs.unobserve(el);
            }
        });
    }, { threshold: .5 });

    document.querySelectorAll('[data-count]').forEach(function (el) {
        cObs.observe(el);
    });

    // ====== TILT CARDS ======
    document.querySelectorAll('.tilt-card').forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
            var r = card.getBoundingClientRect();
            card.style.transition = 'none';
            card.style.transform = 'perspective(800px) rotateX(' +
                ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -6 +
                'deg) rotateY(' +
                ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 6 +
                'deg) scale(1.015)';
        });
        card.addEventListener('mouseleave', function () {
            card.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // ====== MAGNETIC EFFECT ======
    document.querySelectorAll('.magnetic').forEach(function (b) {
        b.addEventListener('mousemove', function (e) {
            var r = b.getBoundingClientRect();
            b.style.transform = 'translate(' +
                (e.clientX - r.left - r.width / 2) * .25 + 'px,' +
                (e.clientY - r.top - r.height / 2) * .25 + 'px)';
        });
        b.addEventListener('mouseleave', function () {
            b.style.transform = 'translate(0,0)';
        });
    });

    // ====== LIGHTBOX ======
    var lb = document.getElementById('lightbox');
    var lbImg = document.getElementById('lightboxImg');
    var gItems = document.querySelectorAll('[data-lightbox]');
    var ci = 0;
    var srcs = [];

    gItems.forEach(function (item, idx) {
        srcs.push(item.querySelector('img').src);
        item.addEventListener('click', function () {
            ci = idx;
            lbImg.src = srcs[ci];
            lb.classList.add('active');
            lb.setAttribute('aria-hidden', 'false');
        });
    });

    document.querySelector('.lb-close').addEventListener('click', function () {
        lb.classList.remove('active');
        lb.setAttribute('aria-hidden', 'true');
    });
    document.querySelector('.lb-prev').addEventListener('click', function () {
        ci = (ci - 1 + srcs.length) % srcs.length;
        lbImg.src = srcs[ci];
    });
    document.querySelector('.lb-next').addEventListener('click', function () {
        ci = (ci + 1) % srcs.length;
        lbImg.src = srcs[ci];
    });
    lb.addEventListener('click', function (e) {
        if (e.target === lb) {
            lb.classList.remove('active');
            lb.setAttribute('aria-hidden', 'true');
        }
    });

    // ====== PLAYER MODAL ======
    var pm = document.getElementById('playerModal');
    var modalImg = document.getElementById('modalImg');
    var modalNick = document.getElementById('modalNick');
    var modalName = document.getElementById('modalName');
    var modalRole = document.getElementById('modalRole');
    var modalBio = document.getElementById('modalBio');
    var modalBadge = document.getElementById('modalBadge');
    var modalStats = document.getElementById('modalStats');

    document.querySelectorAll('.player-card[data-player]').forEach(function (card) {
        card.addEventListener('click', function () {
            var d = playerData[card.getAttribute('data-player')];
            if (!d) return;
            modalImg.src = d.image;
            modalImg.alt = d.nick + ' (' + d.name + ') — игрок Team Spirit CS2';
            modalNick.textContent = d.nick;
            modalName.textContent = d.name;
            modalRole.innerHTML = '<svg class="icon icon-sm icon-muted" aria-hidden="true"><use href="#i-crosshair"/></svg> ' + d.role;
            modalBadge.innerHTML = '<svg class="icon icon-sm" aria-hidden="true"><use href="#' + d.badgeIcon + '"/></svg> ' + d.badge;
            modalBio.innerHTML = d.bio;
            var h = '';
            d.stats.forEach(function (s) {
                h += '<div class="modal-stat"><div class="modal-stat-num">' + s.num + '</div><div class="modal-stat-label">' + s.label + '</div></div>';
            });
            modalStats.innerHTML = h;
            pm.classList.add('active');
            pm.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    document.querySelector('.modal-close').addEventListener('click', function () {
        pm.classList.remove('active');
        pm.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    });
    document.querySelector('.player-modal-overlay').addEventListener('click', function () {
        pm.classList.remove('active');
        pm.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    });

    // ====== TROPHY MODAL ======
    var tm = document.getElementById('trophyModal');

    document.querySelectorAll('.trophy-card[data-trophy]').forEach(function (card) {
        card.addEventListener('click', function () {
            var d = trophyData[card.getAttribute('data-trophy')];
            if (!d) return;
            document.getElementById('trophyModalImg').src = d.image;
            document.getElementById('trophyModalImg').alt = d.title + ' — трофей Team Spirit CS2';
            document.getElementById('trophyModalTitle').textContent = d.title;
            document.getElementById('trophyModalBadge').innerHTML = '<svg class="icon icon-sm" aria-hidden="true"><use href="#' + d.badgeIcon + '"/></svg> ' + d.badge;
            document.getElementById('trophyModalPlace').innerHTML = d.place;
            document.getElementById('trophyModalLocation').textContent = d.location;
            document.getElementById('trophyModalDates').textContent = d.dates;
            document.getElementById('trophyModalPrize').textContent = d.prize;
            document.getElementById('trophyModalTeams').textContent = d.teams;
            document.getElementById('trophyModalDesc').innerHTML = d.desc;
            document.getElementById('trophyModalYearBg').textContent = d.year;
            var h = '';
            d.stats.forEach(function (s) {
                h += '<div class="trophy-modal-stat"><div class="trophy-modal-stat-num">' + s.num + '</div><div class="trophy-modal-stat-label">' + s.label + '</div></div>';
            });
            document.getElementById('trophyModalStats').innerHTML = h;
            tm.classList.add('active');
            tm.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    document.querySelector('.trophy-modal-close').addEventListener('click', function () {
        tm.classList.remove('active');
        tm.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    });
    document.querySelector('.trophy-modal-overlay').addEventListener('click', function () {
        tm.classList.remove('active');
        tm.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    });

    // ====== ESCAPE KEY ======
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (tm.classList.contains('active')) {
                tm.classList.remove('active');
                tm.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
                return;
            }
            if (pm.classList.contains('active')) {
                pm.classList.remove('active');
                pm.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
                return;
            }
            if (lb.classList.contains('active')) {
                lb.classList.remove('active');
                lb.setAttribute('aria-hidden', 'true');
            }
        }
        if (lb.classList.contains('active')) {
            if (e.key === 'ArrowLeft') document.querySelector('.lb-prev').click();
            if (e.key === 'ArrowRight') document.querySelector('.lb-next').click();
        }
    });

    // ====== FAQ ACCORDION ======
    document.querySelectorAll('.faq-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var item = btn.parentElement;
            var ans = item.querySelector('.faq-answer');
            var active = item.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(function (fi) {
                fi.classList.remove('active');
                fi.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                fi.querySelector('.faq-answer').style.maxHeight = '0';
            });

            if (!active) {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
                ans.style.maxHeight = ans.scrollHeight + 'px';
            }
        });
    });

    // ====== TOAST NOTIFICATIONS ======
    function toast(msg, type) {
        var box = document.getElementById('toastContainer');
        var el = document.createElement('div');
        el.className = 'toast ' + (type || 'success');
        el.setAttribute('role', 'alert');
        el.innerHTML = '<svg class="icon icon-sm" style="stroke:currentColor" aria-hidden="true"><use href="#i-' +
            (type === 'error' ? 'x' : 'star') + '"/></svg><span>' + msg +
            '</span><button class="toast-close" aria-label="Закрыть уведомление"><svg class="icon icon-sm" style="stroke:currentColor" aria-hidden="true"><use href="#i-x"/></svg></button>';
        box.appendChild(el);
        setTimeout(function () { el.classList.add('show'); }, 50);
        el.querySelector('.toast-close').addEventListener('click', function () { kill(el); });
        setTimeout(function () { kill(el); }, 5000);
    }

    function kill(el) {
        el.classList.remove('show');
        setTimeout(function () { el.remove(); }, 500);
    }

    // ====== CONTACT FORM ======
    document.getElementById('contactForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = true;
        var n = document.getElementById('name');
        var em = document.getElementById('email');
        var m = document.getElementById('message');

        [n, em, m].forEach(function (f) {
            f.parentElement.classList.remove('error', 'success');
        });

        if (n.value.trim().length < 2) { n.parentElement.classList.add('error'); ok = false; }
        else n.parentElement.classList.add('success');

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) { em.parentElement.classList.add('error'); ok = false; }
        else em.parentElement.classList.add('success');

        if (m.value.trim().length < 10) { m.parentElement.classList.add('error'); ok = false; }
        else m.parentElement.classList.add('success');

        if (ok) {
            toast('Сообщение отправлено! Мы свяжемся с вами.', 'success');
            this.reset();
            var f = [n, em, m];
            setTimeout(function () {
                f.forEach(function (x) { x.parentElement.classList.remove('success'); });
            }, 2000);
        } else {
            toast('Пожалуйста, заполните все поля корректно', 'error');
        }
    });

    // ====== CLEAR FORM ERRORS ON INPUT ======
    document.querySelectorAll('.form-group input,.form-group textarea').forEach(function (f) {
        f.addEventListener('input', function () {
            f.parentElement.classList.remove('error');
        });
    });

    // ====== SMOOTH SCROLL ======
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            var t = document.querySelector(this.getAttribute('href'));
            if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // ====== HERO PARALLAX ======
    window.addEventListener('scroll', function () {
        var img = document.querySelector('.hero-bg img');
        if (img) img.style.transform = 'scale(1.1) translateY(' + window.scrollY * .25 + 'px)';
    });

    // ====== FORMER PLAYERS SLIDER ======
    (function () {
        var slider = document.getElementById('formerSlider');
        var prevBtn = document.getElementById('formerPrev');
        var nextBtn = document.getElementById('formerNext');
        var dotsContainer = document.getElementById('formerDots');

        if (!slider || !prevBtn || !nextBtn || !dotsContainer) return;

        var cards = slider.querySelectorAll('.former-card');
        var currentIndex = 0;
        var cardWidth = 0;
        var gap = 20;
        var visibleCards = 0;
        var maxIndex = 0;

        function calculateDimensions() {
            if (cards.length === 0) return;
            cardWidth = cards[0].offsetWidth;
            var wrapperWidth = slider.parentElement.offsetWidth;
            visibleCards = Math.floor((wrapperWidth + gap) / (cardWidth + gap));
            if (visibleCards < 1) visibleCards = 1;
            maxIndex = Math.max(0, cards.length - visibleCards);
            if (currentIndex > maxIndex) currentIndex = maxIndex;
        }

        function updateSlider() {
            var offset = currentIndex * (cardWidth + gap);
            slider.style.transform = 'translateX(-' + offset + 'px)';
            prevBtn.disabled = currentIndex <= 0;
            nextBtn.disabled = currentIndex >= maxIndex;
            updateDots();
        }

        function createDots() {
            dotsContainer.innerHTML = '';
            var totalDots = maxIndex + 1;
            if (totalDots <= 1) return;
            if (totalDots > 10) totalDots = 10;

            for (var i = 0; i < totalDots; i++) {
                var dot = document.createElement('button');
                dot.className = 'slider-dot' + (i === currentIndex ? ' active' : '');
                dot.setAttribute('aria-label', 'Перейти к группе ' + (i + 1));
                dot.dataset.index = i;
                dot.addEventListener('click', function () {
                    var targetIndex = parseInt(this.dataset.index);
                    var step = Math.floor(maxIndex / (totalDots - 1)) || 1;
                    currentIndex = Math.min(targetIndex * step, maxIndex);
                    updateSlider();
                });
                dotsContainer.appendChild(dot);
            }
        }

        function updateDots() {
            var dots = dotsContainer.querySelectorAll('.slider-dot');
            var totalDots = dots.length;
            if (totalDots === 0) return;

            var activeDotIndex = 0;
            if (maxIndex > 0) {
                activeDotIndex = Math.round((currentIndex / maxIndex) * (totalDots - 1));
            }

            dots.forEach(function (dot, i) {
                dot.classList.toggle('active', i === activeDotIndex);
            });
        }

        prevBtn.addEventListener('click', function () {
            if (currentIndex > 0) {
                currentIndex--;
                updateSlider();
            }
        });

        nextBtn.addEventListener('click', function () {
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateSlider();
            }
        });

        // Touch/swipe support
        var touchStartX = 0;
        var touchEndX = 0;
        var isDragging = false;

        slider.addEventListener('touchstart', function (e) {
            touchStartX = e.touches[0].clientX;
            isDragging = true;
        }, { passive: true });

        slider.addEventListener('touchmove', function (e) {
            if (!isDragging) return;
            touchEndX = e.touches[0].clientX;
        }, { passive: true });

        slider.addEventListener('touchend', function () {
            if (!isDragging) return;
            isDragging = false;
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0 && currentIndex < maxIndex) {
                    currentIndex++;
                } else if (diff < 0 && currentIndex > 0) {
                    currentIndex--;
                }
                updateSlider();
            }
        });

        // Mouse drag support
        var mouseStartX = 0;
        var mouseDown = false;

        slider.addEventListener('mousedown', function (e) {
            mouseStartX = e.clientX;
            mouseDown = true;
            slider.style.cursor = 'grabbing';
            e.preventDefault();
        });

        document.addEventListener('mousemove', function (e) {
            if (!mouseDown) return;
            touchEndX = e.clientX;
        });

        document.addEventListener('mouseup', function () {
            if (!mouseDown) return;
            mouseDown = false;
            slider.style.cursor = '';
            var diff = mouseStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0 && currentIndex < maxIndex) {
                    currentIndex++;
                } else if (diff < 0 && currentIndex > 0) {
                    currentIndex--;
                }
                updateSlider();
            }
        });

        // Initialize
        function init() {
            calculateDimensions();
            createDots();
            updateSlider();
        }

        init();
        window.addEventListener('resize', function () {
            calculateDimensions();
            createDots();
            updateSlider();
        });
    })();
})();