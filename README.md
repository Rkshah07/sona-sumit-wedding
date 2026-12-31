# Sona & Sumit — Interactive Wedding Invitation Website

An interactive, mobile-first luxury Indian wedding invitation website built with zero build dependencies—ready for instant drag-and-drop deployment to **Netlify**, **Vercel**, or **GitHub Pages**.

## Wedding Details Included
- **Couple:** Sona Gupta & Sumit Prakash
- **Bride's Parents:** Basanti Devi & Om Prakash Gupta
- **Groom's Parents:** Neelu Devi & Ashok Prakash
- **Celebrations (Dhanbad, Jharkhand):**
  - **Haldi & Mandapachhadan (हल्दी एवं मण्डपाच्छादन)** — Sunday, 17 January 2027 · 11:00 am — *Etwari Nagar, Telipara, Hirapur, Dhanbad* *(home ceremonies)*
  - **Mehendi & Sangeet (मेहंदी एवं संगीत)** — Monday, 18 January 2027 · 6:00 pm — *Etwari Nagar, Telipara, Hirapur, Dhanbad* *(home ceremonies)*
  - **Haldi / Morning (हल्दी - सुबह)** — Tuesday, 19 January 2027 · 10:00 am — *Milano Hotel & Banquet, Near Memco More, Hirak Road, Dhanbad, Jharkhand 826010*
  - **Wedding / Phera (शुभ विवाह / फेरे)** — Tuesday, 19 January 2027 · 7:00 pm — *Milano Hotel & Banquet, Near Memco More, Hirak Road, Dhanbad, Jharkhand 826010*

## How to Update Venues, Timings & RSVP
Open **[wedding-data.js](wedding-data.js)** in any text editor and update the values inside quotes:
1. **Separate Venues:** Inside `events`, each event (`haldi-home`, `mehendi-sangeet`, `haldi-morning`, `wedding`) has its own `venueName`, `venueAddress`, `mapUrl`, `timeLabel`, `startISO`, `endISO`, and `dressCode`.
2. **Hero City Label:** Update `weddingDate.heroLocation` (e.g., `"19 January 2027 • Patna"`).
3. **Connect RSVP ("Your reply") to Google Sheets (Recommended, Free):**
   1. Open [sheets.new](https://sheets.new) and name it **Sona & Sumit — Wedding RSVPs**.
   2. Click **Extensions → Apps Script**, paste everything from **[google-sheets-script.js](google-sheets-script.js)**, and press **Save**.
   3. Click **Deploy → New deployment** → gear icon **Web app** → *Execute as:* **Me** → *Who has access:* **Anyone** → **Deploy**.
   4. Authorize your Google account, copy the `/exec` URL, and paste it into `rsvp.googleSheetUrl` in **[wedding-data.js](wedding-data.js)**.
   - Every guest reply automatically creates a styled plum header row and appends `Timestamp (IST)`, `Guest Name`, `Contact Number`, `Address`, `Attending`, `Guests Count`, `Celebrations`, and `Wish / Blessing`.
4. **Background Song ("Madhaniyan"):**
   - Drop your licensed/personal MP3 file into `assets/madhaniyan.mp3` (it will automatically loop and play when guests open the curtain or tap the floating music button).
   - You can also set a direct `.mp3` URL or adjust volume in `music` inside **[wedding-data.js](wedding-data.js)**.
   - Until an MP3 file is added, the site gently plays its built-in soft Indian instrumental melody.

## How to Deploy (Free & Under 2 Minutes)

### Option 1: Netlify Drag-and-Drop (Easiest — No Coding)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in (free).
2. Drag and drop this entire folder (`sona-sumit-wedding`) onto the upload area.
3. Wait ~10 seconds — you'll get a live HTTPS link to share on WhatsApp!

### Option 2: Vercel
1. Run `npx vercel` inside this folder, OR push the folder to GitHub and import it at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Other** (no build command needed).

### Option 3: GitHub Pages
1. Push all files to a public GitHub repository.
2. Go to **Settings → Pages → Source: Deploy from a branch (`main` / root)**.
3. Your invite will be live at `https://<username>.github.io/<repo-name>/`.
