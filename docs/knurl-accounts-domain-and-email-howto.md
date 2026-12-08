# How To: Decisions 5 and 6 (Domain, Hostname, Email Provider)

These are the two rows in the accounts decision sheet that only you can answer, because
they need your accounts and a small purchase. Do this guide top to bottom, then type the
results into rows 5 and 6 of the planner
([knurl-accounts-planner.html](knurl-accounts-planner.html)).

Current prices, free-tier limits and menu names change. Where this guide gives a number or a
button name, confirm it on the provider's page before you pay.

**What you will end up with**

| Item | Example | Goes in |
|------|---------|---------|
| Domain | `example.com` | Row 5 |
| API hostname | `api.example.com` | Row 5 |
| Email provider | Resend | Row 6 |
| Sender address | `no-reply@mail.example.com` | Row 6 |
| Email provider API key | (secret) | Secure input, never chat |

**Time:** about 45 minutes, most of it waiting for DNS to update. **Cost:** a domain is
typically around ten dollars a year. The email provider's free tier is normally enough for a
family, because Knurl only sends a login link and an occasional notice. Check the limits.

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
3. Leave auto-renew on. A lapsed domain breaks login links and, worse, can be bought by someone
   else.

Pick a name that is short, neutral and not tied to one person, because family and testers will
see it in emails. Avoid putting your full name or address in it.

### 1.2 Check DNS is on Cloudflare

Open the domain in the Cloudflare dashboard and choose **DNS**. If you bought it at Cloudflare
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
| Resend | Simplest setup and a clean TypeScript API. My default pick. |
| Postmark | Strong reputation for fast, reliable login and receipt emails. |
| Brevo | Generous free allowance, a heavier interface. |
| Amazon SES | Cheapest at scale, more setup, new accounts start in a sandbox. |

If you have no preference, choose **Resend**. Whichever you pick, confirm on its pricing page
that the free tier covers a few hundred emails a month and that it allows magic-link
(transactional) mail.

### 2.2 Create the account

1. Sign up with an address you control long term, and turn on two-factor sign-in.
2. Record the login in Vaultwarden.
3. Do not create the API key yet. Wait for 2.4.

### 2.3 Add and verify the sending domain

Send from a subdomain such as `mail.<your-domain>` instead of the bare domain. That keeps the
email reputation and DNS records separate from anything else on the domain, and it avoids
clashing with existing mail records.

1. In the provider's dashboard choose **Domains > Add domain** and enter
   `mail.<your-domain>`.
2. The provider shows a short list of DNS records, usually:
   - **SPF**: a `TXT` record saying which servers may send.
   - **DKIM**: one or more `CNAME` or `TXT` records that sign each message.
   - Sometimes an `MX` record for bounce handling, on the same subdomain only.
3. In Cloudflare open **DNS > Records > Add record** and enter each one exactly as shown.
   Copy and paste, because one wrong character fails verification.
4. For any `CNAME` you add for email, set the proxy to **DNS only** (grey cloud). The orange
   cloud breaks DKIM.
5. Back in the provider, press **Verify**. It can pass within minutes or take hours. When every
   record shows verified, the domain is ready.

Optional but recommended: add a `DMARC` record so receivers know what to do with spoofed mail.
In Cloudflare add a `TXT` record named `_dmarc.<your-domain>` with a value such as:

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

1. In the provider's dashboard create an API key limited to **sending only**, named
   `knurl-api`.
2. **Do not paste it into chat or into a file in the repo.** When we reach implementation I
   will request it through the secure input prompt, which stores it where only the API reads
   it. The plan's secret table lists this as a sending-only credential.
3. Keep a copy in Vaultwarden, HomeOps organization.

### 2.6 Prove it works

1. Use the provider's **Send test email** or a one-line API call to send a message from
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
