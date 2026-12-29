// Blog-Beiträge. Neuer Beitrag: oben in die Liste einfügen (blog/editor.html erzeugt den Eintrag).
// Felder: slug (eindeutig, Kleinbuchstaben, Bindestriche), title, date (JJJJ-MM-TT), tag, excerpt, body
// Im Body: "## Überschrift", "### Unterüberschrift", "- Listenpunkt", **fett**, [Text](https://…)
window.BLOG_POSTS = [
  {
    slug: "drei-demos-fuer-ihren-betrieb",
    title: "Drei Demos für den Alltag kleiner Betriebe",
    date: "2026-12-25",
    tag: "Projekte",
    excerpt: "Wir haben drei Beispiele gebaut: Anfragen, Terminbuchung und Gastronomie. Alle laufen im Browser und können ausprobiert werden.",
    body: "Viele kleine Betriebe verlieren Zeit mit denselben Aufgaben: Anfragen beantworten, Termine verschieben, Bewertungen lesen. Wir haben für drei typische Fälle Beispiele gebaut.\n\n## Was die Demos können\n\n- **Anfrage-Manager:** Pflichtfelder prüfen, Dubletten erkennen, Vorgangsnummer vergeben, Bestätigung vorbereiten.\n- **Terminbuchung:** Freie Zeiten anzeigen, Doppelbuchungen verhindern, Kalenderdatei erzeugen.\n- **Gastronomie:** Speisekarte mit Allergenfilter, Reservierung mit Platzkontrolle, Antwortentwurf für Bewertungen.\n\n## Was noch nicht fertig ist\n\nDie Demos speichern Daten nur im eigenen Browser und versenden nichts. Die Anbindung an E-Mail, Kalender und Kundensysteme kommt im echten Projekt, zusammen mit Ihnen.\n\n### Ausprobieren\n\nSie finden die Demos auf der Startseite im Abschnitt Beispiele."
  },
  {
    slug: "warum-wir-mit-anfragen-beginnen",
    title: "Warum wir bei den Anfragen anfangen",
    date: "2026-12-24",
    tag: "Automatisierung",
    excerpt: "Eine verlorene Anfrage kostet mehr als eine verspätete Antwort. Deshalb beginnen viele Projekte bei der Erfassung.",
    body: "Wenn eine Kundenanfrage im Postfach untergeht, merkt es oft niemand. Der Kunde ruft beim nächsten Mitbewerber an.\n\n## Der einfachste Einstieg\n\n- Alle Anfragen an einer Stelle erfassen, egal ob Formular, E-Mail oder Nachricht.\n- Pflichtangaben sofort prüfen, damit nichts fehlt.\n- Jede Anfrage bekommt eine Nummer und eine Bestätigung.\n\n## Was danach kommt\n\nWenn Anfragen sauber erfasst werden, lassen sich Termine und Angebote darauf aufbauen. Genau so planen wir Projekte: Schritt für Schritt, mit Freigabe an jeder wichtigen Stelle."
  }
];
