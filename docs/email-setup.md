# Company email setup (Hostinger Email)

Norvane's mailboxes run on Hostinger Email. The website already uses these addresses, set in `src/config.ts`:

| Address | Purpose |
| --- | --- |
| `hello@` | Enquiries and the contact form |
| `careers@` | Job applications |
| `privacy@` | Privacy requests, as named in the privacy policy |

One paid mailbox is enough to start: create `hello@` as the mailbox, and `careers@` and `privacy@` as aliases or forwarders that deliver into it.

## 1. Buy the domain

Domain availability checked on 9 Dec 2026: `norvane.com` and `norvane.com.au` are already registered. `norvane.au` is available but needs an Australian presence, such as an ABN, to register. `norvanetech.com` and `norvane.tech` are also available. If you choose a domain other than `norvane.au`, update `domain`, `url` and the email addresses in `src/config.ts`, `site` in `astro.config.mjs`, and `public/robots.txt`.

## 2. Create the mailbox in Hostinger

hPanel → Emails → add your domain → create `hello@yourdomain`. Then add the aliases or forwarders for `careers@` and `privacy@`.

## 3. Add the DNS records

If the domain's nameservers point to Hostinger, the Domain settings page under your email domain can add these automatically. Otherwise add them wherever the DNS is hosted (for example Vercel, if you buy the domain there).

| Type | Host | Value | Priority |
| --- | --- | --- | --- |
| MX | `@` | `mx1.hostinger.com` | 5 |
| MX | `@` | `mx2.hostinger.com` | 10 |
| TXT (SPF) | `@` | `v=spf1 include:_spf.mail.hostinger.com ~all` | |
| CNAME (DKIM) | as shown in hPanel → Emails → Domain settings | as shown in hPanel | |
| TXT (DMARC) | `_dmarc` | `v=DMARC1; p=none; rua=mailto:hello@yourdomain` | |

Start DMARC at `p=none` to collect reports, then move to `p=quarantine` once a few weeks of mail pass SPF and DKIM.

If you later add another sending service (for example a form or newsletter tool), merge it into the single SPF record rather than adding a second one: `v=spf1 include:_spf.mail.hostinger.com include:other.provider ~all`.

## 4. Check it

Send a test message to an outside address, check it arrives in the inbox rather than spam, and confirm the status in hPanel → Emails → Domain settings shows all records as valid.

## Contact form delivery

The contact form posts to `PUBLIC_FORM_ENDPOINT` when it is set (any form service that accepts JSON, such as Formspree or Web3Forms, pointed at `hello@`). Until then it opens the visitor's email app with the message filled in. Set the variable in Vercel's project settings, or in a `.env` file before building for Hostinger.
