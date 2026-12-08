# How To: Decisions 5 and 6 (Domain, Hostname, Email Provider)

These are the two rows in the accounts decision sheet that only you can answer, because
they need your accounts and a small purchase. Do this guide top to bottom, then type the
results into rows 5 and 6 of the planner
([knurl-accounts-planner.html](knurl-accounts-planner.html)).

Figures and menu names below were checked against the providers' own pages on 2026-12-07.
Anything marked *(third-party)* came from a review site, not the provider, so confirm it at
checkout. Prices and limits change.

**What you will end up with**

| Item | Example | Goes in |
|------|---------|---------|
| Domain | `example.com` | Row 5 |
| API hostname | `api.example.com` | Row 5 |
| Email provider | Resend | Row 6 |
| Sender address | `no-reply@mail.example.com` | Row 6 |
| Email provider API key | (secret) | Secure input, never chat |

**Time:** about 45 minutes, most of it waiting for DNS to update. **Cost:** about
$10 to $12 a year for the domain *(third-party)*, and $0 for email on Resend's free plan.

## Recommendation

| Choice | Pick | Why |
|--------|------|-----|
| Domain | Buy a new `.com` at Cloudflare Registrar | Sold at cost with no renewal markup per Cloudflare. DNS is already where the tunnel needs it. About $10 to $12 a year *(third-party)*. |
| API hostname | `api.<domain>` | One purpose, no bare domain. |
| Email provider | **Resend, free plan** | 3,000 emails a month, 100 a day, 3 domains, a sending-only API key limited to one domain. A family sends a few emails a month, so the caps are far away. |
| Sender | `no-reply@mail.<domain>`, display name `Knurl` | A subdomain keeps email records and reputation separate. |

Start on the free plan. Move to Resend Pro ($20 a month) only if Knurl ever opens to many
users. Skip Amazon SES (new accounts start in a sandbox, AWS changed its SES pricing plans in
July 2026, and it is more setup than a family needs) and skip Postmark's free plan (100 emails
a month, then sending stops, which would lock people out of login).

---

## Part 1: Domain and hostname (decision 5)

### Why you need a domain

Step 4 of the plan publishes the API through a Cloudflare Tunnel with no open router or
TrueNAS port. A named tunnel route needs a hostname on a domain whose DNS is hosted at
Cloudflare. The `*.workers.dev` addresses your feedback relay uses cannot point at a tunnel,
and the throwaway `trycloudflare.com` quick tunnels change every run, so neither works for the
app.

You also need the domain for email (Part 2), so one domain does both jobs.

### 1.1 Choose where the domain comes from

**Option A: you already own a domain.** Use it. Skip to 1.3. Do not use a domain that runs
your only email or website without reading the warning in 1.3.

**Option B: buy a new one (recommended).** Buy it through Cloudflare Registrar so the DNS is
already in the right place.

1. Sign in at `dash.cloudflare.com`, or create a free account. Use a long unique password and
   turn on two-factor sign-in. Store the login in Vaultwarden.
2. Go to **Domain Registration** (named *Register Domains* or *Domains* in the menu), search a
   name, and buy it. Cloudflare sells at wholesale cost with no renewal markup. Not every
   ending is offered.
3. Expect about $10 to $12 a year for a `.com` *(third-party; Cloudflare's own pages say
   only that renewals are at or below registry and ICANN cost)*. Check the price at checkout.
4. Leave auto-renew on. A lapsed domain breaks login links and, worse, can be bought by someone
   else.

Pick a name that is short, neutral and not tied to one person, because family and testers will
see it in emails. Avoid putting your full name or address in it.

### 1.2 Check DNS is on Cloudflare

Open the domain in the Cloudflare dashboard and go to the **DNS Records** page. If you bought it at Cloudflare
this is already true. A status of *Active* under the domain overview means Cloudflare answers
for it.

### 1.3 If you brought an existing domain

1. In Cloudflare choose **Add a domain** and enter it. Pick the Free plan.
2. Cloudflare copies the existing records. **Compare them line by line** against the old DNS
   host before you continue, especially `MX` (mail), `TXT` (SPF, verification) and anything for
   a live website. Missing records break email or sites.
3. At the registrar, replace the nameservers with the two Cloudflare gives you.
4. Wait until the dashboard shows *Active*. This can take minutes to a day.

Warning: moving DNS affects everything on that domain. If it carries important email, use a
fresh domain instead.

### 1.4 Pick the hostname

Use a dedicated subdomain for the API:

`api.<your-domain>` for example `api.example.com`

Keep it single purpose. Do not use the bare domain. Do not create the DNS record yet. The
tunnel setup in plan step 4 will create it, and creating it by hand now would point at nothing.

For reference, Cloudflare's current dashboard path for that later step is **Networking >
Tunnels > Create a tunnel**, then on the tunnel's **Routes** tab **Add route > Published
application**, where you pick the subdomain and domain and enter the local service URL. The
domain must already be on Cloudflare. Use a single-level subdomain such as `api.example.com`,
because Cloudflare says a multi-level subdomain needs an Advanced Certificate. I could not
confirm from Cloudflare's own docs that tunnels are free on every plan, so confirm that on the
create-tunnel screen before relying on it. Third-party sources say they are.

### 1.5 Write it down

In the planner, row 5, enter:

```
Domain: example.com (Cloudflare Registrar, DNS on Cloudflare)
Hostname: api.example.com
```

Also note which Cloudflare account owns it. Your existing Worker deployments
(`kth1022.workers.dev`) already use a Cloudflare account, so use that same one.

### Done when

- [ ] The domain shows *Active* in your Cloudflare dashboard.
- [ ] You chose the `api.` hostname.
- [ ] Auto-renew is on and two-factor sign-in is on.

---

## Part 2: Email provider and sender (decision 6)

### Why a provider, and why not Gmail

Knurl will send login links and opt-in notices. Self-hosting a mail server is a reliability
project of its own, so the plan uses a transactional email service. Do not send from your
personal Gmail:

- Gmail caps and throttles automated sending and can lock the account.
- The message would say it comes from your personal address instead of the app.
- Your Vaultwarden Gmail app password is for the password manager. Keep it separate.

A login email that lands in spam locks people out of recovery, so deliverability matters more
than price here.

### 2.1 Choose a provider

All of these send over an API and need you to prove you own the sending domain. Any works.

| Provider | Good for |
|----------|----------|
| Provider | Free plan | Paid entry | Verdict |
|----------|-----------|------------|---------|
| **Resend** | 3,000 emails a month, capped at 100 a day, 3 domains, 30-day log retention, 10 requests a second | Pro $20 a month for 50,000 emails, 10 domains, no daily cap | **Pick this.** Simple setup, domain-restricted sending keys. |
| Postmark | 100 emails a month, hard stop at the limit | Basic about $15 for 10,000 *(third-party)* | Great reputation, but the free plan is too small for login links. |
| Brevo | 300 emails a day, "Sent with Brevo" footer on free plan emails | Paid tiers vary by source | Works, heavier interface, footer on login emails is unattractive. |
| Amazon SES | No longer a SES-specific free tier for new accounts per AWS; new accounts start in a sandbox | $0.10 per 1,000 on pay-as-you-go; new bundled plans since 2026-07-21 | Overkill for a family. |

Resend's pages treat user-triggered mail such as password resets as transactional and covered
by the free quota. They do not name login links specifically, but nothing excludes them.

Resend's daily cap resets at midnight UTC. If Knurl ever sent more than 100 login emails in
one day the rest would be refused, so keep that in mind when we design rate limits.

### 2.2 Create the account

1. Sign up with an address you control long term, and turn on two-factor sign-in.
2. Record the login in Vaultwarden.
3. Do not create the API key yet. Wait for 2.4.

### 2.3 Add and verify the sending domain

Send from a subdomain such as `mail.<your-domain>` instead of the bare domain. That keeps the
email reputation and DNS records separate from anything else on the domain, and it avoids
clashing with existing mail records.

1. In the Resend dashboard open the **Domains** page and click **Add Domain**. Enter
   `mail.<your-domain>`. Resend itself recommends a subdomain over the root domain.
2. Open the **Records** tab for the domain. Resend lists the records to add, as `TXT` and
   `MX` or `CNAME` records for SPF and DKIM. The exact names and values are generated for you
   and must be copied exactly.
3. In Cloudflare go to the **DNS Records** page, choose **Add record**, pick the **Type**,
   fill in the fields from Resend, and **Save**. Copy and paste, because one wrong character
   fails verification.
4. Set **Proxy status** to **DNS only** for any email `CNAME`. Resend's docs say proxying (the
   orange cloud) prevents verification from completing.
5. Back in Resend, wait for the domain to verify. Resend says it often verifies within 15
   minutes and can occasionally take up to 72 hours. After 72 hours press **Restart
   verification**.

Then add a `DMARC` record. Resend says to do this after the domain verifies. In Cloudflare add
a `TXT` record named `_dmarc` (shown as `_dmarc.<your-domain>`) with a value such as:

```
v=DMARC1; p=none; rua=mailto:<an address you read>
```

Start at `p=none` to watch reports, and tighten to `quarantine` later once real mail passes.

### 2.4 Choose the sender address

Use a no-reply style address on the verified subdomain:

`no-reply@mail.<your-domain>`  (display name: `Knurl`)

It does not need a real mailbox, since nobody should reply to a login link. If you want
replies to reach you, set a `Reply-To` on a mailbox you already read, and keep that out of the
`From` address.

### 2.5 Create the API key (securely)

1. In the Resend dashboard create an API key named `knurl-api` with **Sending access**, and
   restrict it to your `mail.<your-domain>` domain. Resend allows the domain restriction only
   with sending access. You can edit the permission and domain later in the dashboard.
2. **Do not paste it into chat or into a file in the repo.** When we reach implementation I
   will request it through the secure input prompt, which stores it where only the API reads
   it. The plan's secret table lists this as a sending-only credential.
3. Keep a copy in Vaultwarden, HomeOps organization.

### 2.6 Prove it works

1. Use Resend's test send or a one-line API call to send a message from
   `no-reply@mail.<your-domain>` to your own Gmail.
2. In Gmail open the message, choose **Show original**, and confirm these three lines say
   `PASS`:
   - `SPF: PASS`
   - `DKIM: PASS`
   - `DMARC: PASS`
3. Check it arrived in the inbox, not spam. If it went to spam, reread 2.3, confirm the DKIM
   records are DNS only, and give a new domain a day to build reputation.

### 2.7 Write it down

In the planner, row 6, enter:

```
Provider: Resend
Sender: no-reply@mail.example.com
Domain verified: yes (SPF, DKIM, DMARC pass)
```

### Done when

- [ ] The provider shows the sending domain as verified.
- [ ] A test email reached Gmail with SPF, DKIM and DMARC all `PASS`.
- [ ] The API key is created with sending-only permission and saved in Vaultwarden.

---

## Common problems

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| Cloudflare says the domain is *Pending* | Nameservers at the registrar not changed yet | Change them and wait. Check with `nslookup -type=NS example.com`. |
| Provider will not verify the domain | A DNS record has a typo, or a `CNAME` is proxied | Recopy the records and set email `CNAME`s to DNS only. |
| Test email lands in spam | New sending domain, missing DMARC, or failed DKIM | Fix DKIM, add DMARC, send a few more normal messages over a day. |
| Existing email stopped working | An old `MX` or SPF record was lost when moving DNS | Restore the records from the old DNS host. This is why Part 2 uses its own subdomain. |
| Someone could register the domain after it lapses | Auto-renew off | Turn auto-renew on. |

## What I do versus what you do

- **You:** create the Cloudflare account, buy or move the domain, create the email provider
  account, add the DNS records, and press Verify. These need your payment and logins.
- **Me, once rows 5 and 6 are filled in:** create the tunnel and DNS route for
  `api.<your-domain>`, wire the API to the provider, request the API key through secure input,
  and run the deliverability test from plan steps 1 and 4.

Nothing here is deployed or made public by completing this guide. It only prepares the two
things that need you.
