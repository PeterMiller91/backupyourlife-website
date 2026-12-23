// 100 Reels für 100 Tage. Reihenfolge = Postingtag.
// Aufbau: [Serie, Titel, CTA, [[Szene, 'Text (*markiert*, k: = Kind spricht)', Optionen], …], Caption]
// CTA: check | ordner | teilen | speichern | folgen
(function (G) {
const N = 'Beispielwerte', R = [];
const r = (serie, titel, cta, beats, cap) => R.push({ day: R.length + 1, serie, titel, cta, beats, cap });

// ===== Woche 1 =====
r('Papa, warum?', 'Wer passt auf uns auf?', 'check', [
  ['paar', 'k:Papa, wer passt auf uns auf, wenn du krank bist?'],
  ['solo', 'Papa repariert Fahrräder, Betten und Tränen.', { icon: 'rad' }],
  ['hahn', 'Aber wenn er ausfällt, laufen eure Kosten *weiter*.', { zu: 1 }],
  ['schlucht', 'Was dann jeden Monat fehlt, heißt *Lücke*.'],
  ['schlucht', 'Und die kannst du *heute* schon schließen.', { brett: 1 }]],
  'Kinder stellen die besten Fragen. Diese hier hat eine Antwort in Euro.');
r('Papa-Irrtum', '„Der Staat zahlt dann schon“', 'check', [
  ['stempel', 'Ein *teurer* Irrtum vieler Väter:', { text: 'Der Staat zahlt|dann schon.' }],
  ['uhr', 'Die volle Rente gibt es erst unter *drei Stunden* Arbeit am Tag.', { std: 3, label: 'unter 3 Stunden am Tag' }],
  ['icons', 'Und zwar in *irgendeinem* Job. Nicht in deinem.', { list: [['koffer', 'Büro'], ['korb', 'Lager'], ['handy', 'Callcenter']] }],
  ['zahl', 'Nur weil dein Beruf nicht mehr geht, gibt es *null Euro*.', { v: '0 €', sub: 'für alle ab 2.1.1961 Geborenen', rot: 1 }]],
  'Volle Erwerbsminderungsrente gibt es in der Regel erst, wenn du weniger als 3 Stunden am Tag irgendeinen Job machen kannst (§ 43 SGB VI). Berufsschutz gibt es nur noch für vor dem 2.1.1961 Geborene (§ 240 SGB VI).');
r('Rechne mal', 'Wie lange reicht euer Erspartes?', 'check', [
  ['konto', 'Wie lange reichen *15.000 Euro*, wenn Papa ausfällt?', { von: 15000, minus: 3450, monate: .01, note: N }],
  ['balken', 'Netto 5.000 Euro. Vom Staat kommen vielleicht *1.550*.', { a: ['Netto', 5000], b: ['Staat', 1550], luecke: 1, note: N }],
  ['konto', 'Es fehlen 3.450 Euro. *Jeden* Monat.', { von: 15000, minus: 3450, note: N }],
  ['kalender', 'Im *fünften Monat* ist das Konto leer.', { n: 5, label: 'Monate', warn: 1, note: N }]],
  'Vereinfachtes Beispiel ohne Krankengeld, Zinsen und Wartezeiten. Deine echte Zahl steht in deiner Renteninformation.');
r('2-Minuten-Check', 'Findet deine Familie die Verträge?', 'ordner', [
  ['paar', 'Frag heute Abend deine Partnerin: *Wo* liegen unsere Verträge?', { b: 'mama', mb: 'staun' }],
  ['solo', 'Kommt jetzt ein *Schulterzucken*?', { who: 'mama', act: 'zuckt', denkt: 1, mood: 'neutral', talk: 0 }],
  ['ordner', 'Dann braucht ihr *einen* Ordner. Kontakte, Verträge, Konten, Vollmachten.'],
  ['haus', 'Einmal ausfüllen. Fester Platz. *Fertig*.', { icon: 'ordner' }]],
  'Eine Frage, zwei Minuten, viel Klarheit. Mach den Test heute Abend.');
r('Backup erklärt', 'Was ist eine BU?', 'speichern', [
  ['solo', '*BU* in 20 Sekunden erklärt.', { act: 'zeigt', icon: 'koffer' }],
  ['hahn', 'Dein Gehalt ist der Wasserhahn für die ganze Familie.', { }],
  ['hahn', 'Kannst du deinen Beruf nicht mehr ausüben, geht er *zu*.', { zu: 1 }],
  ['hahn', 'Die Berufsunfähigkeitsversicherung ist der *zweite Hahn*.', { label: 'BU' }],
  ['zahl', 'Sie zahlt jeden Monat eine *vereinbarte Rente*.', { v: '2.000 €', sub: 'pro Monat · Beispiel', icon: 'ok' }]],
  'Berufsunfähigkeitsversicherung = monatliche Rente, wenn du deinen Beruf dauerhaft nicht mehr ausüben kannst. Was genau versichert ist, regelt der Vertrag.');
r('Papa, warum?', 'Kann man dich auch reparieren?', 'folgen', [
  ['fahrrad', 'k:Papa, du kannst alles reparieren!'],
  ['paar', 'k:Kann man *dich* auch reparieren?', { ma: 'staun' }],
  ['solo', 'Äh. Meistens schon. Manchmal *dauert* es aber.', { act: 'zuckt', mood: 'neutral' }],
  ['icons', 'Dann braucht ihr Zeit, Ruhe. Und Geld, das *weiter* kommt.', { list: [['uhr', 'Zeit'], ['tasse', 'Ruhe'], ['euro', 'Geld']] }],
  ['held', 'Papa kann alles reparieren. Außer *sich selbst*.', { mood: 'froh' }]],
  'Papa kann alles reparieren. Außer sich selbst. Genau dafür gibt es ein Backup.');
r('Warum es uns gibt', 'Mit 33 kam die Diagnose', 'folgen', [
  ['weg', 'Daniel war *33*. Job, Familie, Pläne. Alles geregelt.', { marks: ['2022|Alles gut', '2024|Diagnose', '2026|Backup'] }],
  ['solo', 'Dann kam die Diagnose *Krebs*.', { mood: 'sorge', talk: 0 }],
  ['konto', 'Plötzlich zählte auch: Wie lange *reicht* das Geld?', { von: 12000, minus: 2000, note: 'Symbolbild' }],
  ['vertrag', 'Er lernte, was im *Kleingedruckten* steht.', { marke: 2 }],
  ['familie', 'Heute hilft er Familien, *vorher* Bescheid zu wissen.']],
  'Das ist der Grund, warum es backupyourlife gibt. Die ganze Geschichte steht auf der Website unter „Über mich“.');

// ===== Woche 2 =====
r('Papa, warum?', 'Was ist ein Backup?', 'check', [
  ['paar', 'k:Papa, was ist ein *Backup*?', { icon: 'handy' }],
  ['laden', 'Eine Kopie, falls etwas *kaputtgeht*.', { items: [['Fotos', 100], ['Chats', 100], ['Handy', 100]] }],
  ['paar', 'k:Und wo ist *dein* Backup?', { ma: 'staun' }],
  ['laden', 'Fotos gesichert. Chats gesichert. Einkommen: *null Prozent*.', { items: [['Fotos', 100], ['Chats', 100], ['Einkommen', 0]] }]],
  'Wir sichern 4.000 Urlaubsfotos. Und das Einkommen, das den Urlaub bezahlt?');
r('Papa-Irrtum', '„Ich hab doch die Firmen-BU“', 'check', [
  ['stempel', 'Diesen Satz sagen *viele* Väter:', { text: 'Ich hab doch|was über die Firma.', at: 1.2, s: 'REICHT DAS?' }],
  ['vertrag', 'Die Firmen-BU ist oft *gedeckelt*.', { titel: 'Firmen-BU', zeilen: ['Rente: 500 €', 'gilt: im Job', 'bis: ???'], marke: 1, note: N }],
  ['job', 'Und beim Jobwechsel kann der Schutz *enden*.'],
  ['liste', 'Frag deine Personalabteilung diese *drei* Dinge:', { items: [['?', 'Wie hoch ist die Rente?'], ['?', 'Bis zu welchem Alter?'], ['?', 'Was passiert beim Wechsel?']] }]],
  'Drei Fragen an die Personalabteilung: 1. Wie hoch ist die Rente? 2. Bis zu welchem Alter läuft sie? 3. Was passiert, wenn ich gehe?');
r('Rechne mal', 'Was ist dein Einkommen wert?', 'teilen', [
  ['waage', 'Was ist bei euch zu Hause am *wertvollsten*?', { l: ['auto', 'Auto'], r: ['haus', 'Haus'], tilt: 10 }],
  ['rechnung', 'Papa ist 36 und verdient 3.400 Euro netto.', { rows: [['Netto', 3400], ['× 12 Monate', 40800], ['× 31 Jahre', '= ???']], note: N }],
  ['zahl', 'Bis 67 sind das über *1,2 Millionen* Euro.', { v: '1,2 Mio. €', icon: 'papa' }],
  ['waage', 'Das Wertvollste zu Hause ist also: *Papa*.', { l: ['papa', 'Papa'], r: ['auto', 'Auto'], tilt: -13 }]],
  '3.400 € × 12 × 31 Jahre = 1.264.800 €. Ohne eine einzige Gehaltserhöhung. Rechne es mal mit deinen Zahlen.');
r('2-Minuten-Check', 'Der Brief von der Rente', 'speichern', [
  ['brief', 'Dieser Brief liegt bei dir. Vermutlich *ungelesen*.'],
  ['solo', 'Die *Renteninformation*. Sie kommt einmal im Jahr.', { icon: 'brief' }],
  ['brief', 'Such die Zeile: Rente wegen voller *Erwerbsminderung*.'],
  ['balken', 'Vergleiche die Zahl mit euren *Kosten*.', { a: ['Kosten', 3900], b: ['Brief', 1300], luecke: 1, note: N }]],
  'Die Renteninformation kommt jährlich, sobald du mindestens 27 bist und fünf Jahre eingezahlt hast. Nicht da? Du kannst sie bei der Deutschen Rentenversicherung anfordern.');
r('Backup erklärt', 'Was zahlt bei schwerer Krankheit?', 'folgen', [
  ['sofa', 'k:Wenn Papa krank ist, bleibt er bei *mir*.', { herz: 1 }],
  ['vs', 'Gesund werden *und* Geld verdienen? Beides gleichzeitig ist schwer.', { l: ['tasse', 'Gesund werden', 'v'], r: ['koffer', 'Arbeiten', 'x'] }],
  ['vertrag', 'Eine *Schwere-Krankheiten-Versicherung* zahlt bei versicherter Diagnose.', { titel: 'Backup Gesundheit', zeilen: ['Krebs', 'Herzinfarkt', 'Schlaganfall'] }],
  ['zahl', '*Einmal* eine feste Summe. Egal, ob du weiterarbeitest.', { v: '100.000 €', sub: 'einmalig · Beispiel' }]],
  'Welche Diagnosen versichert sind und ab welcher Schwere, steht im Vertrag. Genau da lohnt sich das Lesen.');
r('Papa, warum?', 'Warum gehst du arbeiten?', 'check', [
  ['paar', 'k:Papa, warum gehst du *immer* arbeiten?', { icon: 'koffer' }],
  ['malt', 'Damit wir ein Haus haben.', { label: 'unser Haus' }],
  ['icons', 'Und Nudeln. Und den Kindergarten. Und *Fußballschuhe*.', { list: [['korb', 'Nudeln'], ['kita', 'Kita'], ['herz', 'Fußball']] }],
  ['paar', 'k:Und wenn du *nicht* arbeiten kannst?', { ma: 'staun' }],
  ['solo', 'Gute Frage. Dafür hat Papa jetzt einen *Plan*.', { icon: 'ok', act: 'zeigt' }]],
  '„Papa geht arbeiten, damit wir ein Haus haben.“ Und was hält das Haus, wenn er es nicht kann?');
r('Papa-Alltag', 'Vollkasko fürs Auto', 'teilen', [
  ['vs', 'Auto: *Vollkasko*. Papa: äh …', { l: ['auto', 'Vollkasko', 'v'], r: ['papa', '???', 'x'] }],
  ['solo', 'Das Handy hat eine Hülle *und* Panzerglas.', { icon: 'handy' }],
  ['fahrrad', 'Das Fahrrad hat zwei *Schlösser*.', { kind: 0 }],
  ['solo', 'Und der, der alles bezahlt? Hat eine *Erkältung*.', { mood: 'sorge', icon: 'tasse' }],
  ['held', 'Zeit für ein Backup für *Papa*.', { fliegt: 1 }]],
  'Auto: Vollkasko. Handy: Panzerglas. Papa: „Wird schon.“ Markier einen, der das kennt.');

// ===== Woche 3 =====
r('Papa, warum?', 'Bleibt unser Haus unser Haus?', 'check', [
  ['haus', 'k:Papa, gehört das Haus *uns*?'],
  ['weg', 'Fast. Ein bisschen gehört noch der *Bank*.', { marks: ['Heute|Kredit', '10 J.', '20 J.', '30 J.|Unser!'] }],
  ['hahn', 'Und die Rate hängt an Papas *Gehalt*.', { eimer: 'Kredit', kosten: 0 }],
  ['haus', 'Zwei Backups sorgen dafür, dass es *euer Haus bleibt*.', { icon: 'schloss' }],
  ['paar', 'k:Dann darf ich die Wand anmalen?', { ma: 'staun', icon: 'stift' }]],
  '„Unser Haus bleibt unser Haus.“ BU für die laufende Rate, Risikoleben für die Restschuld.');
r('Papa-Irrtum', '„Meine Frau verdient ja auch“', 'check', [
  ['stempel', 'Klingt beruhigend. Rechne aber mal *nach*:', { text: 'Meine Partnerin|verdient ja auch.', at: 1.6, s: 'REICHT DAS?' }],
  ['balken', 'Eure Kosten: 3.900. Ihr Teilzeitgehalt: *1.200*.', { a: ['Kosten', 3900], b: ['Teilzeit', 1200], luecke: 1, note: N }],
  ['solo', 'Und wer holt dann die *Kinder* ab?', { who: 'mama', act: 'zuckt', denkt: 1, mood: 'sorge' }],
  ['paar', 'Rechnet es *zusammen* aus. Mit beiden Gehältern.', { b: 'mama', herz: 1 }]],
  'Zu zweit habt ihr eure Kosten besser im Blick. Der Check geht auch gemeinsam auf dem Sofa.');
r('Rechne mal', 'Alte BU, neues Leben', 'speichern', [
  ['vertrag', 'Deine BU ist von *2014*? Dann rechne kurz mit.', { titel: 'BU von 2014', zeilen: ['Single', 'Mietwohnung', 'Rente: 1.000 €'], note: N }],
  ['icons', 'Seitdem kamen Kind, Haus und *Kredit* dazu.', { list: [['kind', 'Kind'], ['haus', 'Haus'], ['euro', 'Kredit']] }],
  ['balken', 'Kosten heute: 3.900. BU von damals: *1.000*.', { a: ['Kosten heute', 3900], b: ['BU 2014', 1000], luecke: 1, note: N }],
  ['vertrag', 'Nicht kündigen! Erst prüfen, ob du *erhöhen* kannst.', { titel: 'Prüfen', zeilen: ['Erhöhen möglich?', 'Bis wann?', 'Um wie viel?'] }]],
  'Gute Verträge bleiben. Oft ist Ergänzen sinnvoller als Ersetzen. Bitte nie einen alten Vertrag kündigen, bevor ein neuer sicher steht.');
r('2-Minuten-Check', 'Vorsorgevollmacht', 'ordner', [
  ['paar', 'Darf deine Partnerin für dich *unterschreiben*?', { b: 'mama', icon: 'stift' }],
  ['stempel', 'Viele glauben: Klar, wir sind verheiratet.', { text: 'Verheiratet =|darf alles', at: 1.3 }],
  ['liste', 'Ohne Vollmacht darf sie *vieles* nicht entscheiden.', { items: [['x', 'Konto auf deinen Namen'], ['x', 'Verträge ändern'], ['x', 'Post von Behörden']] }],
  ['vertrag', 'Die Lösung heißt *Vorsorgevollmacht*.', { titel: 'Vorsorgevollmacht', zeilen: ['Wer?', 'Wofür?', 'Wo liegt sie?'] }]],
  'Für Gesundheitsfragen gibt es seit 2023 ein Notvertretungsrecht unter Ehepartnern, befristet auf sechs Monate (§ 1358 BGB). Für Konto und Verträge hilft es nicht. Keine Rechtsberatung.');
r('Backup erklärt', 'Was ist eine Risikoleben?', 'folgen', [
  ['solo', 'Ein *komischer* Name für etwas sehr Liebevolles.', { icon: 'herz' }],
  ['vertrag', 'Die *Risikolebensversicherung*.', { titel: 'Backup Familie', zeilen: ['Summe', 'Laufzeit', 'Wer bekommt es?'] }],
  ['haus', 'Stirbt Papa, bekommt die Familie *Geld*.', { leer: 1 }],
  ['haus', 'Damit der Kredit bezahlt ist und das Zuhause *bleibt*.', { leer: 1, label: 'bezahlt' }],
  ['weg', 'Sie läuft so lange wie *Kredit und Kinder* sie brauchen.', { marks: ['Heute', 'Kredit', 'Kinder groß'] }]],
  'Beispiel: 350.000 €, Laufzeit wie der Kredit. Summe und Laufzeit sollten zu Restschuld und Kindern passen.');
r('Papa, warum?', 'Sind Papas nie krank?', 'teilen', [
  ['paar', 'k:Ich dachte, Papas werden *nie* krank.'],
  ['held', 'Das dachte Papa auch. *Bis Dienstag*.', { mood: 'froh' }],
  ['sofa', '37,2 Grad. Er hat sein *Testament* gemacht.', { mood: 'sorge' }],
  ['sofa', 'k:Hier, Papa. Tee macht alles gut.', { herz: 1 }],
  ['solo', 'Für alles *andere* hat er jetzt ein Backup.', { icon: 'ok', act: 'zeigt' }]],
  '37,2 Grad und die Familie versammelt sich am Sofa. Wer kennt so einen Papa?');
r('Warum es uns gibt', 'Ein Nein reicht', 'check', [
  ['handy', 'Das Schlimmste an Versicherungen? Die *Anrufe danach*.', { m: 'anruf' }],
  ['liste', 'Hier gelten andere Regeln.', { items: [['v', 'Ein Nein reicht'], ['v', 'Kein Nachtelefonieren'], ['v', 'Kein Newsletter ohne Ja']] }],
  ['paar', 'Bist du gut abgesichert, hörst du genau *das*.', { b: 'max', icon: 'ok' }],
  ['solo', 'Auch wenn dann *niemand* etwas verdient.', { act: 'zuckt' }]],
  'Versprochen: Ein Nein ist ein Nein. Deine Handynummer ist im Check freiwillig.');

// ===== Woche 4 =====
r('Papa, warum?', 'Was ist eine Lücke?', 'check', [
  ['paar', 'k:Papa, du hast da eine *Lücke*!', { pb: 'zeigt' }],
  ['solo', 'Zahnlücke? Hattest *du* doch letzte Woche.', { act: 'denkt' }],
  ['schlucht', 'k:Nein! Beim *Geld*!', { v: 'Geld' }],
  ['balken', 'Stimmt. Das eine braucht ihr. Das andere *käme*.', { a: ['Braucht ihr', 3900], b: ['Käme', 3000], luecke: 1, note: N }],
  ['schlucht', 'Lücken kann man *schließen*. Beide.', { brett: 1 }]],
  'Zahnlücken schließen sich von allein. Die andere leider nicht.');
r('Papa-Irrtum', '„Ich sitz doch nur im Büro“', 'teilen', [
  ['stempel', 'Diesen Satz hört man in *vielen* Büros:', { text: 'Ich sitz doch nur|am Schreibtisch.', at: 1.4, s: 'NA UND?' }],
  ['icons', 'Rücken, Psyche, Herz. Die machen vor Büros *nicht halt*.', { list: [['pflaster', 'Rücken'], ['frage', 'Psyche'], ['herz', 'Herz']] }],
  ['solo', 'Und wer kaum noch *sitzen* kann, kann keinen Bürojob machen.', { mood: 'neutral', icon: 'koffer' }],
  ['vs', 'Es geht also nicht um Unfälle. Sondern um *Alltag*.', { l: ['pflaster', 'Unfall'], r: ['uhr', 'Alltag', 'v'] }]],
  'Eine BU ist nicht nur für Dachdecker. Auch Burnout, Rücken oder Herz können den Beruf stoppen.');
r('Rechne mal', 'Sechs Wochen, dann weniger', 'speichern', [
  ['kalender', 'Du bist krank. Wie lange kommt dein *volles Gehalt*?', { n: 6, label: 'Wochen', warn: 1 }],
  ['solo', 'In der Regel *sechs Wochen*. Dann übernimmt die Krankenkasse.', { icon: 'uhr' }],
  ['balken', 'Krankengeld ist aber *weniger*. Höchstens 90 Prozent vom Netto.', { a: ['Netto', 3400], b: ['höchstens', 3060], luecke: 1, note: 'Beispiel · davon gehen noch Beiträge ab' }],
  ['kalender', 'Und nach *78 Wochen* ist bei derselben Krankheit Schluss.', { n: 78, label: 'Wochen', warn: 1 }]],
  'Lohnfortzahlung: in der Regel 6 Wochen (§ 3 EFZG). Krankengeld: 70 % vom Brutto, höchstens 90 % vom Netto, maximal 78 Wochen in drei Jahren für dieselbe Krankheit (§§ 47, 48 SGB V). Gilt für gesetzlich Versicherte.');
r('2-Minuten-Check', 'Fünf Dinge für den Kühlschrank', 'ordner', [
  ['solo', 'Fünf Dinge, die deine Familie *sofort* finden sollte.', { act: 'zeigt', icon: 'ordner' }],
  ['liste', 'Zähl *mit*. Wie viele habt ihr griffbereit?', { items: [['?', 'Vertrauensperson'], ['?', 'Versicherungen'], ['?', 'Konten & Kredite'], ['?', 'Vollmachten'], ['?', 'Handy-Notfallzugang']] }],
  ['paar', 'Weniger als *drei*? Dann ist das euer Projekt für Sonntag.', { b: 'mama' }],
  ['ordner', 'Alles in *einen* Ordner. Eine Stunde, dann ist Ruhe.', { items: ['Kontakte', 'Policen', 'Konten', 'Vollmacht', 'Digitales'] }]],
  'Wie viele von fünf habt ihr? Schreib die Zahl in die Kommentare.');
r('Backup erklärt', 'Die drei Backups', 'check', [
  ['icons', 'Eine Familie braucht *drei* Backups. Welche hast du?', { list: [['euro', 'Einkommen'], ['pflaster', 'Gesundheit'], ['haus', 'Familie']] }],
  ['hahn', '*Eins:* Damit jeden Monat Geld kommt.', { label: 'BU' }],
  ['sofa', '*Zwei:* Damit du in Ruhe gesund wirst.', { herz: 1 }],
  ['haus', '*Drei:* Damit euer Zuhause euers bleibt.', { icon: 'schloss' }],
  ['liste', 'Nicht jeder braucht *alle*. Der Check zeigt, was fehlt.', { items: [['v', 'Einkommen'], ['?', 'Gesundheit'], ['?', 'Familie']] }]],
  'Einkommen, Gesundheit, Familie. Nicht jede Familie braucht alle drei Bausteine.');
r('Papa, warum?', 'Wie viel kostest du?', 'folgen', [
  ['paar', 'k:Papa, wie viel *kostest* du?', { ma: 'staun', icon: 'euro' }],
  ['solo', 'Ich? Ich bin *unbezahlbar*.', { act: 'jubel' }],
  ['paar', 'k:Mama sagt, du kostest *Nerven*.', { ma: 'neutral' }],
  ['rechnung', 'Papa bringt aber auch was: *Vorlesen, Trösten, Gehalt*.', { rows: [['Vorlesen', 'jeden Tag'], ['Trösten', 'immer'], ['Gehalt', 3400]], sum: ['Papa', 'unbezahlbar', 1], note: N }],
  ['held', 'Zwei davon kann man nicht ersetzen. *Eins schon*.', { kind: 1 }]],
  'Vorlesen und Trösten kann keiner ersetzen. Das Gehalt schon. Das ist die ganze Idee.');
r('Papa-Alltag', 'Der Bauplan vom Hochbett', 'teilen', [
  ['solo', 'Papa beim Hochbett: Anleitung? *Brauch ich nicht*.', { act: 'winkt' }],
  ['liste', 'Drei Stunden später.', { items: [['v', 'Bett steht'], ['x', 'gerade'], ['?', '7 Schrauben übrig']] }],
  ['paar', 'k:Papa, wofür sind *die* da?', { ma: 'sorge', icon: 'frage' }],
  ['vertrag', 'Mit Verträgen ist es *genauso*. Lesen, bevor was übrig bleibt.', { marke: 3 }]],
  'Sieben Schrauben übrig und das Bett steht trotzdem. Bei Verträgen lieber vorher lesen.');

// ===== Woche 5 =====
r('Papa, warum?', 'Baby kommt: was ändert sich?', 'check', [
  ['baby', 'k:Ab jetzt sind wir *vier*!'],
  ['icons', 'Neu sind: Kinderwagen, *Augenringe*, Verantwortung.', { list: [['kita', 'Spielzeug'], ['tasse', 'Kaffee'], ['herz', 'Alles']] }],
  ['vertrag', 'Alt sind: deine *Verträge*. Von vor dem Kind.', { titel: 'Vertrag', zeilen: ['Single', 'keine Kinder', '1.000 € Rente'], marke: 2, note: N }],
  ['kalender', 'Viele kannst du *jetzt* erhöhen. Ohne neue Gesundheitsfragen.', { n: 6, label: 'Monate', warn: 1 }]],
  'Viele BU-Verträge erlauben nach der Geburt eine Erhöhung ohne neue Gesundheitsfragen. Aber nur innerhalb einer Frist, oft 6 Monate. Schau in deinen Vertrag.');
r('Papa-Irrtum', '„Ich hab eine Unfallversicherung“', 'check', [
  ['stempel', 'Beruhigt viele. Deckt aber nur einen *Teil*.', { text: 'Ich hab doch eine|Unfallversicherung.', at: 1.5, s: 'NUR UNFALL' }],
  ['vs', 'Leiter runtergefallen? *Ja*. Burnout? *Nein*.', { l: ['pflaster', 'Unfall', 'v'], r: ['frage', 'Krankheit', 'x'] }],
  ['solo', 'Rücken, Krebs, Psyche sind Krankheiten. *Keine Unfälle*.', { mood: 'neutral', act: 'zeigt' }],
  ['hahn', 'Dein Einkommen sichert die *BU*. Bei Unfall und Krankheit.', { label: 'BU' }]],
  'Die Unfallversicherung hat ihren Platz. Aber sie ersetzt keine BU. Es gelten immer die Vertragsbedingungen.');
r('Rechne mal', 'Familie M. rechnet', 'check', [
  ['familie', 'Familie M. hat *zwei Kinder* und eine Frage.'],
  ['rechnung', 'Was kommt rein, wenn der Vater *ausfällt*?', { rows: [['Staat', 1300], ['BU über Firma', 500], ['Partnerin', 1200]], sum: ['Zusammen', 3000, 1], note: N }],
  ['balken', 'Sie brauchen 3.900. Da sind *3.000*.', { a: ['Brauchen', 3900], b: ['Haben', 3000], luecke: 1, note: N }],
  ['zahl', 'Es fehlen *900 Euro*. Jeden Monat.', { v: '900 €', sub: 'fehlen jeden Monat', rot: 1, note: N }],
  ['schlucht', 'Jetzt *wissen* sie es. Und können etwas tun.', { brett: 1 }]],
  'Familie M. ist erfunden, die Rechnung ist echt: 1.300 + 500 + 1.200 = 3.000 €. Kosten 3.900 €. Lücke 900 €.');
r('2-Minuten-Check', 'Wer kommt ins Handy?', 'ordner', [
  ['solo', 'Dein Handy kann alles. Außer *aufgehen*, wenn du nicht da bist.', { icon: 'handy' }],
  ['icons', 'Fotos, Mails, Banking. *Alles* hinter deinem Daumen.', { list: [['herz', 'Fotos'], ['brief', 'Mails'], ['euro', 'Banking']] }],
  ['liste', 'Richte heute einen *Notfallzugang* ein.', { items: [['v', 'Passwort-Manager'], ['v', 'Vertrauensperson wählen'], ['x', 'Passwörter auf Zettel']] }],
  ['paar', 'Und sag deiner Partnerin, *wo* sie ihn findet.', { b: 'mama', icon: 'schloss' }]],
  'Bitte keine Passwörter auf Zettel. Notiere nur, wo der Passwort-Manager ist und wer im Notfall Zugang bekommt.');
r('Backup erklärt', 'Makler oder Vertreter?', 'folgen', [
  ['vs', 'Makler oder Vertreter. Kennst du den *Unterschied*?', { l: ['max', 'Vertreter'], r: ['papa', 'Makler'] }],
  ['solo', 'Ein *Vertreter* arbeitet für die Versicherung.', { who: 'max', icon: 'koffer' }],
  ['solo', 'Ein *Makler* steht auf deiner Seite.', { icon: 'herz', act: 'zeigt' }],
  ['zahl', 'Deshalb kann er *150* Versicherer vergleichen.', { v: '150', sub: 'Versicherer im Vergleich' }],
  ['vertrag', 'Frag beim nächsten Termin einfach: Was *bist* du?', { titel: 'Erstinformation', zeilen: ['Makler?', 'Vertreter?', 'Wer bezahlt dich?'] }]],
  'Jeder Vermittler muss dir beim ersten Kontakt sagen, was er ist. Prüfen kannst du es im Vermittlerregister. Daniel Schultes ist Versicherungsmakler nach § 34d Abs. 1 GewO.');
r('Papa, warum?', 'Der Superheld ohne Umhang', 'teilen', [
  ['held', 'k:Mein Papa ist ein *Superheld*!', { fliegt: 1 }],
  ['icons', 'k:Er kann Spinnen fangen und *Pfannkuchen* werfen!', { list: [['korb', 'Einkaufen'], ['rad', 'Schrauben'], ['herz', 'Trösten']] }],
  ['solo', 'Seine Schwäche? *Arzttermine*.', { mood: 'sorge', act: 'zuckt' }],
  ['kalender', 'Verschoben seit *2023*.', { n: 3, label: 'Jahre', warn: 1 }],
  ['held', 'Auch Superhelden brauchen ein *Backup*.', { kind: 1 }]],
  'Jeder Superheld hat eine Schwäche. Bei Papas sind es Arzttermine. Markier deinen Helden.');
r('Warum es uns gibt', 'Was Daniel anders macht', 'check', [
  ['paar', 'Die meisten Gespräche beginnen mit einem *Produkt*.', { b: 'max', icon: 'koffer' }],
  ['liste', 'Hier beginnen sie mit dem, was *schon da* ist.', { items: [['v', 'Was hast du?'], ['v', 'Was brauchst du?'], ['v', 'Was fehlt wirklich?']] }],
  ['vertrag', 'Erst die *Bedingungen*. Dann der Beitrag.', { marke: 1, titel: 'Bedingungen' }],
  ['solo', 'Und manchmal ist die Antwort: Du brauchst *nichts Neues*.', { act: 'zuckt', icon: 'ok' }]],
  'Auch „Du brauchst nichts Neues“ ist ein gutes Ergebnis. Schwarz auf weiß.');

// ===== Woche 6 =====
r('Papa, warum?', 'Was macht ein Makler?', 'check', [
  ['paar', 'k:Papa, wer ist der Mann mit den *vielen Zetteln*?', { icon: 'brief' }],
  ['solo', 'Der hilft uns, die *richtigen* Zettel zu finden.', { icon: 'ordner' }],
  ['paar', 'k:Malt er auch *Bilder*?', { icon: 'stift' }],
  ['vertrag', 'Eins sogar. Ein Bild von unserer *Lücke*.', { titel: 'Lückenplan', zeilen: ['Einkommen', 'Gesundheit', 'Familie'], marke: 1 }],
  ['malt', 'k:Ich mal ihm eins *zurück*!', { label: 'für den Mann mit den Zetteln' }]],
  'Dein Familien-Lückenplan: eine Seite, deine Zahlen, kein Fachchinesisch.');
r('Papa-Irrtum', '„Die Risikoleben läuft ja“', 'check', [
  ['stempel', 'Läuft. Aber *passt* sie noch?', { text: 'Die Risikoleben|läuft ja.', at: 1.2, s: 'PASST SIE?' }],
  ['balken', 'Restschuld 320.000. Versichert sind *150.000*.', { a: ['Kredit', 320000], b: ['Versichert', 150000], luecke: 1, note: N }],
  ['solo', 'Der Vertrag war richtig. Für euer *altes* Leben.', { act: 'zuckt', icon: 'uhr' }],
  ['liste', 'Hol ihn raus und prüf *drei* Dinge.', { items: [['?', 'Summe deckt Kredit?'], ['?', 'Laufzeit lang genug?'], ['?', 'Wer bekommt das Geld?']] }]],
  'Drei Fragen an deinen Vertrag: Passt die Summe zur Restschuld? Reicht die Laufzeit? Steht die richtige Person drin?');
r('Rechne mal', '2.000 Euro in 20 Jahren', 'speichern', [
  ['zahl', '*2.000 Euro* Rente klingen heute gut.', { v: '2.000 €', sub: 'BU-Rente · Beispiel' }],
  ['weg', 'Aber was kaufst du davon in *20 Jahren*?', { marks: ['Heute', '10 Jahre', '20 Jahre'] }],
  ['balken', 'Bei zwei Prozent Inflation: Kram für *1.346* Euro.', { a: ['Heute', 2000], b: ['In 20 Jahren', 1346], luecke: 1, note: 'Rechenbeispiel: 2 % Inflation pro Jahr' }],
  ['vertrag', 'Such in deinem Vertrag das Wort *Dynamik*.', { titel: 'BU-Vertrag', zeilen: ['Rente', 'Dynamik', 'Laufzeit'], marke: 2 }]],
  'Dynamik = Beitrag und Rente steigen regelmäßig mit. 2.000 € sind bei 2 % Inflation in 20 Jahren noch rund 1.346 € wert.');
r('2-Minuten-Check', 'Zehn-Sekunden-Test', 'check', [
  ['uhr', 'Test: Wie hoch ist deine BU? Du hast *zehn Sekunden*.', { std: 4, label: '10 … 9 … 8 …' }],
  ['solo', 'Äh. Hatte ich da nicht mal was *unterschrieben*?', { act: 'denkt', denkt: 1, mood: 'neutral' }],
  ['paar', 'Keine Sorge. Das wissen die *wenigsten* auswendig.', { b: 'max' }],
  ['handy', 'Aber in fünf Minuten kannst du es *wissen*.', { m: 'check' }]],
  'Hand aufs Herz: Hättest du es gewusst? Schreib JA oder NEIN in die Kommentare.');
r('Backup erklärt', 'Anonym vorfragen', 'folgen', [
  ['solo', 'Rücken gehabt? Therapie gemacht? *Kein Grund* aufzugeben.', { icon: 'pflaster' }],
  ['stempel', 'Der Fehler: einfach irgendwo einen *Antrag* stellen.', { text: 'Antrag|einfach mal so', s: 'STOPP', at: 1.4 }],
  ['handy', 'Besser: erst *anonym* fragen. Ohne deinen Namen.', { m: 'text', zeilen: ['Vater, 36', 'Rücken 2021', 'Geht das?', 'Antwort folgt'] }],
  ['liste', 'Dann weißt du *vorher*, was geht.', { items: [['v', 'normal'], ['v', 'mit Zuschlag'], ['v', 'mit Ausschluss'], ['x', 'abgelehnt']] }]],
  'Eine anonyme Voranfrage bei mehreren Versicherern zeigt, was möglich ist, bevor dein Name irgendwo steht.');
r('Papa, warum?', 'Wer liest dann vor?', 'teilen', [
  ['paar', 'k:Papa, wer liest vor, wenn du *weg* bist?'],
  ['solo', 'Mama. Aber sie macht die *Stimmen* nicht.', { who: 'papa', act: 'zuckt' }],
  ['paar', 'k:Stimmt. Ihr Drache klingt wie *Oma*.', { a: 'mama', ma: 'staun' }],
  ['solo', 'Manches kann man nicht ersetzen. Den *Rest* schon.', { icon: 'herz' }],
  ['familie', 'Damit Mama Zeit zum *Üben* hat.', { hop: 1 }]],
  'Den Drachen kann nur Papa. Die Miete kann ein Backup.');
r('Papa-Alltag', 'Papas To-do-Liste', 'speichern', [
  ['liste', 'Papas To-do-Liste seit *Januar*.', { items: [['v', 'Grill putzen'], ['v', 'Grill angucken'], ['v', 'neuer Grill'], ['x', 'Versicherungen']] }],
  ['solo', 'Ist ja auch *langweilig*. Verstehen wir.', { act: 'zuckt', mood: 'neutral' }],
  ['uhr', 'Dauert aber kürzer als *Grill vorheizen*.', { std: 1, label: '5 Minuten' }],
  ['handy', 'Fünf Fragen. Ergebnis *sofort*.', { m: 'check' }],
  ['liste', 'Und dann: *abhaken*.', { items: [['v', 'Grill putzen'], ['v', 'neuer Grill'], ['v', 'Versicherungen']] }]],
  'Kürzer als Grill vorheizen. Der Check steht in der Bio.');

// ===== Woche 7 =====
r('Papa, warum?', 'Haben wir genug Geld?', 'check', [
  ['paar', 'k:Papa, haben wir *genug* Geld?', { icon: 'euro', ma: 'staun' }],
  ['solo', 'Für ein Eis? *Klar*.', { act: 'jubel' }],
  ['konto', 'Für ein halbes Jahr ohne Papas *Gehalt*? Hm.', { von: 9000, minus: 2700, note: N }],
  ['rechnung', 'Mach die Rechnung: Erspartes durch *Lücke*.', { rows: [['Erspartes', 9000], ['÷ Lücke', 2700]], sum: ['Reicht', '3 Monate'], note: N }],
  ['schlucht', 'Das Ergebnis sind eure *Monate*.', { v: '3 Monate', note: N }]],
  'Erspartes geteilt durch monatliche Lücke = eure Monate. Wie viele sind es bei euch?');
r('Papa-Irrtum', '„Dafür bin ich zu jung“', 'check', [
  ['stempel', 'Der *teuerste* Satz mit 32:', { text: 'Dafür bin ich|noch zu jung.', at: 1.1, s: 'GERADE JETZT' }],
  ['waage', 'Jünger und gesünder heißt meist: *bessere* Bedingungen.', { l: ['papa', 'Heute'], r: ['uhr', 'Später'], tilt: -11 }],
  ['weg', 'Jedes Jahr kommt etwas dazu. Rücken, Knie, *Akten*.', { marks: ['32|fit', '38|Rücken', '44|Knie'] }],
  ['solo', 'Der beste Zeitpunkt ist, wenn du es *nicht brauchst*.', { act: 'zeigt', icon: 'ok' }]],
  'Beitrag und Annahme hängen von Alter, Beruf und Gesundheit ab. Je früher, desto mehr Auswahl hast du meist.');
r('Rechne mal', '300 Raten', 'check', [
  ['haus', 'Wisst ihr, wie viele *Raten* noch kommen?', { label: 'noch ??? Raten' }],
  ['rechnung', '1.400 Euro im Monat. 25 Jahre lang.', { rows: [['Rate', 1400], ['× 12 Monate', 16800], ['× 25 Jahre', '']], sum: ['Zusammen', 420000], note: N }],
  ['zahl', 'Das sind *300 Raten*. Alle hängen am Gehalt.', { v: '300', sub: 'Raten · Beispiel', rot: 1 }],
  ['vs', 'Kannst du nicht *arbeiten*: BU. Stirbst du: *Risikoleben*.', { l: ['euro', 'zahlt Raten'], r: ['haus', 'zahlt Kredit'] }]],
  'Zwei Fragen bei jedem Immobilienkredit: Reicht die BU-Rente für die Rate? Deckt die Risikoleben die heutige Restschuld?');
r('2-Minuten-Check', 'Unverheiratet mit Kind', 'speichern', [
  ['paar', 'Kind ja, Trauschein *nein*? Dann ist das für euch.', { b: 'mama', icon: 'herz' }],
  ['liste', 'Ohne Ehe gibt es für den Partner:', { items: [['x', 'keine Witwenrente'], ['x', 'kein Notvertretungsrecht'], ['x', 'kein gesetzliches Erbe']] }],
  ['zahl', 'Und nur *20.000 Euro* Freibetrag bei der Erbschaft.', { v: '20.000 €', sub: 'Freibetrag ohne Trauschein', rot: 1 }],
  ['liste', 'Das könnt ihr *selbst* regeln.', { items: [['v', 'Vollmachten'], ['v', 'Testament'], ['v', 'Risikoleben richtig aufsetzen']] }]],
  'Bei Unverheirateten kommt es darauf an, wer den Vertrag abschließt und wer das Geld bekommt. Steuerliche Fragen bitte mit einer Steuerberatung klären.');
r('Backup erklärt', 'Was ist eine Nachversicherungsgarantie?', 'speichern', [
  ['solo', 'Das längste Wort mit dem *größten* Nutzen.', { act: 'zeigt', denkt: 1 }],
  ['vertrag', '*Nachversicherungsgarantie*. Klingt schlimm. Ist super.', { titel: 'BU-Vertrag', zeilen: ['Rente', 'Garantie: erhöhen', 'Fristen'], marke: 2 }],
  ['icons', 'Bei Kind, Haus oder mehr *Gehalt* darfst du erhöhen.', { list: [['kind', 'Kind'], ['haus', 'Haus'], ['euro', 'Gehalt']] }],
  ['stempel', '*Ohne* neue Gesundheitsfragen.', { text: 'Wie geht es|deinem Rücken?', s: 'ENTFÄLLT', ok: 1 }],
  ['kalender', 'Aber nur für kurze Zeit. Oft *sechs Monate*.', { n: 6, label: 'Monate', warn: 1 }]],
  'Anlässe, Fristen und Höchstgrenzen stehen in deinem Vertrag. Wenn sich bei dir gerade etwas ändert: jetzt nachsehen.');
r('Papa, warum?', 'Papa hat Urlaub vom Kranksein', 'teilen', [
  ['sofa', 'k:Papa, spielst du *Pferd*?', { mood: 'sorge' }],
  ['sofa', 'Papa ist krank, Schatz. Papa muss *liegen*.', { talk: 1, mood: 'sorge' }],
  ['paar', 'k:Pferde können auch *liegen*.', { ma: 'staun' }],
  ['solo', 'Gegen Kinderlogik gibt es *keine* Versicherung.', { act: 'zuckt' }],
  ['familie', 'Für den Rest *schon*.', { hop: 1 }]],
  'Pferde können auch liegen. Wer hat so ein Kind zu Hause?');
r('Warum es uns gibt', 'Klarheit in einem Satz', 'check', [
  ['vertrag', 'Verstehst du *diesen* Satz?', { titel: '§ 7 Abs. 3', zeilen: ['… sofern nicht …', '… es sei denn …', '… unbeschadet …'] }],
  ['solo', 'Wir auch *nicht* beim ersten Mal.', { act: 'zuckt', denkt: 1 }],
  ['schlucht', 'Deshalb das Ziel: Du kennst deine Lücke in *einem Satz*.', { v: '900 €', note: N }],
  ['paar', '„Mir fehlen 900 Euro im Monat.“ *Fertig*.', { b: 'mama', note: N }],
  ['solo', 'Vorher ist das Gespräch *nicht* vorbei.', { act: 'zeigt' }]],
  'Kannst du nach dem Gespräch nicht in einem Satz sagen, wie groß deine Lücke ist, geht es weiter, bis du es kannst.');

// ===== Woche 8 =====
r('Papa, warum?', 'Was steht in dem Ordner?', 'ordner', [
  ['paar', 'k:Papa, was ist in dem *roten* Ordner?', { icon: 'ordner' }],
  ['ordner', 'Alles, was Mama braucht, wenn ich mal *nicht da* bin.'],
  ['paar', 'k:Auch wo die *Gummibärchen* sind?', { ma: 'staun' }],
  ['liste', 'Okay. Das kommt *auch* rein.', { items: [['v', 'Verträge'], ['v', 'Konten'], ['v', 'Vollmachten'], ['v', 'Gummibärchen']] }]],
  'Was gehört unbedingt in den Ordner? Verträge, Konten, Vollmachten. Und was noch?');
r('Papa-Irrtum', '„Eine BU krieg ich eh nicht“', 'check', [
  ['stempel', 'Viele geben auf, bevor sie *fragen*.', { text: 'Mit meinem Rücken|krieg ich eh nichts.', at: 1.3, s: 'SCHON GEFRAGT?' }],
  ['liste', 'Möglich sind *vier* Antworten.', { items: [['v', 'normal angenommen'], ['v', 'mit Zuschlag'], ['v', 'mit Ausschluss'], ['x', 'abgelehnt']] }],
  ['handy', 'Frag anonym. Bei *mehreren* Versicherern.', { m: 'text', zeilen: ['Anonyme Anfrage', 'Rücken, 2021', 'Und?', 'Schauen wir an'] }],
  ['icons', 'Und klappt es nicht, gibt es *andere* Bausteine.', { list: [['pflaster', 'Gesundheit'], ['haus', 'Familie'], ['euro', 'Rücklage']] }]],
  'Ob es klappt, hängt von der Erkrankung ab. Aber fragen kostet nichts und passiert ohne deinen Namen.');
r('Rechne mal', 'Handyvertrag gegen Backup', 'teilen', [
  ['solo', 'Wie lange hast du für dein letztes *Handy* recherchiert?', { icon: 'handy' }],
  ['uhr', 'Drei Abende. Mit *Testvideos*.', { std: 9, label: '3 Abende' }],
  ['uhr', 'Und für dein Einkommen? *Äh*.', { std: .2, label: '0 Minuten' }],
  ['waage', 'Das eine kostet 800 Euro. Das andere ist *eine Million* wert.', { l: ['papa', '1,2 Mio. €'], r: ['handy', '800 €'], tilt: -14, note: 'Beispiel: 3.400 € netto bis 67' }]],
  'Drei Abende fürs Handy, null Minuten fürs Einkommen. Erwischt?');
r('2-Minuten-Check', 'Die Foto-Methode', 'speichern', [
  ['solo', 'So sortierst du deine Verträge in *zwei Minuten*.', { icon: 'handy', act: 'zeigt' }],
  ['icons', '*Eins:* Ordner auf. Foto von jeder ersten Seite.', { list: [['ordner', 'auf'], ['handy', 'Foto'], ['ok', 'fertig']] }],
  ['liste', '*Zwei:* Album anlegen. Name: Backup.', { items: [['v', 'BU'], ['v', 'Risikoleben'], ['v', 'Haftpflicht'], ['?', 'Rest']] }],
  ['paar', '*Drei:* Album mit deiner Partnerin teilen.', { b: 'mama', herz: 1 }],
  ['laden', 'Das war’s. *Mehr* als die meisten haben.', { items: [['Verträge', 100], ['Partnerin', 100]] }]],
  'Eins: Foto jeder ersten Seite. Zwei: Album „Backup“. Drei: mit deiner Partnerin teilen. Bitte nur in einem geschützten Album.');
r('Backup erklärt', 'Was heißt berufsunfähig?', 'folgen', [
  ['solo', 'Berufsunfähig heißt nicht: Du kannst *gar nichts* mehr.', { act: 'zeigt' }],
  ['uhr', 'Es heißt meist: *Halb so viel* wie vorher geht nicht mehr.', { std: 6, label: 'mindestens 50 %' }],
  ['kalender', 'Und zwar voraussichtlich *sechs Monate* oder länger.', { n: 6, label: 'Monate' }],
  ['vs', 'In *deinem* Beruf. Nicht in irgendeinem.', { l: ['koffer', 'dein Beruf', 'v'], r: ['korb', 'irgendeiner', 'x'] }],
  ['vertrag', 'Die genaue Regel steht im *Vertrag*. Lesen lohnt sich.', { marke: 1, titel: 'Bedingungen' }]],
  'Übliche Regel in vielen Verträgen: mindestens 50 % berufsunfähig, voraussichtlich mindestens 6 Monate, im zuletzt ausgeübten Beruf. Entscheidend ist dein Vertrag.');
r('Papa, warum?', 'Wenn ich groß bin', 'folgen', [
  ['paar', 'k:Wenn ich groß bin, werde ich *Astronautin*!', { icon: 'herz' }],
  ['weg', 'Dafür braucht es Schule, Studium und viel *Pausenbrot*.', { who: 'mira', marks: ['6', '12', '18', 'Mond'] }],
  ['hahn', 'Das Pausenbrot kommt aus *Papas Gehalt*.', { eimer: 'Brotzeit', kosten: 0 }],
  ['paar', 'k:Dann pass gut auf *dich* auf, Papa.', { ma: 'staun' }],
  ['held', 'Mach ich. Und ich hab ein *Backup*.', { fliegt: 1 }]],
  'Bis zum Mond sind es noch ein paar Pausenbrote. Was will dein Kind werden?');
r('Papa-Alltag', 'Papas reden am Spielplatz', 'teilen', [
  ['paar', 'Zwei Papas am *Spielplatz*.', { b: 'max' }],
  ['paar', 'Grill, Fußball, Dachbox. *Drei Stunden*.', { b: 'max', icon: 'auto' }],
  ['paar', 'Und? Bist du eigentlich *abgesichert*?', { b: 'max', mb: 'staun' }],
  ['solo', '… Schönes *Wetter* heute.', { who: 'max', mood: 'sorge', act: 'zuckt' }],
  ['paar', 'Redet drüber. Dauert kürzer als die *Dachbox*.', { b: 'max', herz: 1 }]],
  'Wir reden über Dachboxen, aber nicht darüber. Schick das deinem Spielplatz-Kumpel.');

// ===== Woche 9 =====
r('Papa, warum?', 'Mama kann das auch', 'check', [
  ['paar', 'k:Hat *Mama* auch ein Backup?', { a: 'mama' }],
  ['icons', 'Mama arbeitet, kocht, fährt, tröstet, *organisiert*.', { list: [['koffer', 'Job'], ['korb', 'Essen'], ['auto', 'Taxi'], ['herz', 'Trost']] }],
  ['solo', 'Fällt sie aus, fehlt nicht nur ein *Gehalt*.', { who: 'mama', act: 'zeigt' }],
  ['balken', 'Betreuung, Haushalt, Teilzeitjob. Das kostet *richtig* Geld.', { a: ['Mit Mama', 3900], b: ['Ohne Mama', 5100], note: 'Beispiel: monatliche Kosten' }],
  ['familie', 'Schaut deshalb auf *beide*.']],
  'Verdient ihr beide oder kümmert sich einer zu Hause? Dann lohnt sich der Blick auf beide.');
r('Papa-Irrtum', '„Die zahlen ja eh nie“', 'folgen', [
  ['stempel', 'Den Satz kennt *jeder*:', { text: 'Versicherungen|zahlen eh nie.', at: 1.1, s: 'MOMENT' }],
  ['vertrag', 'Ein häufiger Grund für Streit: falsche *Gesundheitsangaben*.', { titel: 'Antrag', zeilen: ['Rücken? nein', 'Therapie? nein', 'Arzt? nie'], marke: 1 }],
  ['liste', 'So machst du es *richtig*:', { items: [['v', 'Akte beim Arzt holen'], ['v', 'alles ehrlich angeben'], ['v', 'gemeinsam prüfen']] }],
  ['paar', 'Zehn Minuten *Ehrlichkeit*. Jahre Ruhe.', { b: 'mama', icon: 'ok' }]],
  'Wer im Antrag etwas vergisst, riskiert später die Leistung (§ 19 VVG). Deshalb: Patientenakte holen und Fragen in Ruhe durchgehen.');
r('Rechne mal', 'Halbe Rente, ganzes Problem', 'check', [
  ['uhr', 'Du kannst noch *vier Stunden* am Tag arbeiten.', { std: 4, label: '4 Stunden am Tag', c: C_('sun') }],
  ['solo', 'Klingt gut? Dann gibt es nur die *halbe* Rente.', { mood: 'neutral', act: 'zuckt' }],
  ['balken', 'Aus 1.300 Euro werden dann etwa *650*.', { a: ['volle Rente', 1300], b: ['halbe Rente', 650], note: N }],
  ['solo', 'Den Rest sollst du *dazuverdienen*. In irgendeinem Job.', { icon: 'koffer', denkt: 1 }]],
  'Zwischen 3 und unter 6 Stunden am Tag gibt es in der Regel nur die halbe Erwerbsminderungsrente (§ 43 SGB VI).');
r('2-Minuten-Check', 'Wer ruft wen an?', 'ordner', [
  ['handy', 'Papa liegt flach. Wen ruft die Familie *zuerst* an?', { m: 'text', who: 'mama', zeilen: ['Chef?', 'Krankenkasse?', 'Bank?', 'Hilfe!'] }],
  ['liste', 'Diese *Reihenfolge* hilft.', { items: [['v', '1. Arbeitgeber'], ['v', '2. Krankenkasse'], ['v', '3. Versicherungsmakler'], ['v', '4. Bank']] }],
  ['uhr', 'Bei Verträgen gilt: *früh* melden. Fristen laufen.', { std: 5, label: 'nicht abwarten' }],
  ['ordner', 'Schreib die Nummern *vorher* auf.', { items: ['Arbeitgeber', 'Kasse', 'Makler', 'Bank'] }]],
  'Erst Arbeitgeber, dann Krankenkasse, dann Makler, dann Bank. Die Liste steht fertig im Notfallordner.');
r('Backup erklärt', 'Warum nicht das Vergleichsportal?', 'check', [
  ['vs', 'Vergleichsportal oder Beratung? Kommt *drauf an*.', { l: ['handy', 'Portal'], r: ['papa', 'Mensch'] }],
  ['liste', 'Für diese beiden reicht oft das *Portal*.', { items: [['v', 'Haftpflicht'], ['v', 'Hausrat']] }],
  ['vertrag', 'Bei der BU zählt nicht nur der *Preis*.', { titel: 'BU', zeilen: ['Bedingungen', 'Gesundheitsfragen', 'Hilfe im Ernstfall'], marke: 2 }],
  ['solo', 'Ein Kreuz an der falschen Stelle kann *teuer* werden.', { mood: 'sorge', icon: 'nein' }]],
  'Ehrlich: Haftpflicht und Hausrat gehen oft gut online. Bei BU und Risikoleben zählen Bedingungen und richtige Gesundheitsangaben.');
r('Papa, warum?', 'Ein Haus aus Kissen', 'teilen', [
  ['paar', 'k:Papa, ich hab uns ein *Haus* gebaut!', { icon: 'haus' }],
  ['solo', 'Aus Kissen. Ohne *Baugenehmigung*.', { act: 'zuckt' }],
  ['paar', 'k:Und ohne *Kredit*!', { ma: 'staun' }],
  ['solo', 'Das klügste *Immobilienmodell* der Stadt.', { act: 'jubel' }],
  ['haus', 'Für alle anderen Häuser gibt es *Backups*.', { icon: 'schloss' }]],
  'Null Prozent Zinsen, sofort bezugsfertig, Eintritt nur mit Keks.');
r('Warum es uns gibt', 'Im Ernstfall nicht allein', 'folgen', [
  ['solo', 'Ein Vertrag ist erst was wert, wenn du ihn *brauchst*.', { act: 'zeigt' }],
  ['vertrag', 'Dann kommen *Formulare*. Viele Formulare.', { titel: 'Antrag, 24 Seiten', marke: 3, note: 'Symbolbild' }],
  ['sofa', 'Genau dann hast du dafür *keine Kraft*.', { mood: 'sorge' }],
  ['paar', 'Darum macht Daniel den Antrag *mit dir* zusammen.', { b: 'max', icon: 'stift' }],
  ['solo', 'Wer das selbst erlebt hat, weiß *warum*.', { icon: 'herz' }]],
  'Schließt du über backupyourlife ab, stellt Daniel den Antrag im Ernstfall mit dir und hält den Kontakt zur Versicherung.');

// ===== Woche 10 =====
r('Papa, warum?', 'Was ist ein Vertrag?', 'folgen', [
  ['paar', 'k:Papa, was ist ein *Vertrag*?', { icon: 'brief' }],
  ['solo', 'Ein Versprechen. Nur mit *mehr Seiten*.', { act: 'zeigt' }],
  ['paar', 'k:Wie unser *Pinky-Schwur*?', { herz: 1 }],
  ['vertrag', 'Genau. Aber mit *Kleingedrucktem*.', { marke: 4 }],
  ['paar', 'k:Beim Pinky-Schwur gibt es *kein* Kleingedrucktes.', { ma: 'staun' }]],
  'Kleingedrucktes beim Pinky-Schwur wäre auch wirklich unfair.');
r('Papa-Irrtum', '„Wir haben ja Ersparnisse“', 'check', [
  ['stempel', 'Super! Aber wofür waren die *gedacht*?', { text: 'Wir haben ja|was gespart.', at: 1.4, s: 'WOFÜR?' }],
  ['icons', 'Küche, Urlaub, *Führerschein* fürs Kind.', { list: [['haus', 'Küche'], ['auto', 'Urlaub'], ['kind2', 'Führerschein']] }],
  ['konto', 'Bei 2.000 Euro Lücke sind *20.000* nach zehn Monaten weg.', { von: 20000, minus: 2000, note: N }],
  ['konto', 'Mit Backup bleibt das Ersparte, wo es *hingehört*.', { von: 20000, minus: 1, mit: 1, note: N }]],
  'Rücklagen sind gut für kaputte Waschmaschinen. Für ein fehlendes Gehalt sind sie zu klein.');
r('Rechne mal', 'Ein Gehalt, viele Hände', 'speichern', [
  ['hahn', 'Wohin fließt eigentlich Papas *Gehalt*?', {}],
  ['rechnung', 'Schreib es heute einmal *auf*.', { rows: [['Wohnen', 1400], ['Essen', 850], ['Kita', 350], ['Auto', 450], ['Rest', 850]], sum: ['Zusammen', 3900, 1], note: N }],
  ['zahl', 'Diese Zahl ist euer *Bedarf*.', { v: '3.900 €', sub: 'pro Monat · Beispiel' }],
  ['liste', 'Jetzt ziehst du ab, was *sicher* käme.', { items: [['v', 'Rente laut Brief'], ['v', 'BU, falls da'], ['v', 'Gehalt Partnerin']] }],
  ['schlucht', 'Der Rest ist eure *Lücke*.', {}]],
  'Drei Schritte: Kosten aufschreiben. Sichere Einnahmen abziehen. Übrig bleibt die Lücke.');
r('2-Minuten-Check', 'Sorgerecht regeln', 'ordner', [
  ['familie', 'Wer wäre für eure Kinder da, wenn *beide* nicht können?'],
  ['paar', 'Oma? Patentante? Habt ihr das *aufgeschrieben*?', { b: 'mama', denkt: 1 }],
  ['vertrag', 'Das geht mit einer *Sorgerechtsverfügung*.', { titel: 'Sorgerecht', zeilen: ['Wer soll es sein?', 'Wer auf keinen Fall?', 'Warum?'] }],
  ['solo', 'Von Hand geschrieben. Mit Datum und *Unterschrift*.', { icon: 'stift' }],
  ['paar', 'Und *fragt* die Person vorher.', { b: 'max', icon: 'herz' }]],
  'Kein schönes Thema, aber ein gutes Gefühl danach. Entscheidend ist das Wohl des Kindes, das Familiengericht prüft. Keine Rechtsberatung, im Zweifel notariell klären.');
r('Backup erklärt', 'Abstrakte Verweisung', 'speichern', [
  ['vertrag', 'Dieses Wort willst du in deiner BU *nicht* finden:', { titel: 'BU-Vertrag', zeilen: ['Rente', 'abstrakte Verweisung', 'Laufzeit'], marke: 2 }],
  ['solo', '*Abstrakte Verweisung*. Was soll das sein?', { denkt: 1, act: 'denkt', mood: 'neutral' }],
  ['vs', 'Der Versicherer darf sagen: Mach doch *was anderes*.', { l: ['koffer', 'dein Beruf', 'x'], r: ['korb', 'ein anderer'] }],
  ['stempel', 'Gute Verträge *verzichten* darauf.', { text: 'Verzicht auf|abstrakte Verweisung', ok: 1, s: 'GUT' }],
  ['solo', 'Schau heute in *deinen*.', { icon: 'ordner', act: 'zeigt' }]],
  'Suchwort für deinen Vertrag: „Verzicht auf abstrakte Verweisung“. Steht es drin, gut. Wenn nicht: nachfragen.');
r('Papa, warum?', 'Papa und die Kita-Erkältung', 'teilen', [
  ['paar', 'k:Papa, ich hab dir was *mitgebracht*!', { icon: 'herz' }],
  ['solo', 'Ein Bild? Einen Stein? *Eine Kastanie*?', { act: 'jubel' }],
  ['paar', 'k:*Schnupfen*!', { ma: 'staun' }],
  ['sofa', 'Danke, Schatz. Genau was ich mir *gewünscht* habe.', { talk: 1, mood: 'sorge' }],
  ['solo', 'Gegen Kita-Viren hilft nichts. Gegen den *Rest* ein Backup.', { icon: 'tasse' }]],
  'Kita-Souvenirs, Teil 47. Wer liegt gerade auch flach?');
r('Papa-Alltag', 'Papa packt für den Urlaub', 'ordner', [
  ['solo', 'Papa packt: für jeden *Notfall* gerüstet.', { icon: 'koffer', act: 'winkt' }],
  ['liste', 'Drei Tage Ostsee.', { items: [['v', 'Regenjacke'], ['v', 'zweite Regenjacke'], ['v', 'Klappspaten'], ['v', 'Panzertape']] }],
  ['paar', 'k:Und wenn *dir* was passiert?', { ma: 'staun' }],
  ['solo', 'Dafür hab ich noch nichts *eingepackt*.', { mood: 'neutral', act: 'zuckt' }],
  ['ordner', 'Pack dafür *einen* Ordner. Bleibt zu Hause.']],
  'Klappspaten dabei, Notfallordner nicht. Das ändern wir vor dem nächsten Urlaub.');

// ===== Woche 11 =====
r('Papa, warum?', 'Neuer Job, neuer Papa?', 'check', [
  ['paar', 'k:Papa hat einen *neuen* Job!', { herz: 1 }],
  ['icons', 'Mehr Gehalt, mehr Meetings, *mehr Kaffee*.', { list: [['euro', 'Gehalt'], ['uhr', 'Meetings'], ['tasse', 'Kaffee']] }],
  ['balken', 'Gehalt gestiegen. Absicherung *gleich* geblieben.', { a: ['Neues Netto', 4200], b: ['alte BU', 1000], luecke: 1, note: N }],
  ['kalender', 'Manche Verträge kannst du jetzt *erhöhen*. Oft mit Frist.', { n: 6, label: 'Monate', warn: 1 }]],
  'Neue Rolle, neues Gehalt: Manche BU-Verträge erlauben bei einem deutlichen Gehaltssprung eine Erhöhung ohne neue Gesundheitsfragen. Schau in deinen.');
r('Papa-Irrtum', '„Ich bin selbstständig, passt schon“', 'check', [
  ['stempel', 'Selbstständig? Dann ist *dieser* Satz gefährlich:', { text: 'Ich arbeite|einfach weiter.', at: 1.3, s: 'UND WENN NICHT?' }],
  ['liste', 'Oft fehlt dir *automatisch*:', { items: [['x', 'Lohnfortzahlung'], ['x', 'Krankengeld ab Woche 7'], ['x', 'Erwerbsminderungsrente']] }],
  ['hahn', 'Kein Auftrag, kein Geld. Ab Tag *eins*.', { zu: 1, label: 'Aufträge' }],
  ['liste', 'Kläre diese *drei* Punkte zuerst.', { items: [['?', 'Krankentagegeld?'], ['?', 'BU?'], ['?', 'Rücklage?']] }]],
  'Viele Selbstständige zahlen nicht in die gesetzliche Rente ein und haben dann keinen Anspruch auf Erwerbsminderungsrente. Krankengeld gibt es nur mit passender Wahl bei der Kasse.');
r('Rechne mal', 'Drei Monatskosten', 'speichern', [
  ['konto', 'Wie groß sollte euer *Notgroschen* sein?', { von: 11700, minus: 1, mit: 1, label: 'Notgroschen', note: N }],
  ['rechnung', 'Eine einfache Regel: *drei* Monatskosten.', { rows: [['Kosten im Monat', 3900], ['mal', '3']], sum: ['Notgroschen', 11700, 1], note: N }],
  ['icons', 'Für Waschmaschine, Auto und *Wartezeiten*.', { list: [['auto', 'Auto'], ['uhr', 'Wartezeit'], ['haus', 'Haushalt']] }],
  ['vs', 'Kurze Probleme: *Notgroschen*. Lange Probleme: *Backup*.', { l: ['euro', 'kurz', 'v'], r: ['schloss', 'lang', 'v'] }]],
  'Drei Monatskosten sind eine verbreitete Faustregel, kein Gesetz. Mit Haus oder nur einem Einkommen darf es mehr sein.');
r('2-Minuten-Check', 'Bezugsrecht prüfen', 'check', [
  ['vertrag', 'Wer steht in deiner Risikoleben? Die *Ex*?', { titel: 'Risikoleben', zeilen: ['Summe', 'Laufzeit', 'Bezugsrecht: ???'], marke: 3 }],
  ['solo', 'Lach nicht. Das kommt *vor*.', { act: 'zuckt', mood: 'staun' }],
  ['solo', 'Das Wort heißt *Bezugsrecht*. Es entscheidet, wer Geld bekommt.', { icon: 'euro', act: 'zeigt' }],
  ['handy', 'Ändern geht meist *schriftlich*. Dauert fünf Minuten.', { m: 'text', zeilen: ['Bitte ändern:', 'Bezugsrecht', 'neu: Lisa', 'Erledigt'] }]],
  'Nach Trennung, Hochzeit oder Geburt kurz prüfen: Wer steht als bezugsberechtigt im Vertrag?');
r('Backup erklärt', 'Bis zu welchem Alter?', 'folgen', [
  ['weg', 'Deine BU endet mit *60*. Und dann?', { marks: ['36|Heute', '60|BU endet', '67|Rente'], rot: 1 }],
  ['schlucht', 'Bis zur Rente fehlen *sieben Jahre*.', { v: '7 Jahre' }],
  ['solo', 'Gerade ab 60 wird man selten *gesünder*.', { act: 'zuckt', mood: 'neutral' }],
  ['weg', 'Achte auf Laufzeit bis *67*.', { marks: ['36|Heute', '50', '67|Rente'] }],
  ['vertrag', 'Schau nach: *Leistungsdauer* bis Alter.', { titel: 'BU-Vertrag', zeilen: ['Rente', 'Leistungsdauer: ?', 'Dynamik'], marke: 2 }]],
  'Eine kürzere Laufzeit senkt den Beitrag, lässt aber am Ende eine Lücke. Regelaltersgrenze für Jahrgänge ab 1964: 67.');
r('Papa, warum?', 'Papa, bist du alt?', 'teilen', [
  ['paar', 'k:Papa, bist du *alt*?', { ma: 'staun' }],
  ['solo', 'Ich? Nein! Ich bin *36*!', { act: 'jubel' }],
  ['paar', 'k:Aber du *stöhnst* beim Aufstehen.', { ma: 'neutral' }],
  ['solo', 'Das ist kein Stöhnen. Das ist *Technik*.', { act: 'zuckt' }],
  ['held', 'Topfit. Mit Geräusch. Und mit *Backup*.', { kind: 1 }]],
  'Ab wann kam bei dir das Aufsteh-Geräusch? Ehrlich.');
r('Warum es uns gibt', 'Wer bezahlt den Check?', 'check', [
  ['paar', 'Kostenlos? Wo ist der *Haken*?', { b: 'max', mb: 'neutral', icon: 'frage' }],
  ['solo', 'Faire Frage. Hier die *ehrliche* Antwort.', { act: 'zeigt' }],
  ['liste', 'Geld verdient Daniel *nur* bei einem Abschluss.', { items: [['v', 'Check: 0 €'], ['v', 'Gespräch: 0 €'], ['v', 'Notfallordner: 0 €']] }],
  ['vertrag', 'Dann zahlt der *Versicherer* eine Provision. Sie steckt im Beitrag.', { titel: 'Provision', zeilen: ['zahlt: Versicherer', 'steckt: im Beitrag', 'nur bei Abschluss'] }],
  ['solo', 'Kein Abschluss? Auch *okay*.', { act: 'zuckt' }]],
  'Transparenz: Vergütung ist die Courtage des Versicherers, im Beitrag enthalten, nur bei Abschluss. Alle Pflichtangaben in der Erstinformation auf der Website.');

// ===== Woche 12 =====
r('Papa, warum?', 'Warum bist du müde?', 'folgen', [
  ['paar', 'k:Papa, warum bist du *immer* müde?', { ma: 'neutral' }],
  ['weg', 'Büro, Kita, Einkauf, Fußball, *Wäsche*.', { marks: ['7 Uhr', '12 Uhr', '17 Uhr', '23 Uhr'] }],
  ['laden', 'Akkustand heute Abend: *vier Prozent*.', { items: [['Kind', 100], ['Mama', 11], ['Papa', 4]] }],
  ['paar', 'k:Dann musst du *aufladen*!', { herz: 1 }],
  ['sofa', 'Pass auf dich auf. Das ist das *erste* Backup.', { herz: 1 }]],
  'Das beste Backup bist immer noch du, ausgeschlafen. Wie viel Prozent hast du gerade?');
r('Papa-Irrtum', '„Ich zahl doch genug ein“', 'check', [
  ['stempel', 'Verständlich. Hilft nur leider *nicht* immer.', { text: 'Ich zahl doch|genug Rente ein.', at: 1.4, s: 'REICHT DAS?' }],
  ['kalender', 'Du brauchst *drei Jahre* Pflichtbeiträge in den letzten fünf.', { n: 3, label: 'von 5 Jahren' }],
  ['solo', 'Lange *Auszeit*? Selbstständig? Dann genau hinsehen.', { icon: 'frage', mood: 'neutral' }],
  ['brief', 'Und selbst dann reicht die Rente oft *nicht*.', { v: '1.300 €', note: N }]],
  'In der Regel brauchst du in den letzten fünf Jahren drei Jahre mit Pflichtbeiträgen (§ 43 SGB VI). Es gibt Ausnahmen, zum Beispiel nach einem Arbeitsunfall.');
r('Rechne mal', 'Zehn Jahre Lücke', 'check', [
  ['zahl', '*2.000 Euro* fehlen. Klingt machbar?', { v: '2.000 €', sub: 'fehlen pro Monat', note: N }],
  ['rechnung', 'Rechne mal in *Jahren*.', { rows: [['1 Jahr', 24000], ['5 Jahre', 120000]], sum: ['10 Jahre', 240000], note: N }],
  ['waage', 'So viel wie eine kleine *Wohnung*.', { l: ['haus', '240.000 €'], r: ['euro', 'Monat: 2.000 €'], tilt: -12, note: N }],
  ['schlucht', 'Kleine Lücke, große *Brücke*. Bau sie früh.', { brett: 1 }]],
  '2.000 € × 12 × 10 = 240.000 €. Eine Lücke wirkt klein, bis man sie in Jahren rechnet.');
r('2-Minuten-Check', 'Patientenverfügung', 'ordner', [
  ['solo', 'Wer entscheidet, wenn du es *selbst* nicht kannst?', { denkt: 1, mood: 'neutral', act: 'denkt' }],
  ['vs', 'Zwei Papiere. Zwei *verschiedene* Aufgaben.', { l: ['pflaster', 'Patientenverfügung'], r: ['stift', 'Vollmacht'] }],
  ['solo', 'Die *Verfügung* sagt, was du willst.', { icon: 'herz', act: 'zeigt' }],
  ['paar', 'Die *Vollmacht* sagt, wer es durchsetzt.', { b: 'mama', icon: 'stift' }],
  ['ordner', 'Beides gehört in den *Ordner*.', { items: ['Verfügung', 'Vollmacht'] }]],
  'Verfügung = was ich will. Vollmacht = wer für mich spricht. Vorlagen gibt es beim Bundesministerium der Justiz. Keine Rechtsberatung.');
r('Backup erklärt', 'BU oder Schwere Krankheiten?', 'speichern', [
  ['vs', 'BU oder Schwere Krankheiten? Der *Unterschied*:', { l: ['koffer', 'BU'], r: ['pflaster', 'Schwere Krankh.'] }],
  ['hahn', 'Die BU zahlt *jeden Monat*. Wie ein Gehalt.', { label: 'BU' }],
  ['zahl', 'Die andere zahlt *einmal*. Eine feste Summe.', { v: '100.000 €', sub: 'einmalig · Beispiel' }],
  ['liste', 'Und der Auslöser ist *verschieden*.', { items: [['v', 'BU: Beruf geht nicht mehr'], ['v', 'SK: Diagnose laut Vertrag']] }],
  ['solo', 'Oft ist die BU die *Basis*. Der Rest kommt danach.', { act: 'zeigt' }]],
  'BU: monatlich, wenn der Beruf nicht mehr geht. Schwere Krankheiten: einmalig bei versicherter Diagnose, auch wenn du weiterarbeitest.');
r('Papa, warum?', 'Die Kinder-Versicherung', 'teilen', [
  ['paar', 'k:Ich mach jetzt auch *Versicherung*!', { icon: 'stift' }],
  ['stempel', 'k:Du musst nur hier *malen*.', { text: 'Wenn Papa traurig|dann Keks', s: 'GILT', ok: 1 }],
  ['paar', 'Und was *kostet* das?', { icon: 'euro' }],
  ['paar', 'k:*Zwei* Gutenachtgeschichten.', { herz: 1 }],
  ['solo', 'Das beste Angebot, das ich je *unterschrieben* habe.', { act: 'jubel' }]],
  'Keks bei Traurigkeit, zwei Geschichten Beitrag, kein Kleingedrucktes. Wo unterschreiben wir?');
r('Papa-Alltag', 'Der Papa-Akku', 'check', [
  ['laden', 'Was bei Papa alles ein *Backup* hat.', { items: [['Fotos', 100], ['Spielstände', 100], ['Grillgas', 100]] }],
  ['solo', 'Die Grillgasflasche? *Doppelt* vorhanden.', { act: 'jubel' }],
  ['laden', 'Sein Einkommen? *Äh*.', { items: [['Grillgas', 100], ['Einkommen', 0]] }],
  ['solo', 'Prioritäten, die man *überdenken* kann.', { act: 'denkt', mood: 'neutral' }]],
  'Zweite Gasflasche: ja. Zweites Einkommen für den Ernstfall: nein. Erwischt?');

// ===== Woche 13 =====
r('Papa, warum?', 'Wer bezahlt das Eis?', 'check', [
  ['paar', 'k:Papa, wer bezahlt das *Eis*?'],
  ['solo', 'Papa. Papa bezahlt *immer*.', { act: 'zuckt' }],
  ['icons', 'Eis, Miete, Strom, *Reitstunde*.', { list: [['herz', 'Eis'], ['haus', 'Miete'], ['uhr', 'Strom'], ['rad', 'Hobby']] }],
  ['paar', 'k:Und wenn Papa *kein* Geld hat?', { ma: 'staun' }],
  ['schlucht', 'Dann zahlt das *Backup*. Auch das Eis.', { brett: 1 }]],
  'Schokolade oder Vanille? Und wer zahlt, wenn Papa nicht kann?');
r('Papa-Irrtum', '„Das regeln wir später“', 'check', [
  ['stempel', 'Der *beliebteste* Satz in deutschen Küchen:', { text: 'Das machen wir|nächstes Jahr.', at: 1.2, s: '2021 · 22 · 23' }],
  ['kalender', 'Nächstes Jahr. Nächstes Jahr. *Nächstes* Jahr.', { n: 5, label: 'Jahre' }],
  ['waage', 'Dabei ist der Anfang *winzig*.', { l: ['uhr', '5 Minuten'], r: ['frage', '5 Jahre grübeln'], tilt: 12 }],
  ['handy', 'Fünf Fragen. *Heute*. Fertig.', { m: 'check' }]],
  'Seit wann schiebst du das? Du musst heute nichts abschließen. Nur wissen, wo du stehst.');
r('Rechne mal', 'Witwenrente ohne Märchen', 'check', [
  ['solo', 'Und wenn Papa stirbt, gibt es doch *Witwenrente*?', { who: 'mama', act: 'denkt', mood: 'neutral' }],
  ['balken', 'Die große Witwenrente ist meist *55 Prozent* seiner Rente.', { a: ['Rente', 1300], b: ['55 %', 715], note: N }],
  ['solo', 'Und eigenes Einkommen wird *angerechnet*.', { who: 'mama', icon: 'euro', mood: 'neutral' }],
  ['haus', 'Der Kredit? Läuft *voll* weiter.', { leer: 1, label: '1.400 € Rate', note: N }],
  ['haus', 'Dafür ist die *Risikoleben* da.', { icon: 'schloss' }]],
  'Große Witwen- oder Witwerrente: in der Regel 55 % der Rente des Verstorbenen, eigenes Einkommen wird oberhalb eines Freibetrags angerechnet (§§ 46, 97 SGB VI). Gilt nur für Verheiratete und eingetragene Lebenspartner.');
r('2-Minuten-Check', 'Das Sonntags-Gespräch', 'teilen', [
  ['paar', 'Drei Fragen für heute Abend auf dem *Sofa*.', { b: 'mama', icon: 'tasse' }],
  ['zahl', '*Eins:* Was brauchen wir im Monat wirklich?', { v: '?.??? €', sub: 'Frage 1' }],
  ['hahn', '*Zwei:* Was kommt rein, wenn einer ausfällt?', { zu: 1 }],
  ['ordner', '*Drei:* Finden wir alles, ohne zu suchen?'],
  ['paar', 'Zehn Minuten. Danach gehört der Abend *euch*.', { b: 'mama', herz: 1 }]],
  'Eins: Was brauchen wir? Zwei: Was käme rein? Drei: Finden wir alles? Danach Film.');
r('Backup erklärt', 'Kleine BU besser als keine?', 'check', [
  ['solo', 'Eine BU ist dir zu *teuer*? Dann hör kurz zu.', { act: 'zeigt', icon: 'euro' }],
  ['waage', 'Ganz oder gar nicht? Das ist ein *Denkfehler*.', { l: ['nein', 'Gar nichts'], r: ['ok', 'Ein Teil'], tilt: 11 }],
  ['balken', 'Auch 1.000 Euro im Monat machen die Lücke *kleiner*.', { a: ['Lücke vorher', 2600], b: ['Lücke mit BU', 1600], note: N }],
  ['vertrag', 'Wichtig: ein Vertrag, den du *später erhöhen* kannst.', { titel: 'BU', zeilen: ['Rente heute', 'später erhöhen', 'Laufzeit 67'], marke: 2 }]],
  'Wir suchen eine Höhe, die ins Budget passt. Eine kleinere BU ist oft besser als gar keine.');
r('Papa, warum?', 'Was wünschst du dir?', 'teilen', [
  ['paar', 'k:Papa, was wünschst du dir zum *Geburtstag*?', { icon: 'herz' }],
  ['solo', 'Ausschlafen. Und dass es euch *gut geht*.', { }],
  ['paar', 'k:Das *Erste* geht nicht.', { ma: 'neutral' }],
  ['familie', 'Das Zweite schon. *Immer*.', { hop: 1 }]],
  'Ausschlafen bleibt ein Traum. Beim zweiten Wunsch kann man was tun.');
r('Warum es uns gibt', 'Überprüf mich', 'folgen', [
  ['solo', 'Glaub *niemandem* im Internet. Auch uns nicht.', { act: 'zeigt', mood: 'neutral' }],
  ['liste', 'Prüf jeden Berater *so*:', { items: [['v', 'Name im Impressum'], ['v', 'Registernummer'], ['v', 'Makler oder Vertreter?'], ['v', 'Wer bezahlt ihn?']] }],
  ['handy', 'Die Nummer findest du im *Vermittlerregister*.', { m: 'text', zeilen: ['Suche:', 'D-514M-UVR8K-11', 'Schultes, Daniel', 'Makler'] }],
  ['solo', 'Dauert eine Minute. Lohnt sich *immer*.', { icon: 'ok' }]],
  'Vermittlerregister: www.vermittlerregister.info. Registernummer Daniel Schultes: D-514M-UVR8K-11. Mach das bei jedem Berater so.');

// ===== Woche 14 =====
r('Papa, warum?', 'Der Drache unterm Bett', 'folgen', [
  ['paar', 'k:Papa, unterm Bett ist ein *Drache*!', { ma: 'staun' }],
  ['solo', 'Ich schau nach. Mit *Taschenlampe*.', { act: 'zeigt' }],
  ['paar', 'k:Und? *Und*?', { ma: 'froh' }],
  ['solo', 'Nur eine Socke. Angst wird klein, wenn man *hinsieht*.', { icon: 'ok' }],
  ['schlucht', 'Das gilt auch für die *Lücke*.', { brett: 1 }]],
  'Hinschauen macht Drachen klein. Meistens ist es eine Socke. Manchmal eine Zahl, die man lösen kann.');
r('Papa-Irrtum', '„Mir passiert schon nichts“', 'check', [
  ['stempel', 'Hoffen wir auch. *Wirklich*.', { text: 'Mir passiert|schon nichts.', at: 1, s: 'HOFFENTLICH' }],
  ['vs', 'Im Auto schnallst du dich trotzdem *an*.', { l: ['auto', 'Gurt', 'v'], r: ['papa', 'Papa'] }],
  ['solo', 'Nicht aus Angst. Sondern weil *hinten* jemand sitzt.', { icon: 'kind', act: 'zeigt' }],
  ['held', 'Ein Backup ist der *Gurt* fürs Gehalt.', { kind: 1 }]],
  'Du schnallst dich nicht an, weil du Angst hast. Sondern weil hinten jemand sitzt.');

r('2-Minuten-Check', 'Wer hat die Vollmacht fürs Konto?', 'ordner', [
  ['paar', 'Kommt deine Partnerin an *dein* Konto?', { b: 'mama', icon: 'euro', mb: 'staun' }],
  ['liste', 'Von dort gehen nämlich *ab*:', { items: [['v', 'Miete oder Rate'], ['v', 'Strom'], ['v', 'Kita']] }],
  ['solo', 'Ohne *Bankvollmacht* sagt die Bank: Leider nein.', { mood: 'neutral', icon: 'schloss' }],
  ['uhr', 'Der Termin dauert *fünfzehn Minuten*. Oft geht es online.', { std: 3, label: '15 Minuten' }],
  ['ordner', 'Danach: *abheften*.', { items: ['Bankvollmacht'] }]],
  'Viele Banken haben dafür ein eigenes Formular. Frag nach einer Vollmacht, die auch über den Tod hinaus gilt.');
r('Backup erklärt', 'Was passiert mit Betriebs-Extras?', 'speichern', [
  ['job', 'Neuer Job? Dann nimm nicht nur die *Tasse* mit.', { zettel: 'Verträge' }],
  ['liste', 'Frag *vor* der Kündigung nach:', { items: [['?', 'Firmen-BU'], ['?', 'Betriebsrente'], ['?', 'Zusatzkrankenvers.']] }],
  ['vs', 'Manches kannst du *mitnehmen*. Manches nicht.', { l: ['koffer', 'geht mit', 'v'], r: ['nein', 'bleibt da'] }],
  ['kalender', 'Oft gibt es dafür eine *Frist*.', { n: 3, label: 'Monate', warn: 1 }]],
  'Wer wechselt, sollte vorher klären: Was endet, was läuft weiter, was kann ich privat weiterführen? Die Fristen stehen im Vertrag.');
r('Papa, warum?', 'Warum hast du so viele Zettel?', 'ordner', [
  ['paar', 'k:Papa, warum liegen da *so viele* Zettel?', { icon: 'brief' }],
  ['solo', 'Das ist ein *System*.', { act: 'zuckt', denkt: 1 }],
  ['paar', 'k:Das ist ein *Haufen*.', { ma: 'neutral' }],
  ['ordner', 'Stimmt. Wir machen einen *Ordner* draus.'],
  ['malt', 'k:Und ich mal das *Titelbild*!', { label: 'Wenn Papa ausfällt' }]],
  'Haufen oder System? Der Notfallordner macht aus dem einen das andere. Titelbild vom Kind inklusive.');
r('Papa-Alltag', 'Papa googelt Symptome', 'teilen', [
  ['solo', 'Papa hat Kopfweh. Papa *googelt*.', { icon: 'handy', mood: 'neutral' }],
  ['handy', 'Zwei Minuten *später*.', { m: 'text', zeilen: ['Kopfweh links', 'Kopfweh selten', 'Testament Muster', 'Kopfweh weg'] }],
  ['paar', 'Hast du heute schon was *getrunken*?', { a: 'mama', b: 'papa', mb: 'staun', icon: 'tasse' }],
  ['solo', '… *Nein*.', { mood: 'neutral', act: 'zuckt' }],
  ['held', 'Erst Wasser. Dann *Backup*.', { mood: 'froh' }]],
  'Ein Glas Wasser löst erstaunlich viel. Markier jemanden, der auch erst googelt.');
r('Rechne mal', 'Elternzeit und Teilzeit', 'check', [
  ['baby', 'Baby da. Mama arbeitet *Teilzeit*.', {}],
  ['balken', 'Vorher zwei volle Gehälter. Jetzt *anderthalb*.', { a: ['Vorher', 6000], b: ['Jetzt', 4600], note: N }],
  ['waage', 'Damit hängt mehr an *einem* Einkommen.', { l: ['papa', '3.400 €'], r: ['mama', '1.200 €'], tilt: -12, note: N }],
  ['familie', 'Genau jetzt lohnt sich *Nachrechnen*. Für beide.']],
  'Mit dem ersten Kind verschiebt sich das Gewicht. Wer weniger arbeitet, sichert oft auch weniger ab. Schaut auf beide.');
r('Papa, warum?', 'Hast du Mama gefragt?', 'ordner', [
  ['paar', 'k:Weiß Mama, wo *alles* ist?', { ma: 'staun' }],
  ['solo', 'Mama weiß immer, wo *alles* ist.', { act: 'zeigt' }],
  ['paar', 'Wo ist denn der *Kreditvertrag*?', { b: 'mama', mb: 'neutral' }],
  ['solo', 'Okay. *Fast* alles.', { who: 'mama', act: 'zuckt', mood: 'staun' }],
  ['ordner', 'Ein Ordner. *Beide* wissen Bescheid.']],
  'Socken, Impfpass, Schere: Mama weiß es. Kreditvertrag: niemand. Das ist in einer Stunde erledigt.');

// ===== Finale =====
r('Rechne mal', 'Tag 100: deine Zahl', 'check', [
  ['zahl', '100 Tage. 100 Reels. Und *eine* Zahl fehlt noch.', { v: '100', icon: 'herz' }],
  ['solo', '*Deine*. Die kann dir kein Video ausrechnen.', { act: 'zeigt' }],
  ['handy', 'Fünf Fragen. Dann siehst du sie *sofort*.', { m: 'check' }],
  ['paar', 'k:Hat mein Papa jetzt ein *Backup*?', { herz: 1 }],
  ['familie', 'Ja. Mein Papa hat ein *Backup*.', { hop: 1 }]],
  '100 Tage Fragen, Irrtümer und Rechnungen. Jetzt fehlt nur noch deine Zahl.');

function C_(k) { return G.BYL ? G.BYL.C[k] : undefined; }
const TAGS = { 'Papa, warum?': '#papasein #kindermund #papaleben', 'Papa-Irrtum': '#papawissen #berufsunfähigkeit #finanzwissen', 'Rechne mal': '#familienfinanzen #haushaltsbudget #finanzwissen', '2-Minuten-Check': '#familienorganisation #notfallordner #elternwissen', 'Backup erklärt': '#einfacherklärt #berufsunfähigkeitsversicherung #finanzbildung', 'Papa-Alltag': '#papaalltag #papahumor #elternhumor', 'Warum es uns gibt': '#gründer #versicherungsmakler #familie' };
const ASK = { check: '👉 Kommentiere CHECK oder tippe auf den Link in der Bio: In 5 Minuten siehst du eure Lücke in Euro. Kostenlos, ein Nein reicht.', ordner: '👉 Kommentiere ORDNER oder tippe auf den Link in der Bio: Den „Wenn Papa ausfällt“-Notfallordner gibt es gratis.', teilen: '👉 Schick das einem Papa. Und eure eigene Zahl gibt es über den Link in der Bio.', speichern: '👉 Speichern und heute Abend machen. Den kostenlosen Familien-Check findest du in der Bio.', folgen: '👉 Folge @backupyourlife für jeden Tag ein Backup. Der kostenlose Check ist in der Bio.' };
for (const x of R) x.caption = `${x.titel}\n\n${x.cap}\n\n${ASK[x.cta]}\n\nAllgemeine Information, keine individuelle Beratung. Zahlen im Video sind Beispielwerte. Stimme: KI.\n\n#backupyourlife #papa #familie ${TAGS[x.serie]}`;
G.REELS = R;
})(globalThis);
