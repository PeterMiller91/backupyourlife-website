<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$cfg = require __DIR__ . '/config.php';

// Leads liegen ausschließlich in monday.com. Ohne diese Zugangsdaten darf nichts als "angekommen" gelten.
$mondayToken   = $cfg['monday_api_token'] ?? '';
$mondayBoardId = $cfg['monday_board_id']  ?? '';

if (!$mondayToken || !$mondayBoardId) {
    error_log('backupyourlife lead.php: monday.com-Zugangsdaten fehlen in api/config.php');
    fail(500, 'not_configured');
}

// ── Request Body lesen ────────────────────────────────────────────────────────
$body = json_decode(file_get_contents('php://input'), true);
if (!is_array($body)) {
    fail(400, 'bad_request');
}

$name    = field($body, 'name', 80);
$email   = field($body, 'email', 254);
$phone   = field($body, 'phone', 40);
$answers = is_array($body['answers'] ?? null) ? $body['answers'] : [];

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fail(422, 'invalid_contact');
}

// ── Folge-Nachricht nach dem Ergebnis: Termin gewählt oder Rückruf gewünscht ──
$type = $body['type'] ?? 'lead';
if ($type === 'termin' || $type === 'anruf') {
    $termin = field($body, 'termin', 80);
    if ($type === 'termin' && $termin === '') {
        fail(400, 'termin_missing');
    }
    $titel = $type === 'termin' ? "Termin: {$termin}" : 'Rückruf gewünscht';
    $lines = [
        $titel,
        "Name: {$name}",
        'Telefon: ' . ($phone ?: '–'),
        "E-Mail: {$email}",
        $type === 'termin' ? 'Zu dieser Zeit anrufen (20 Minuten).' : 'Bitte anrufen und einen Termin vereinbaren.',
    ];

    // An den bestehenden Lead hängen; ohne gültigen Verweis einen eigenen Eintrag anlegen
    $itemId = itemFromRef((string) ($body['ref'] ?? ''), $mondayToken);
    $saved  = $itemId !== '' && addUpdate($itemId, $lines, $mondayToken);
    if (!$saved) {
        $newId = createItem("{$titel} – {$name}", null, $mondayBoardId, $mondayToken);
        $saved = $newId !== '' && addUpdate($newId, $lines, $mondayToken);
    }
    if (!$saved) {
        fail(502, 'crm_error');
    }
    notify($type === 'termin' ? 'Neuer Termin gewählt, Details in monday.com' : 'Neuer Rückrufwunsch, Details in monday.com', $cfg);
    echo json_encode(['success' => true]);
    exit;
}

// ── Mappings ─────────────────────────────────────────────────────────────────
$kinderMap    = ['1' => '1 Kind', '2' => '2 Kinder', '3p' => '3+ Kinder', 'erwartet' => 'erwartet 1. Kind'];
$einkommenMap = ['u3k' => 'bis 3.000 €', '3-5k' => '3.000–5.000 €', '5-8k' => '5.000–8.000 €', 'ue8k' => 'über 8.000 €', 'keine' => 'keine Angabe'];
$buMap        = ['eigene' => 'eigene BU', 'ag' => 'nur über den Arbeitgeber', 'nein' => 'keine', 'weiss' => 'unklar'];
$jaNeinMap    = ['ja' => 'vorhanden', 'nein' => 'keine', 'weiss' => 'unklar'];

$pick    = fn(array $map, string $key): string => is_scalar($answers[$key] ?? null) ? ($map[(string) $answers[$key]] ?? '–') : '–';
$euro    = fn($v): string => number_format(is_numeric($v) ? max(0, min(100000, (float) $v)) : 0, 0, ',', '.') . ' €';
$buRente = $answers['bu_rente'] ?? null;

$lines = [
    'Kinder: ' . $pick($kinderMap, 'kinder'),
    'Einkommen: ' . $pick($einkommenMap, 'einkommen'),
    'Backup 1, BU: ' . $pick($buMap, 'bu'),
    'BU-Rente im Monat: ' . (is_numeric($buRente) ? $euro($buRente) : 'keine Angabe'),
    'Backup 2, Schwere Krankheiten: ' . $pick($jaNeinMap, 'sk'),
    'Backup 3, Lebensversicherung: ' . $pick($jaNeinMap, 'rl'),
    'Einkommenslücke im Monat (Schätzung): ' . $euro($body['luecke'] ?? 0),
    'Fehlende Backups: ' . (int) (is_numeric($body['gaps'] ?? null) ? $body['gaps'] : 0),
    'Unklar oder zu prüfen: ' . (int) (is_numeric($body['unklar'] ?? null) ? $body['unklar'] : 0),
];

// ── monday.com ────────────────────────────────────────────────────────────────
$columns = [
    'email'  => ['email' => $email, 'text' => $email],
    'status' => ['label' => 'Neuer Lead'],
    'text'   => implode("\n", $lines),
];
if ($phone !== '') {
    $columns['phone'] = ['phone' => $phone, 'countryShortName' => 'DE'];
}

$itemId = createItem($name, $columns, $mondayBoardId, $mondayToken);
if ($itemId === '') {
    // Passen die Spalten nicht zum Board, geht der Lead trotzdem nicht verloren: Eintrag ohne Spalten, Angaben als Update
    $itemId = createItem($name, null, $mondayBoardId, $mondayToken);
    $contact = ["E-Mail: {$email}", 'Telefon: ' . ($phone ?: '–')];
    if ($itemId === '' || !addUpdate($itemId, array_merge($contact, $lines), $mondayToken)) {
        fail(502, 'crm_error');
    }
}

notify('Neuer Check eingegangen, Details in monday.com', $cfg);
echo json_encode(['success' => true, 'ref' => makeRef($itemId, $mondayToken)]);

// ── Helper ────────────────────────────────────────────────────────────────────
function fail(int $status, string $error): void
{
    http_response_code($status);
    echo json_encode(['error' => $error]);
    exit;
}

function field(array $body, string $key, int $max): string
{
    $v = $body[$key] ?? '';
    $v = is_scalar($v) ? trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string) $v) ?? '') : '';
    return function_exists('mb_substr') ? mb_substr($v, 0, $max) : substr($v, 0, $max);
}

// Der Browser bekommt nur einen signierten Verweis, damit niemand fremde Einträge beschreiben kann
function makeRef(string $itemId, string $secret): string
{
    return $itemId . '.' . hash_hmac('sha256', 'lead-ref:' . $itemId, $secret);
}

function itemFromRef(string $ref, string $secret): string
{
    $itemId = explode('.', $ref)[0];
    return ctype_digit($itemId) && hash_equals(makeRef($itemId, $secret), $ref) ? $itemId : '';
}

function createItem(string $name, ?array $columns, $boardId, string $token): string
{
    $data = mondayCall(
        'mutation ($boardId: ID!, $itemName: String!, $cols: JSON) { create_item(board_id: $boardId, item_name: $itemName, column_values: $cols) { id } }',
        ['boardId' => (string) $boardId, 'itemName' => $name, 'cols' => $columns === null ? null : json_encode($columns)],
        $token
    );
    return (string) ($data['create_item']['id'] ?? '');
}

function addUpdate(string $itemId, array $lines, string $token): bool
{
    $html = implode('<br>', array_map(fn($l) => htmlspecialchars($l, ENT_QUOTES, 'UTF-8'), $lines));
    $data = mondayCall(
        'mutation ($itemId: ID!, $body: String!) { create_update(item_id: $itemId, body: $body) { id } }',
        ['itemId' => $itemId, 'body' => $html],
        $token
    );
    return isset($data['create_update']['id']);
}

function mondayCall(string $query, array $variables, string $token): array
{
    $res = curlPost('https://api.monday.com/v2', ['query' => $query, 'variables' => $variables], ['Authorization: ' . $token, 'API-Version: 2024-01']);
    if (!empty($res['errors']) || !empty($res['error_message']) || !isset($res['data'])) {
        // Nur Fehlercodes protokollieren, keine Angaben aus dem Check
        error_log('backupyourlife lead.php: monday.com-Fehler ' . ($res['error_code'] ?? $res['errors'][0]['extensions']['code'] ?? 'unbekannt'));
        return [];
    }
    return $res['data'];
}

// Telegram bekommt bewusst keine personenbezogenen Daten. Fällt es aus, ist der Lead trotzdem gespeichert.
function notify(string $text, array $cfg): void
{
    $token  = $cfg['telegram_bot_token'] ?? '';
    $chatId = $cfg['telegram_chat_id']   ?? '';
    if ($token && $chatId) {
        curlPost("https://api.telegram.org/bot{$token}/sendMessage", ['chat_id' => $chatId, 'text' => $text]);
    }
}

function curlPost(string $url, array $data, array $extraHeaders = []): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => json_encode($data),
        CURLOPT_HTTPHEADER     => array_merge(['Content-Type: application/json'], $extraHeaders),
        CURLOPT_TIMEOUT        => 10,
    ]);
    $result = curl_exec($ch);
    curl_close($ch);
    return json_decode($result ?: '{}', true) ?? [];
}
