# Agnes Taladua's 60th Birthday Invitation

A one-page digital invitation for Agnes Taladua's 60th birthday.

Guests tap a gold envelope to open the invitation. It shows the event details, a live countdown to the day, a map link, and a simple RSVP that writes a confirmation message for guests to copy and send.

## Event details

- **When:** Sunday, January 3, 2027 (time to be announced)
- **Where:** The Barn, Dizon Compound, back of MyGas Station (beside Barangay Hall), Matina Aplaya, Talomo, Davao City, 8000 Davao del Sur
- **Attire:** Wear your nicest dress or attire
- **RSVP:** Thimble Maribel Lagaran - Rebucas

## Files

- `index.html` - the whole site (HTML, CSS and JavaScript in one file)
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

## Notes

- No build step and no dependencies. Fonts load from Google Fonts.
- The RSVP form does not store or send anything. It only builds a message for the guest to copy and send to the host.
