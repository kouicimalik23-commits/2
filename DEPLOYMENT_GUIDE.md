# 🚀 Coiffure Torino – Deployment Guide

---

## STEP 1: Create Your Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new spreadsheet
2. Name it **"Coiffure Torino"**
3. Copy the **Sheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/THIS_IS_YOUR_SHEET_ID/edit
   ```
   (The long string between `/d/` and `/edit`)

---

## STEP 2: Deploy the Google Apps Script

1. Go to [script.google.com](https://script.google.com) and click **"New project"**
2. Delete the default code in the editor
3. **Paste the entire contents of `Code.gs`** into the editor
4. At the top of the file, replace `YOUR_GOOGLE_SHEET_ID_HERE` with your actual Sheet ID:
   ```javascript
   const SHEET_ID = '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms'; // example
   ```
5. Click **Save** (Ctrl+S) and name the project **"Coiffure Torino API"**

### Deploy as Web App:
6. Click **Deploy → New Deployment**
7. Click the gear icon ⚙ next to "Select type" and choose **Web app**
8. Set the following options:
   - **Description:** `Coiffure Torino v1`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` ← *Very important!*
9. Click **Deploy**
10. **Authorize** the app when prompted (click "Allow")
11. Copy the **Web App URL** — it looks like:
    ```
    https://script.google.com/macros/s/AKfycbxXXXXXXXXX/exec
    ```
    **Save this URL** — you'll need it in the next step.

---

## STEP 3: Configure the Frontend

1. Open `index.html` in a text editor
2. Find this line near the top of the `<script>` section:
   ```javascript
   const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_DEPLOYED_URL_HERE';
   ```
3. Replace it with your Web App URL from Step 2:
   ```javascript
   const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxXXXXXXXXX/exec';
   ```
4. Optionally change the admin password:
   ```javascript
   const ADMIN_PASSWORD = 'torino2024'; // ← change this!
   ```
5. **Save the file**

---

## STEP 4: Deploy to Netlify (Free – Easiest)

### Option A: Drag & Drop (No account needed for quick test)
1. Go to [netlify.com](https://netlify.com) and sign up for free
2. From the dashboard, find the **"Deploy manually"** box
3. Drag and drop your `index.html` file directly onto that box
4. ✅ Your site is live! Netlify gives you a URL like `https://fancy-name-123.netlify.app`

### Option B: Via GitHub (Recommended for updates)
1. Create a free account at [github.com](https://github.com)
2. Create a new repository named `coiffure-torino`
3. Upload your `index.html` file to the repo
4. Go to [netlify.com](https://netlify.com) → "Add new site" → "Import from Git"
5. Connect GitHub, select your repo
6. Build settings: leave blank (it's just HTML)
7. Click **Deploy site**
8. ✅ Every push to GitHub auto-deploys your site!

---

## STEP 4 (Alternative): Deploy to Vercel (Free)

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click **"Add New Project"** → import your `coiffure-torino` GitHub repo
3. Framework: select **"Other"**
4. Click **Deploy**
5. ✅ Live at `https://coiffure-torino.vercel.app`

---

## STEP 5: Set a Custom Domain (Optional, Free)

On Netlify:
1. Go to **Site Settings → Domain Management**
2. Click **Add custom domain**
3. Enter your domain (e.g. `coiffuretorino.dz`)
4. Follow DNS instructions from your domain registrar

---

## 🔐 Admin Access

- Navigate to your site and click **"Admin"** in the top nav
- Default password: `torino2024` (change in `index.html`)
- Admins can:
  - View all bookings with filters
  - Change status: Pending → In Progress → Completed
  - Delete entries
  - See each barber's completion count

---

## 🔄 Re-deploying After Changes

If you update the Apps Script code:
1. Go to [script.google.com](https://script.google.com)
2. Click **Deploy → Manage deployments**
3. Click the **pencil icon** on your deployment
4. Change version to **"New version"**
5. Click **Deploy**

> ⚠️ The URL stays the same — no need to update `index.html`.

---

## ✅ Quick Test Checklist

- [ ] Sheet ID correctly set in `Code.gs`
- [ ] Apps Script deployed with **"Anyone"** access
- [ ] Web App URL pasted into `index.html`
- [ ] Submit a test booking — check it appears in the Sheet
- [ ] Open Admin view with password `torino2024`
- [ ] Change a status — check it updates in the Sheet
- [ ] Delete a test entry

---

*Built for Coiffure Torino · Algiers, Algeria*
