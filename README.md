# SuriCore Readiness Pilot · testomgeving

Klikbaar prototype van de SuriCore ISO 9001-readinessscan voor het Surinaamse mkb (WAPCOMTEK N.V.).

- **Live:** https://jvbrokopondo.github.io/suricore-pilot/
- **QR-code en deelpagina:** https://jvbrokopondo.github.io/suricore-pilot/deel.html

## Wat zit erin
- 20 vragen op basis van ISO 9001:2015 + Amd 1:2024 (hoofdstuk 4 t/m 10)
- Indicatieve score (Ja = 1, Deels = 0,5; afgeronde verbeteractie telt als 1), uitnodiging fase 2 vanaf 85%
- Verbeterplan met prioriteit, status en streefdatum; downloaden of kopiëren
- Fase 2 (documenten, alleen bestandsnaam) en een demo-reviewdesk

## Hosting bij SiteGround

Zelfde opzet als de JVB-app: Node.js-project uit GitHub, branch `main`, framework Express, npm, build command `run build`. De app start met `server.js` (geen afhankelijkheden). Routes: `/` is de scan, `/deel` is de QR-deelpagina.

GitHub Pages werkt ook (Settings → Pages → main → /root), maar is niet nodig als SiteGround draait.

## Let op
- Dit is een demo per bezoeker: antwoorden blijven in de eigen browser. Er is geen server en geen database.
- De gedeelde versie met online dossiers en een echte reviewdesk draait als Claude-artifact.
- Namen en bedrijfsvoorbeelden zijn fictief. De score is geen certificaat of formele gap-audit.
