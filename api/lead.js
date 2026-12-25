export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { name, email, phone, answers, luecke, gaps, unklar } = req.body || {};

    // Leads liegen ausschließlich in monday.com. Ohne Zugangsdaten darf nichts als "angekommen" gelten.
    const mondayToken   = process.env.MONDAY_API_TOKEN;
    const mondayBoardId = process.env.MONDAY_BOARD_ID;
    if (!mondayToken || !mondayBoardId) {
        console.error('MONDAY_API_TOKEN oder MONDAY_BOARD_ID fehlt');
        return res.status(500).json({ error: 'not_configured' });
    }
    if (!name || !email) return res.status(422).json({ error: 'invalid_contact' });

    const kinderMap    = { '1': '1 Kind', '2': '2 Kinder', '3p': '3+ Kinder', erwartet: 'erwartet 1. Kind' };
    const einkommenMap = { u3k: 'bis 3.000 €', '3-5k': '3.000–5.000 €', '5-8k': '5.000–8.000 €', ue8k: 'über 8.000 €', keine: 'keine Angabe' };
    const buMap        = { eigene: 'eigene BU', ag: 'nur über den Arbeitgeber', nein: 'keine', weiss: 'unklar' };
    const jaNeinMap    = { ja: 'vorhanden', nein: 'keine', weiss: 'unklar' };
    const euro         = (v) => (Number(v) || 0).toLocaleString('de-DE') + ' €';

    const notes = [
        `Kinder: ${kinderMap[answers?.kinder] || '–'}`,
        `Einkommen: ${einkommenMap[answers?.einkommen] || '–'}`,
        `Backup 1, BU: ${buMap[answers?.bu] || '–'}`,
        `BU-Rente im Monat: ${answers?.bu_rente ? euro(answers.bu_rente) : 'keine Angabe'}`,
        `Backup 2, Schwere Krankheiten: ${jaNeinMap[answers?.sk] || '–'}`,
        `Backup 3, Lebensversicherung: ${jaNeinMap[answers?.rl] || '–'}`,
        `Einkommenslücke im Monat (Schätzung): ${euro(luecke)}`,
        `Fehlende Backups: ${Number(gaps) || 0}`,
        `Unklar oder zu prüfen: ${Number(unklar) || 0}`,
    ].join('\n');

    // Column-IDs passen zum Monday-CRM-Standard-Template.
    // Falls abweichend: Board → Spalteneinstellungen → ID anpassen.
    const columnValues = JSON.stringify({
        email:  { email, text: email },
        ...(phone ? { phone: { phone, countryShortName: 'DE' } } : {}),
        status: { label: 'Neuer Lead' },
        text:   notes,
    });

    try {
        const mondayRes = await fetch('https://api.monday.com/v2', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': mondayToken, 'API-Version': '2024-01' },
            body: JSON.stringify({
                query: `mutation ($boardId: ID!, $itemName: String!, $cols: JSON!) {
                    create_item(board_id: $boardId, item_name: $itemName, column_values: $cols) { id }
                }`,
                variables: { boardId: mondayBoardId, itemName: name, cols: columnValues },
            }),
        });
        const data = await mondayRes.json();
        if (!data?.data?.create_item?.id) throw new Error('create_item fehlgeschlagen');
    } catch (err) {
        console.error('Monday error:', err.message);
        return res.status(502).json({ error: 'crm_error' });
    }

    // Telegram bekommt bewusst keine personenbezogenen Daten und ist nicht kritisch
    const token  = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (token && chatId) {
        try {
            await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: chatId, text: 'Neuer Check eingegangen, Details in monday.com' }),
            });
        } catch (_) { console.error('Telegram nicht erreichbar'); }
    }

    return res.status(200).json({ success: true });
}
