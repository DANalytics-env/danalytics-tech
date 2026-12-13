# Putting danalytics.tech online

Four parts, about 30 minutes of clicking, then up to a day of waiting for DNS.
Nothing here costs money. Squarespace keeps the domain registered (about $20 a year).
Netlify hosts the site for free.

**The big idea in one paragraph.** A domain name is just a name. DNS (the Domain
Name System) is the internet's address book: it says "danalytics.tech lives at
this address." Squarespace holds the address book for your domain. Right now its
entries point at Squarespace's "under construction" page. You'll change three
entries so they point at Netlify instead. Netlify then serves your site and
gives it a free HTTPS certificate (the padlock).

---

## Part 1. Put the code on GitHub

1. On github.com, go to the **DANalytics-env** organization, then **New repository**.
   - Name: `danalytics-tech`
   - **Private**
   - Leave "Add a README" **unchecked** (you already have one).
   - Click **Create repository**.
2. Open a terminal and run these lines one at a time.

**Mac (Terminal):**
```bash
cd ~/Projects/"DANalytics Tech"/danalytics-tech
git init
git add .
git commit -m "First version of the danalytics.tech home page"
git branch -M main
git remote add origin https://github.com/DANalytics-env/danalytics-tech.git
git push -u origin main
```

**Windows (PowerShell):** the same lines, except the first:
```powershell
cd "$HOME\Projects\DANalytics Tech\danalytics-tech"
```

What those do: `git init` starts tracking the folder, `add` + `commit` takes a
snapshot, `remote add` tells Git where GitHub is, and `push` uploads it.

## Part 2. Make the Netlify site

1. In Netlify: **Add new project** (some screens say "Add new site") → **Import an existing project** → **GitHub**.
2. If DANalytics-env isn't listed, click **Configure the Netlify app on GitHub** and give it access to the `danalytics-tech` repo.
3. Pick `danalytics-tech`. Netlify reads `netlify.toml`, so the settings fill in on their own: no build command, publish directory `site`. Click **Deploy**.
4. After a minute you get an address like `random-name-123.netlify.app`. Open it and check the page.
5. Give it a nicer Netlify name: **Project configuration → General → Change project name** → `danalytics-tech`. Your Netlify address becomes `danalytics-tech.netlify.app` (if that name is free). **Write this address down. You need it in Part 3.**
6. Add your domain: **Domain management → Add a domain** → type `danalytics.tech` → **Verify** → **Add domain**. Netlify adds `www.danalytics.tech` too, and shows "Pending DNS verification." That's expected. Part 3 fixes it.

## Part 3. Point the domain at Netlify (Squarespace)

1. Go to **account.squarespace.com → Domains → danalytics.tech → DNS** (left side, under Overview).
2. Find the **Squarespace Defaults** group (A records for `@` pointing at addresses like `198.185.159.x`, and a CNAME for `www` pointing at `ext-sq.squarespace.com`). Click the **trash can** on that group and confirm. This is what shows the "under construction" page.
   - Leave any **MX** or **TXT** records alone if you have email on this domain. (You don't appear to, but look before deleting.)
3. Under **Custom records**, click **Add record** three times:

| Type | Host | Data (points to) | Why |
|---|---|---|---|
| A | `@` | `75.2.60.5` | `@` means the bare domain, danalytics.tech. This is Netlify's address for bare domains. |
| CNAME | `www` | `danalytics-tech.netlify.app` | www.danalytics.tech goes to your home page. Use your address from Part 2, step 5. |
| CNAME | `chaingang` | `your-chaingang-site.netlify.app` | chaingang.danalytics.tech goes to Chain Gang. Use the Chain Gang site's Netlify address. |

   Squarespace may ask for your password again before saving. Leave TTL at its default.

   Why an A record for the bare domain and CNAMEs for the rest? A CNAME says
   "go ask that other name," and the rules of DNS don't allow one on a bare
   domain. So the bare domain gets a fixed number (an A record) instead.
4. Back in Netlify, **Domain management**: click **Verify DNS configuration**. It can take a few minutes, sometimes a few hours, occasionally a day.
5. Once it's verified, Netlify gets a free HTTPS certificate on its own. If it says "Waiting on DNS," check back later. Under **HTTPS**, click **Verify DNS configuration** or **Provision certificate** if the button appears.

**Chain Gang's address:** in Netlify, open the **Chain Gang** site → **Domain management → Add a domain** → `chaingang.danalytics.tech`. Once the CNAME above is in, it verifies and gets its own certificate.

### Check from your terminal

**Mac:**
```bash
dig +short danalytics.tech
dig +short chaingang.danalytics.tech
```

**Windows (PowerShell), which also works on a Mac:**
```powershell
nslookup danalytics.tech
nslookup chaingang.danalytics.tech
```

You want to see `75.2.60.5` for the first one and a `netlify` name for the second. If you still see `198.185.159.x`, the old record is still cached. Wait a bit.

## Part 4. Turn on the idea form email

1. In Netlify, open the danalytics-tech site → **Forms** → **Enable form detection**.
2. **Deploys → Trigger deploy → Deploy project** (Netlify looks for forms during a deploy).
3. **Forms** now lists a form called `ideas`. Open **Form notifications → Add notification → Email notification**. Pick the `ideas` form and enter your email. Your email lives only here, never in the code.
4. Send yourself a test idea from the live site. The email subject is `[DANalytics.tech] Idea`, so a Gmail filter on that text can label it.

Free plan limit: 100 form messages a month. That's plenty to start.

---

## Later: updating the site

Edit the files, then:

```bash
git add .
git commit -m "Say what changed"
git push
```

Netlify sees the push and publishes the new version in about a minute. The commands are the same in Terminal (Mac) and PowerShell (Windows).
