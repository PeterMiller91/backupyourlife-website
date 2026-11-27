// ==================== Conversion-Messung (datensparsam) ====================
// Übermittelt nur Ereignisnamen und den Ort des Buttons (z. B. "hero") –
// niemals Namen, E-Mail, Telefonnummer oder Antworten aus dem Backup-Check.
// Aktiv erst, wenn ein cookieloses Analytics-Tool eingebunden ist, z. B. Plausible
// (dann gibt es window.plausible). Ohne Tool passiert nichts außer einer lokalen Liste.
window.bylTrack = function (name, props) {
    try {
        (window.bylEvents = window.bylEvents || []).push({ name: name, props: props || {}, t: Date.now() });
        if (typeof window.plausible === 'function') window.plausible(name, props ? { props: props } : undefined);
    } catch (_) { /* Messung darf die Seite nie stören */ }
};

document.addEventListener('click', (e) => {
    const cta = e.target.closest('[data-quiz-open]');
    if (cta) window.bylTrack('CTA Klick', { ort: cta.dataset.cta || 'sonstige' });
});

// ==================== Hamburger Menu ====================
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', String(!isOpen));
        mobileMenu.hidden = isOpen;
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.setAttribute('aria-expanded', 'false');
            mobileMenu.hidden = true;
        });
    });

    // Close menu with Escape and return focus to the button
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.hidden) {
            hamburger.setAttribute('aria-expanded', 'false');
            mobileMenu.hidden = true;
            hamburger.focus();
        }
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
            hamburger.setAttribute('aria-expanded', 'false');
            mobileMenu.hidden = true;
        }
    });
}

// ==================== Smooth Scroll ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        const target = href !== '#' && document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            openAccordionItem(target);
        }
    });
});

// ==================== Scroll Animations ====================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.clipPath = 'inset(0 0% 0 0)';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.child-voice').forEach(el => {
    if (!el.classList.contains('hero-child-voice')) {
        el.style.clipPath = 'inset(0 100% 0 0)';
        el.style.transition = 'clip-path 0.6s cubic-bezier(.6,0,.2,1)';
        observer.observe(el);
    }
});

// ==================== Reduced Motion ====================
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
}

// ==================== Tabs (B-2a-B, Rechenbeispiele) ====================
// Jede .tabs-group schaltet nur ihre eigenen Pills und Panels um.
// Tastatur nach WAI-ARIA: Pfeiltasten wechseln, nur der aktive Tab ist per Tab erreichbar.
document.querySelectorAll('.tabs-group').forEach(group => {
    const pills = [...group.querySelectorAll('.tab-pill')];

    const select = (pill, focus) => {
        pills.forEach(p => {
            const on = p === pill;
            p.setAttribute('aria-selected', String(on));
            p.tabIndex = on ? 0 : -1;
            const panel = document.getElementById(p.getAttribute('aria-controls'));
            panel.setAttribute('aria-hidden', String(!on));
            panel.hidden = !on;
        });
        if (focus) pill.focus();
    };

    pills.forEach((pill, i) => {
        pill.addEventListener('click', () => select(pill));
        pill.addEventListener('keydown', e => {
            let next = null;
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = pills[(i + 1) % pills.length];
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = pills[(i - 1 + pills.length) % pills.length];
            if (e.key === 'Home') next = pills[0];
            if (e.key === 'End') next = pills[pills.length - 1];
            if (next) { e.preventDefault(); select(next, true); }
        });
    });

    select(pills.find(p => p.getAttribute('aria-selected') === 'true') || pills[0]);
});

// ==================== Info-Tooltips an den Backup-Karten ====================
// Öffnen per Hover, Fokus UND Antippen; schließen per Esc oder Klick daneben.
const infoWraps = [...document.querySelectorAll('.card-info-wrap')];
const closeAllTips = (except) => infoWraps.forEach(w => {
    if (w === except) return;
    w.classList.remove('is-open');
    w.querySelector('.card-info-btn').setAttribute('aria-expanded', 'false');
});

infoWraps.forEach(wrap => {
    const btn = wrap.querySelector('.card-info-btn');
    btn.addEventListener('click', e => {
        e.stopPropagation();
        const open = !wrap.classList.contains('is-open');
        closeAllTips(wrap);
        wrap.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
    });
});
document.addEventListener('click', e => { if (!e.target.closest('.card-info-wrap')) closeAllTips(); });
document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = infoWraps.find(w => w.classList.contains('is-open') || w.contains(document.activeElement));
    if (open) { closeAllTips(); open.classList.add('is-dismissed'); }
});
infoWraps.forEach(w => {
    w.addEventListener('mouseleave', () => w.classList.remove('is-dismissed'));
    w.addEventListener('focusout', () => w.classList.remove('is-dismissed'));
});

// ==================== Accordion (B-2e) ====================
// Sprunglinks auf eine FAQ (z. B. #daten) öffnen die Antwort direkt
function openAccordionItem(el) {
    if (!el || !el.classList || !el.classList.contains('accordion-item')) return;
    const trigger = el.querySelector('.accordion-trigger');
    if (trigger && trigger.getAttribute('aria-expanded') !== 'true') trigger.click();
}
document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', String(!isOpen));
        trigger.nextElementSibling.classList.toggle('open', !isOpen);
    });
});

// ==================== Notfallrechner ====================
// Rechnet nur im Browser – es wird nichts gespeichert oder gesendet.
const calcForm = document.getElementById('calc-form');

if (calcForm) {
    const num = id => Math.max(0, parseFloat(document.getElementById(id).value) || 0);
    const euro = n => n.toLocaleString('de-DE', { maximumFractionDigits: 0 }) + ' €';
    const amountEl = document.getElementById('calc-amount');
    const totalEl = document.getElementById('calc-total');

    const updateCalc = () => {
        const kosten = num('calc-kosten');
        if (!kosten) {
            amountEl.textContent = '–';
            amountEl.classList.remove('is-gap');
            totalEl.textContent = '';
            return;
        }
        const luecke = Math.max(0, kosten - num('calc-staat') - num('calc-vorhanden'));
        amountEl.textContent = luecke ? '−' + euro(luecke) : '0 €';
        amountEl.classList.toggle('is-gap', luecke > 0);

        const alter = num('calc-alter');
        if (luecke && alter >= 18 && alter < 67) {
            const jahre = 67 - alter;
            totalEl.textContent = `≈ ${euro(luecke * 12 * jahre)} bis 67 (${jahre} Jahre)`;
        } else if (!luecke) {
            totalEl.textContent = 'Nach dieser groben Rechnung ist keine Lücke offen.';
        } else {
            totalEl.textContent = '';
        }
    };

    calcForm.addEventListener('input', updateCalc);
    calcForm.addEventListener('submit', e => e.preventDefault());
}

// ==================== Sprungmenü: aktives Kapitel + Fortschritt ====================
const jumpNav = document.querySelector('.jump-nav');

if (jumpNav) {
    const headerWrap = document.querySelector('.header-wrapper');
    const tabs = [...jumpNav.querySelectorAll('.jump-tab')];
    const chapters = [...document.querySelectorAll('[data-chapter]')];
    const progress = jumpNav.querySelector('.jump-progress');
    const tabRow = jumpNav.querySelector('.jump-nav-inner');
    let current = null;

    // Sprungziele landen exakt unter dem klebenden Header + Tabs
    const setOffset = () => {
        document.documentElement.style.setProperty('--jump-offset', headerWrap.offsetHeight + 8 + 'px');
    };

    const setActive = (name) => {
        if (name === current) return;
        current = name;
        tabs.forEach(tab => {
            const on = tab.dataset.chapterLink === name;
            tab.setAttribute('aria-current', on ? 'true' : 'false');
            // Aktiven Tab auf schmalen Screens ins Bild schieben
            if (on && tabRow.scrollWidth > tabRow.clientWidth) {
                tabRow.scrollTo({ left: tab.offsetLeft - 16 });
            }
        });
    };

    let ticking = false;
    const update = () => {
        ticking = false;
        const line = headerWrap.offsetHeight + window.innerHeight * 0.25;
        let active = null;
        chapters.forEach(ch => {
            if (ch.getBoundingClientRect().top <= line) active = ch.dataset.chapter;
        });
        setActive(active);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', () => { setOffset(); update(); });
    setOffset();
    update();
}

// ==================== Mobile: Backup-Check-Leiste unten ====================
const stickyCta = document.getElementById('sticky-cta');

if (stickyCta) {
    const hero = document.querySelector('.hero');
    const stickyBtn = stickyCta.querySelector('button');
    const endZones = [...document.querySelectorAll('.cta-section, .footer')];
    const menu = document.getElementById('mobile-menu');
    let endVisible = false;

    // Leiste ausblenden, sobald der große CTA oder der Footer sichtbar ist
    const endObserver = new IntersectionObserver(entries => {
        entries.forEach(e => { e.target.dataset.inView = e.isIntersecting ? '1' : ''; });
        endVisible = endZones.some(z => z.dataset.inView === '1');
        refresh();
    });
    endZones.forEach(z => endObserver.observe(z));

    function refresh() {
        const pastHero = hero.getBoundingClientRect().bottom < 0;
        const blocked = endVisible || (menu && !menu.hidden);
        const show = pastHero && !blocked;
        stickyCta.classList.toggle('is-visible', show);
        stickyCta.setAttribute('aria-hidden', show ? 'false' : 'true');
        stickyBtn.tabIndex = show ? 0 : -1;
    }

    window.addEventListener('scroll', refresh, { passive: true });
    document.addEventListener('click', () => setTimeout(refresh, 0));
    refresh();
}

// ==================== Monat-für-Monat-Simulator ====================
// Zeigt, wie schnell das Ersparte bei 3.450 € Lücke pro Monat aufgebraucht ist.
// Rechnet nur im Browser – es wird nichts gespeichert oder gesendet.
(() => {
    const sim = document.getElementById('drain-sim');
    if (!sim) return;
    const GAP = 3450, MONTHS = 24, SCALE = 32 / 40000; // 40.000 € füllen die 32 % über der Nulllinie
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chart = document.getElementById('drain-chart');
    const sav = document.getElementById('drain-sav');
    const backupBtn = document.getElementById('drain-backup');
    const cal = document.getElementById('drain-cal');
    const monthEl = document.getElementById('drain-month');
    const balEl = document.getElementById('drain-bal');
    const msgEl = document.getElementById('drain-msg');
    const eur = v => Math.round(v).toLocaleString('de-DE') + ' €';

    chart.innerHTML = Array.from({ length: MONTHS }, () => '<div class="drain-bar"><i></i></div>').join('');
    const bars = [...chart.querySelectorAll('i')];
    let month = MONTHS, timer = 0, backup = false;

    function render() {
        const s = +sav.value, gap = backup ? 0 : GAP;
        document.getElementById('drain-sav-out').textContent = eur(s);
        bars.forEach((bar, i) => {
            const m = i + 1, v = s - gap * m;
            if (m > month) { bar.style.top = '32%'; bar.style.height = '0'; return; }
            bar.classList.toggle('is-neg', v < 0);
            bar.style.top = (v >= 0 ? 32 - v * SCALE : 32) + '%';
            bar.style.height = Math.max(Math.abs(v) * SCALE, 0.6) + '%';
        });
        const bal = s - gap * month;
        balEl.textContent = (bal < 0 ? '−' : '') + eur(Math.abs(bal));
        balEl.classList.toggle('is-neg', bal < 0);
        if (monthEl.textContent !== String(month)) {
            monthEl.textContent = month;
            cal.classList.remove('is-flip'); void cal.offsetWidth; cal.classList.add('is-flip');
        }
        const zero = Math.max(1, Math.ceil(s / GAP));
        msgEl.classList.toggle('is-ok', backup);
        const msg = backup ? '„Papa ist krank, aber wir bleiben in unserem Haus.“'
            : month >= zero ? `Nach ${zero} ${zero === 1 ? 'Monat' : 'Monaten'} ist das Ersparte weg. Danach fehlen jeden Monat 3.450 €.`
            : 'Noch reicht das Ersparte …';
        // Nur bei echter Änderung schreiben, sonst liest der Screenreader bei jedem Monat neu vor
        if (msgEl.textContent !== msg) msgEl.textContent = msg;
        const end = s - gap * MONTHS;
        chart.setAttribute('aria-label', backup
            ? `Mit Backup bleibt der Kontostand 24 Monate lang bei ${eur(s)}.`
            : `Ohne Backup sinkt der Kontostand von ${eur(s)} auf minus ${eur(Math.abs(end))} nach 24 Monaten.`);
    }

    // Automatisch (beim Reinscrollen) nur ohne „Bewegung reduzieren“.
    // Klickt jemand selbst auf „Nochmal abspielen“, laufen die Monate immer durch –
    // bei reduzierter Bewegung ohne Kalender- und Balken-Animation (siehe CSS).
    function play(byUser) {
        clearInterval(timer);
        const animate = byUser === true || !reduce;
        month = animate ? 0 : MONTHS;
        render();
        if (!animate) return;
        timer = setInterval(() => {
            month++;
            render();
            if (month >= MONTHS) clearInterval(timer);
        }, 260);
    }

    sav.addEventListener('input', render);
    document.getElementById('drain-play').addEventListener('click', () => play(true));
    backupBtn.addEventListener('click', () => {
        backup = !backup;
        backupBtn.setAttribute('aria-pressed', String(backup));
        render();
    });
    render();

    const drainObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { play(); drainObserver.disconnect(); }
    }, { threshold: 0.4 });
    drainObserver.observe(sim);
})();

// Beim Laden mit Anker (z. B. von einer Unterseite auf #daten) die Antwort öffnen
window.addEventListener('load', () => {
    if (location.hash.length > 1) openAccordionItem(document.getElementById(decodeURIComponent(location.hash.slice(1))));
});
