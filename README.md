# Agnes Taladua's 60th Birthday Invitation

A one-page digital invitation for Agnes Taladua's 60th birthday.

Guests tap a gold envelope to open the invitation. It shows the event details, a live countdown to the day, a map link, and a simple RSVP that writes a confirmation message for guests to copy and send.

## Event details

- **When:** Sunday, January 3, 2027 (time to be announced)
- **Where:** The Barn, Dizon Compound, back of MyGas Station (beside Barangay Hall), Matina Aplaya, Talomo, Davao City, 8000 Davao del Sur
- **Dress code:** Wear red or pink
- **RSVP:** Thimble Maribel Lagaran - Rebucas

## Files

- `index.html` - the whole site (HTML, CSS and JavaScript in one file)
- `apps-script.gs` - the Google Apps Script that saves RSVPs into a Google Sheet
- `README.md` - this file

## Deploying on Netlify

1. Make sure the file is named exactly `index.html` and sits at the top level of the repo, not inside a folder.
2. In Netlify, choose **Add new site > Import an existing project** and pick this repo.
3. Leave **Build command** empty and set **Publish directory** to `/` (or leave it blank).
4. Deploy. Any later commit to the main branch redeploys the site automatically.

## Editing

All content is in `index.html`:

- **Event time:** search for `Time to be announced` and replace it.
- **Countdown target:** search for `2027-01-03T00:00:00+08:00` (Philippine time). Change it if the date changes.
- **RSVP message:** search for `Hi Thimble!` to edit the text guests copy.
- **Colours:** the `:root` block at the top of the `<style>` section holds all colours.

## RSVPs (Google Sheets)

The RSVP form collects **name**, **contact number** and **number of guests coming**, and adds each one as a new row in a Google Sheet.

One-time setup (about 10 minutes):

1. Create a new Google Sheet in your personal Google account, for example "Agnes 60th RSVPs".
2. In the sheet, go to **Extensions > Apps Script**.
3. Delete the sample code, paste in everything from `apps-script.gs`, and click **Save**.
4. Click **Deploy > New deployment**. Under **Select type** (the gear icon), choose **Web app**.
5. Set **Execute as** to **Me** and **Who has access** to **Anyone**. Click **Deploy**.
6. Approve the permissions prompt. If Google shows "Google hasn't verified this app", click **Advanced > Go to (project name)**. This is normal for your own scripts.
7. Copy the **Web app URL** (it ends in `/exec`).
8. In `index.html`, search for `PASTE_YOUR_APPS_SCRIPT_URL_HERE` and replace it with that URL. Commit the change.

The first RSVP creates a tab called **RSVPs** with the columns Submitted at, Name, Contact number and Guests coming. Share the sheet with anyone who needs to see the guest list.

If you edit the script later, use **Deploy > Manage deployments > Edit > Version: New version** so the URL stays the same.

A hidden spam-trap field filters out most bots.

## Notes

- No build step and no dependencies. Fonts load from Google Fonts.
- Colours: white background, dark pink (`#8c1749`) and gold (`#d4af37`).
