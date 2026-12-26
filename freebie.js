// ==================== Freebie-Seiten: Anmeldung und Übergabe des PDFs ====================
(() => {
    const $ = (id) => document.getElementById(id);
    const form = $('freebie-form');
    if (!form) return;
    const email = $('fb-email'), consent = $('fb-consent'), btn = $('fb-submit'), msg = $('fb-msg');
    const label = btn.textContent, started = Date.now();
    const track = (name) => { if (typeof window.plausible === 'function') window.plausible(name, { props: { freebie: form.dataset.freebie } }); };

    function showDone() {
        $('freebie-start').hidden = true;
        $('freebie-fertig').hidden = false;
        window.scrollTo(0, 0);
        $('freebie-fertig-titel').focus({ preventScroll: true });
    }
    function show(text, ok) {
        msg.textContent = text;
        msg.className = 'freebie-msg freebie-msg--' + (ok ? 'ok' : 'err');
    }

    // Rückkehr nach dem Bestätigungsklick in der Brevo-Mail
    if (new URLSearchParams(location.search).get('newsletter') === 'bestaetigt') showDone();
    $('freebie-download').addEventListener('click', () => track('Freebie geladen'));

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const value = email.value.trim();
        email.removeAttribute('aria-invalid');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            email.setAttribute('aria-invalid', 'true');
            show('Bitte prüfe deine E-Mail-Adresse. Sie braucht ein @ und eine Endung wie .de.', false);
            return email.focus();
        }
        if (!consent.checked) {
            show('Bitte setz noch das Häkchen. Ohne dein Ja darf ich dir nichts schicken.', false);
            return consent.focus();
        }
        btn.disabled = true;
        btn.textContent = 'Wird gesendet …';
        try {
            const res = await fetch('/api/newsletter.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: value, consent: true, freebie: form.dataset.freebie, website: $('fb-website').value, elapsed: Date.now() - started }),
            });
            const data = await res.json().catch(() => ({}));
            if (!data.success) throw new Error('api');
            track('Newsletter angemeldet');
            if (data.already) return showDone(); // Adresse ist schon bekannt, es kommt keine neue Bestätigungs-Mail
            form.reset();
            show('Fast geschafft: Tippe in der Mail von backupyourlife auf den Bestätigungslink. Danach öffnet sich dein Blatt. Nichts da? Schau auch im Spam-Ordner.', true);
        } catch (_) {
            show('Das hat leider nicht geklappt. Deine Adresse steht noch da, bitte versuch es gleich noch einmal.', false);
        } finally {
            btn.disabled = false;
            btn.textContent = label;
        }
    });
})();
