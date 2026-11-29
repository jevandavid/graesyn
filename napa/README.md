# Napa & Sonoma Weekend (Nov 27–29, 2026)

Trip companion for Jevan, Shawna, Meg and Josh. Live at https://jevandavid.github.io/graesyn/napa/ once merged to `main`.

- **Plan**: the full itinerary with a live "Now / Up next" card (Pacific time), confirmations, phone numbers, map links and Quintessa gate directions. A shared "Still to finalize" list (Saturday dinner, Domaine Carneros pairing, anything you add).
- **Wines**: log every pour with a label photo, varietal and vintage. Each person gives 1–5 stars, a cart ("I'd buy a bottle") and a heart (favorite of that stop), plus tasting-note tags and text.
- **Ranking**: group ranking, buy list, everyone's top pick, and average by stop.
- **Field Guide** (`help.html`, the ? button): satirical tasting cheat sheet, what to say by grape, winery crib notes, weekend rules, phone numbers.
- **The Damage** (Plan or Ranking tab, or `#damage`): shared list of trip charges split between Jevan & Shawna and Meg & Josh (50/50 or one couple only), each couple’s share and payments, and who owes whom.

## Sharing between phones
No accounts needed. Data syncs through a free Firebase Realtime Database:
1. console.firebase.google.com → Create project → Build → Realtime Database → Create database → Start in test mode.
2. In the app, tap the sync pill (top right), paste the database address (`https://….firebaseio.com`) and tap Connect.
3. Copy the link the app shows and text it to the group. Opening it once on each phone connects that phone.

Without a database, everything still saves on the phone (localStorage). Anyone with the link can read and write the trip data, so keep it to the four of you. Test-mode databases close to writes after 30 days.

Add `?now=2026-11-28T10:30` to the URL to preview the plan at another time.
