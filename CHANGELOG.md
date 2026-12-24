# TagGen Universe – Changelog

## Universe 6.0 Preview · UX-Feinschliff
- Hellmodus: aktive Reiter, Filter, Schrittanzeige und Zähler in dunklerem Rosa (Kontrast 5,3 : 1 statt 4,4 : 1). Der Dark Mode bleibt unverändert.
- Zähler an „Sammlung“ und „Drucken“ werden bei 0 ausgeblendet.
- Kein überzähliger Strich mehr über dem •••-Menü.
- Auf Touch-Geräten sind Knöpfe, Auswahlfelder und Aufklapper mindestens 44 px hoch.

## Universe 6.0 Preview · TeddyShelf und Bluetooth-Hinweis
- TeddyStudio heißt seit November 2026 [TeddyShelf](https://github.com/DKT81/TeddyShelf). Knopf, Texte, Links, READMEs und Credits nennen den neuen Namen („früher TeddyStudio“). Das Austauschformat bleibt unverändert; ältere Dateien und Feldnamen wie `teddystudioId` gelten weiter.
- Bluetooth-Reader am iPhone: Der Hinweis nennt jetzt die Safari-Erweiterung „beacio“ (ab iOS 26.2) neben Bluefy. Orbit prüft die Web-Bluetooth-Unterstützung auch nach dem Start erneut, falls eine Erweiterung sie später bereitstellt.
- Neuer Regressionstest `tests/ble-support.cjs`.

## Universe 6.0 Preview · Formate 38 mm und 50 mm
- Neues freies A4-Raster **Ø38 mm · 24 Plätze** (4 × 6) für 38-mm-Klebetags und 3D-gedruckte Tag-Gehäuse.
- Neues freies A4-Raster **Ø50 mm · 15 Plätze** (3 × 5) für 50-mm-Figurensockel.
- Beide Raster sind mittig auf A4 und mit mindestens 13,5 mm Rand angelegt. Sie stehen im Druck-Studio, als Stapelformat und als Träger im Cover-Editor zur Wahl.
- Zum Ausschneiden gedacht; ein physischer Kontrollausdruck steht noch aus.

## Universe 6.0 Preview · Export für TeddyCloud (tonies.custom.json)
- Sammlung → „Für TeddyCloud exportieren“ erstellt eine ZIP-Datei mit `tonies.custom.json`, den Covern als PNG (`custom_img/orbit/`) und einer `LIESMICH.txt` mit Schritten und Modellliste. Eigene Tags bekommen damit in TeddyCloud Titel und Bild.
- Eine vorhandene `tonies.custom.json` wird zusammengeführt: Fremde Einträge bleiben unverändert, neue Modelle heißen wie in TeddyCloud `custom-<n>` und werden hinter der höchsten Nummer vergeben. Beim erneuten Export behalten Orbit-Einträge ihr Modell und alles, was in TeddyCloud ergänzt wurde (Audio, Tracks, Sprache).
- Audio-ID und Hash bleiben leer: Katalog-IDs echter Tonies würden in TeddyCloud deren Daten überschreiben.
- Im TeddyCloud-Plugin wird die vorhandene Datei lesend von der TeddyCloud geholt. Orbit schreibt weiterhin nichts in TeddyCloud.
- Neuer Regressionstest `tests/teddycloud-export.cjs` (ZIP mit Pythons `zipfile` geprüft).
- Farben: Knöpfe, Auswahl und Akzente wieder im Tonie-Rot (`#da2355`) statt Violett, im dunklen Design ein helles Rot; Links wieder blau. `theme_color` im Manifest angepasst.

## Universe 6.0 Preview · Cover-Hilfen im Studio
- „Farben aus Motiv“ übernimmt Akzent und Hintergrund aus dem Bild ([Color Thief](https://github.com/lokesh/color-thief), MIT). Der Hintergrund bleibt hell genug für den dunklen Titel (Kontrast ≥ 4,5:1), der Akzent hebt sich davon ab (≥ 3:1).
- „Ausschnitt vorschlagen“ sucht den interessantesten Bildbereich ([smartcrop.js](https://github.com/jwagner/smartcrop.js), MIT) und setzt Motivgröße und Position – für runde und quadratische Cover.
- Beide Hilfen setzen nur Werte, die auch die Regler einstellen, und lassen sich mit „rückgängig“ zurücknehmen; spätere Handänderungen bleiben dabei erhalten.
- Die Bibliotheken liegen unverändert in `vendor/`, werden erst beim ersten Klick geladen und funktionieren offline. Bilder, die nur zur Anzeige geladen werden dürfen, werden nicht ausgelesen.
- Neuer Regressionstest `tests/cover-assist.cjs`.

## Universe 6.0 Preview · TeddyCloud-Plugin (Prototyp)
- Orbit erkennt, wenn TeddyCloud es als Plugin unter `/plugins/<name>/` ausliefert, und liest dann Tags, Custom-Tonies und Katalog vom selben Server – ausschließlich lesend (feste Liste erlaubter GET-Abrufe).
- Erstellen → „Tags aus TeddyCloud lesen“ nutzt die vorhandene Import-Vorschau; Schlüssel `tag:<RUID>` im Austauschformat (`minor` 1), Tag-UID im Orbit-Format, Cover aus TeddyCloud.
- Katalog im Plugin-Modus aus `/api/toniesJson` und den Custom-Tonies statt von GitHub.
- `teddycloud-plugin/plugin.json`, Bauskript `tools/build-teddycloud-plugin.py` und Anleitung `teddycloud-plugin/README.md`.
- Auf GitHub Pages ändert sich nichts. Neuer Regressionstest `tests/teddycloud-plugin.cjs` gegen einen nachgebauten TeddyCloud-Server.

## Universe 6.0 Preview · TeddyStudio-Import (Demonstrator)
- Neues Austauschformat `taggen-exchange` v1 mit Spezifikation (`exchange/SCHEMA.md`), JSON-Schema und erfundenen Beispieldaten (`tools/make-exchange-examples.py`).
- Erstellen → „Aus TeddyStudio importieren“: liest eine Austauschdatei oder die heutigen TeddyStudio-Exporte (Cover-Manifest, optional Sammlung.json, dazu die Coverbilder).
- Vorschau mit Status je Eintrag (neu, bereits vorhanden, Konflikt, fehlerhaft) und Begründung; erst „Übernehmen“ verändert die Bibliothek.
- Mehr als 12 Einträge werden auf mehrere Sammlungen verteilt; alternativ Import in eine Sammlung mit freien Plätzen.
- Übernommen werden Titel, Serie, Cover, TeddyCloud-Modell, Audio-ID und Tag-UID (RUID wird geprüft); keine Pfade, kein Audio, keine Dumps.
- Mehrdeutige Bildnamen (z. B. mehrere `cover.jpg`) werden nicht geraten. Große Cover werden auf 800 px verkleinert.
- Neuer Regressionstest `tests/exchange-import.cjs`; `exchange.js` ist Teil der Offline-Hülle.

## Universe 6.0 Preview · Katalog lädt zuverlässig auf dem iPhone
- Der Katalog-Cache liegt jetzt in IndexedDB. Safari begrenzt `localStorage` auf etwa 5 MB, die beiden Kataloge (je rund 3,8 MB) passten dort nicht hinein; ohne Cache blieb die Bibliothek bei schwachem Netz leer.
- Ein vorhandener alter Cache in `localStorage` wird weiter genutzt und beim nächsten erfolgreichen Laden nach IndexedDB verschoben; danach wird der Platz in `localStorage` frei.
- Die beiden Katalog-Downloads dürfen 45 statt 14 Sekunden dauern.
- Ohne IndexedDB bleibt das bisherige Verhalten erhalten. „Cache löschen“ entfernt beide Kopien.
- Neuer Regressionstest `tests/catalog-cache.cjs`.

## Universe 6.0 Preview · Suche über alle Sammlungen
- Ein gelesener Tag (Flipper-Datei oder BLE-Reader) wird in allen Sammlungen gesucht und in seiner Sammlung geöffnet; die Prüfanzeige nennt die Sammlung.
- Welten zeigen Tags aus der ganzen Bibliothek, Karten nennen ihre Sammlung und öffnen sie beim Antippen.
- Startseite: Welten-Zähler und „Als Nächstes“ über alle Sammlungen.
- „Gedruckte Tags bestätigen“ erreicht auch Einträge aus anderen Sammlungen.

## Universe 6.0 Preview · Bibliothek & sicherer Speicher
- Beliebig viele Sammlungen (je ein A4-Bogen mit bis zu 12 Einträgen) mit Umschalter, „Neue Sammlung“ ohne Datenverlust und „Sammlung löschen“ mit Rückfrage.
- Einträge lassen sich in der Tag-Karte und in der Sammlungsliste in eine andere Sammlung verschieben.
- Speicherung in IndexedDB statt nur `localStorage`; die aktive Sammlung bleibt zusätzlich im bisherigen Schlüssel, damit ältere Versionen sie weiter lesen können.
- Automatische Übernahme der bisherigen Sammlung; Änderungen aus einer älteren Orbit-Version werden als eigene Sammlung erhalten.
- Der Browser wird um dauerhaften Speicher gebeten (`navigator.storage.persist`), sobald die erste Sammlung Einträge hat.
- Sicherungshinweis bei nie gesicherten Sammlungen oder Änderungen nach über 14 Tagen; neue Sicherung „Alle Sammlungen sichern“ (`.orbit-library`) samt Import als zusätzliche Sammlungen.
- Ohne IndexedDB (z. B. eingeschränkte Browser) weiter mit `localStorage`, inklusive mehrerer Sammlungen.
- Neuer Regressionstest `tests/library-storage.cjs`.

## Universe 6.0 Preview · robuster Start und Offline-Hülle
- Startseite bleibt auch ohne Universe-JavaScript sichtbar; direkter Zugang zum Cover-Studio.
- Shell-Cache `taggen-universe-shell-6-0-0` enthält beide Universe-Dateien.
- Präfix `taggen-` entfernt auch die alten Orbit-Shell-Caches.
- README beschreibt den aktuellen Universe-Aufbau und seine Grenzen.
- Regression für fehlendes Universe-JavaScript und Offline-Cache ergänzt.

## Universe 6.0 Preview · Systemeinstellung & verständliche Bedienung
- Automatischer Dark Mode für die Universe-Oberfläche nach Systemeinstellung.
- A4-Bogenvorschau und Druck/PDF behalten weißen Papierhintergrund; Coverfarben bleiben unverändert.
- Verständliche Suchfilter und „Selbsttest ausführen“.
- Schrittfolge für Inhalt → Cover → Druck/Sammlung sowie Audio-ID/Tag-UID-Hinweis im Pro-Editor.
- Systeminfo und Projektmetadaten auf Universe 6.0 Preview korrigiert.
- Neuer Service-Worker-Cache für die aktualisierte Oberfläche.
- apply-v6.py erkennt die vorhandene Universe-Integration und überschreibt sie nicht.
- Such-, Canvas-, NFC- und Drucklogik gegenüber der ersten Universe-Integration unverändert.

## Universe 6.0 Preview · erste Integration
- Sammlung als Startseite, geführtes Erstellen und visuelle Welten.
- Tag-Pass mit unabhängigen Inhalts-, Tag- und Trägerangaben.
- Vereinfachter Editor mit optionaler Feinabstimmung.
- Bildstapel bis zwölf Einträge, optionale Rückseiten und bewusste Druckbestätigung.
- Bestehende Orbit-Sammlungs- und Projektdateien weiterhin lesbar.

## Orbit 5.0 RC 8
- Wiederhergestellter, getesteter Cover- und Druckablauf.
