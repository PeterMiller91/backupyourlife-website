<?php
/**
 * Vorlage für api/config.php (die echte Datei liegt nur auf dem Server und ist nicht im Repository).
 * Kopieren: cp api/config.example.php api/config.php – dann die Werte eintragen.
 * Niemals echte Schlüssel in dieses Beispiel oder ins Repository schreiben.
 */
return [
    // Leads (api/lead.php): monday.com ist Pflicht, dort werden alle Angaben gespeichert
    'monday_api_token'   => '',
    'monday_board_id'    => '',

    // Optional: kurze Meldung aufs Handy, ohne personenbezogene Daten
    'telegram_bot_token' => '',
    'telegram_chat_id'   => '',

    // Newsletter "Backup-Briefing" (api/newsletter.php)
    'brevo_api_key'            => '',   // Brevo → SMTP & API → API-Schlüssel
    'brevo_newsletter_list_id' => 0,    // ID der Liste "BYL Newsletter"
    'brevo_doi_template_id'    => 0,    // ID der Double-Opt-in-Vorlage (Tag "optin")
    'brevo_doi_redirect_url'   => 'https://backupyourlife.de/notfallordner.html?newsletter=bestaetigt',
    'brevo_freebie_list_ids'   => ['quiz' => 0, 'stresstest' => 0], // optional: eigene Listen, um Anmeldungen je Freebie zu zählen
];
