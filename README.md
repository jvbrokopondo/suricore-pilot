# SuriCore Readiness Pilot · testomgeving

Klikbaar prototype van de SuriCore ISO 9001-readinessscan voor het Surinaamse mkb (WAPCOMTEK N.V.).

- **Live:** http://wilcof1.sg-host.com/ (tijdelijk SiteGround-adres)
- **QR-code en deelpagina:** http://wilcof1.sg-host.com/deel

## Wat zit erin
- 20 vragen op basis van ISO 9001:2015 + Amd 1:2024 (hoofdstuk 4 t/m 10)
- Indicatieve score (Ja = 1, Deels = 0,5; afgeronde verbeteractie telt als 1), uitnodiging fase 2 vanaf 85%
- Verbeterplan met prioriteit, status en streefdatum; downloaden of kopiëren
- Fase 2 (documenten, alleen bestandsnaam) en een demo-reviewdesk

## Hosting bij SiteGround

wapcomtek.com heeft geen Node.js. Daar: upload `index.html`, `deel.html`, `qr-suricore-pilot.png`, `qr-suricore-pilot.svg` en `.htaccess` via File Manager naar `de public_html-map van de site`.

Op een pakket mét Node.js kan het ook zoals de JVB-app:
Zelfde opzet als de JVB-app: Node.js-project uit GitHub, branch `main`, framework Express, npm, build command `run build`. De app start met `server.js` (geen afhankelijkheden). Routes: `/` is de scan, `/deel` is de QR-deelpagina.

GitHub Pages werkt ook (Settings → Pages → main → /root), maar is niet nodig als SiteGround draait.

## Automatisch publiceren

Elke wijziging op `main` gaat via GitHub Actions (FTPS) naar SiteGround: zie `.github/workflows/deploy-siteground.yml`.
Nodig in GitHub onder Settings → Secrets and variables → Actions: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` en optioneel `FTP_SERVER_DIR`.
Handmatig starten kan via Actions → Publiceer naar SiteGround → Run workflow.

## Let op
- Dit is een demo per bezoeker: antwoorden blijven in de eigen browser. Er is geen server en geen database.
- De gedeelde versie met online dossiers en een echte reviewdesk draait als Claude-artifact.
- Namen en bedrijfsvoorbeelden zijn fictief. De score is geen certificaat of formele gap-audit.
