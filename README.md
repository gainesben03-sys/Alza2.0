# Alza — Website

Strategic People & Organizational Advisory. Next.js (App Router) site with the
Organizational Pulse Assessment™ and built-in lead capture.

Pages: `/` `/about` `/philosophy` `/services` `/assessment`
Lead capture API: `POST /api/assessment` → stores the lead in Supabase and emails
both you and the respondent via Resend.

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

The site works fully without any keys — the assessment just won't store leads or
send email until you complete the setup below. (Results still display.)

---

## Go live — four steps

### 1. Buy the domain
Purchase **alza.group**. You'll point it at Vercel after deploying, and verify it
in Resend so email sends from your own domain.

### 2. Supabase (stores every lead)
1. Create a project at supabase.com.
2. Open the **SQL Editor**, paste the contents of `supabase.sql`, run it. This
   creates a private `leads` table (email, score, band, flagged areas, raw).
3. Project Settings → API → copy the **Project URL** and the **service_role** key.

### 3. Resend (sends the emails)
1. Create an account at resend.com and copy an **API key**.
2. Add **alza.group** as a domain and add the DNS records it gives you (SPF/DKIM)
   at your registrar. Until verified, set the respondent sender to the test address
   (see note below).
3. Free tier is 3,000 emails/month — far more than you'll need.

### 4. Environment variables
Copy `.env.example` → `.env.local` for local dev, and add the same values in Vercel
(Project → Settings → Environment Variables):

```
RESEND_API_KEY=...
RESEND_FROM=Alza <noreply@alza.group>   # use onboarding@resend.dev until domain is verified
OWNER_EMAIL=you@alza.group              # where new-lead alerts go
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=...           # service role — server only, never public
```

> Before alza.group is verified in Resend, you can only send to your own account
> email. Set `RESEND_FROM=onboarding@resend.dev` to test, then switch to your domain
> once DNS is verified to send reports to real prospects.

---

## Deploy (GitHub → Vercel)

```bash
git init && git add . && git commit -m "Alza website"
# create a repo on github.com, then:
git remote add origin https://github.com/YOURNAME/alza-website.git
git push -u origin main
```

1. On vercel.com → **New Project** → import the repo. Framework auto-detects as
   Next.js. Deploy.
2. Add the environment variables from step 4.
3. Project → **Domains** → add `alza.group` and follow the DNS instructions.

Redeploys happen automatically on every push.

---

## Editing content

- **Headshot:** replace `public/headshot.jpg` (square works best).
- **Founder bio:** `components/pages/About.jsx` → the `founder-note` block.
- **Copy:** each page's text lives in `components/pages/*.jsx`. The assessment
  statements, score bands, and result copy are in `components/Assessment.jsx`.
- **Booking email:** the address `hello@alza.group` appears in `components/ui.jsx`,
  `components/Connect.jsx`, and `components/Assessment.jsx`. Find/replace to change
  it, or later swap the `mailto:` links for a Calendly/booking URL.
- **Colors & type:** brand tokens are in `lib/colors.js`; all styles in
  `app/globals.css`.
