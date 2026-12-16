# RentalSpy: setup guide

## Where things stand

- **The site is live**: https://khaipi715.github.io/rentalspy/ (free, on GitHub Pages).
- Everyone can already search all 40,000+ addresses and see expected rents, trends, safety and the map.
- **"Add your rent" shows "Sharing opens soon"** until the database is connected (below).
- Every change pushed to the `main` branch republishes the site automatically (Actions → **Publish site**).

> Screens on these sites change from time to time. If a button has a slightly different name, look for the closest match, or ask Claude.

---

## Switch on "add your rent" (about 30 minutes, once)

### 1. Supabase: the database

1. Sign up at **supabase.com** (free). **Use the email you want as the admin.**
2. **New project**: name `rentalspy`, region **Sydney**, create a strong database password and save it in your password manager.
3. Wait for it to finish setting up (a minute or two).
4. Left menu → **SQL Editor** → **New query**. Open `supabase/migrations/0001_init.sql` in the repository, copy **all** of it, paste it in, click **Run**. It should say "Success". Do the same with `0002_admin_emails.sql`.
5. Left menu → **Authentication** → **Sign In / Providers** → turn on **Allow anonymous sign-ins** → Save.
   *This is what lets renters add their rent without an email.*
6. **Authentication** → **URL Configuration**:
   - **Site URL**: `https://khaipi715.github.io/rentalspy/`
   - **Redirect URLs** → Add: `https://khaipi715.github.io/rentalspy/**`
7. Left menu → **Project Settings** → **API** (or **API Keys**). Note down:
   - **Project URL** (looks like `https://abcd1234.supabase.co`)
   - **anon public** key, or the **publishable** key. This key is safe to put in a website.
   - ⚠️ Never copy the **service_role** or **secret** key anywhere.

**Make yourself the admin**: **SQL Editor** → New query → paste this with your email → **Run**:
```sql
insert into public.admin_emails (email) values ('YOUR-EMAIL-HERE');
```

### 2. GitHub: connect the site to the database

In the repository: **Settings** → **Secrets and variables** → **Actions**.

On the **Variables** tab → **New repository variable**, add three:

| Name | Value |
|---|---|
| `PUBLIC_SUPABASE_URL` | the Project URL |
| `PUBLIC_SUPABASE_ANON_KEY` | the anon public / publishable key |
| `PUBLIC_CONTACT_EMAIL` | the email for complaints and legal notices (see "Contact email" below) |

On the **Secrets** tab → **New repository secret**, add two (they power the automatic upkeep):

| Name | Value |
|---|---|
| `SUPABASE_URL` | the Project URL |
| `SUPABASE_ANON_KEY` | the anon public / publishable key |

Then: **Actions** tab → **Publish site** (left) → **Run workflow** → **Run workflow**. About a minute later "Add your rent" is live.

### 3. Check it works (5 minutes)

On the live site:

1. Search `12 Adeline` and open the address. You should see expected rents.
2. Click **Add your rent**, fill it in, add a short tip, submit. It should say **Everything is unlocked**.
3. Open **My places**: your entry is there.
4. Go to `/rentalspy/admin/`, enter your admin email and click the link in the email. Your tip should be waiting. Approve it.
5. Delete your test entry on **My places**.

If anything fails, copy the error and send it to Claude.

---

## Contact email (required before switching on)

The site shows `PUBLIC_CONTACT_EMAIL` on the **Report a problem** page. It's where landlords and lawyers send complaints and defamation "concerns notices". Use an email you actually check, and **reply within 48 hours**. A separate free Gmail like `rentalspy.help@gmail.com` is fine.

## What runs by itself (Actions tab)

| Job | When | What it does |
|---|---|---|
| Publish site | Every change, and after each data refresh | Builds the site and publishes it to GitHub Pages. |
| Check | Every change | Runs the database safety tests and makes sure the site builds. |
| Refresh public data | Every quarter | Downloads the latest SA rent and crime data; the site then republishes itself. |
| Keep database awake | Twice a week | Free Supabase projects pause after a week of no visitors. This stops that. (Does nothing until the database is set up.) |
| Moderation alert | Daily | If a tip needs approving or an entry was reported, it "fails" on purpose so GitHub emails you. Otherwise silence. (Does nothing until the database is set up.) |

> If you never get a moderation email, check GitHub → your profile → **Settings** → **Notifications** → **Actions** is on, or glance at the Actions tab once a week.

## Optional, later

- **Your own domain.** `.au` names (e.g. `rentalspy.au`) only need you to be an Australian citizen or resident. `.com.au` is for businesses, and registrars usually ask for an ABN. Check availability at any registrar (about $15–30 a year). Then:
  1. Repository **Settings** → **Pages** → **Custom domain** → enter it → Save, and add the DNS records GitHub shows at your registrar.
  2. **Settings** → **Secrets and variables** → **Actions** → **Variables**: add `SITE_URL` = `https://your-domain` and `BASE_PATH` = `/`.
  3. Run **Publish site** again, and update the Site URL and Redirect URLs in Supabase to the new domain.
- **Let people save an email** (to keep their entries on a new phone). Supabase's built-in email only sends to you, the project owner. To send to everyone: make a free account at **resend.com**, verify your domain, then Supabase → **Authentication** → **Emails** → **SMTP Settings** → enter Resend's details. Then add the variable `PUBLIC_EMAIL_ENABLED` = `true` and run **Publish site**.
- **Spam protection.** If fake entries start appearing, ask Claude to add CAPTCHA. Don't switch it on in Supabase alone, or adding rent will stop working.
- **Google.** Sign in to **Google Search Console**, add your site, and submit `https://khaipi715.github.io/rentalspy/sitemap.xml`. That's how street pages start appearing when people Google an address.

## Your weekly routine (once adding rent is on)

- When GitHub emails you a "Moderation alert": open `/rentalspy/admin/`, approve or reject tips, keep or remove reported entries. Usually a few minutes.
- Answer complaint emails within 48 hours. If unsure, remove the entry first.
- Nothing else. Data updates itself.

## Costs

| Item | Cost |
|---|---|
| GitHub (code + hosting) and Supabase (database), free plans | $0 |
| Map tiles (OpenFreeMap) | $0 |
| Domain (optional) | ~$15–30 a year |
| Resend email (optional) | $0 up to its free limit |
