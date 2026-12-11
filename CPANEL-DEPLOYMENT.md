# Baduz — cPanel production deployment

## Architecture

- Frontend: React 19 + React Router, compiled by Vite into static `dist/` assets.
- Web server: Apache/cPanel serves the static files and uses `.htaccess` to route client-side paths to `index.html`.
- Enquiry API: PHP 8.4 at `/api/enquiries.php` calls Resend over HTTPS.
- No Node.js app, Passenger process, Next.js server, or server-side rendering is needed on cPanel.

## Release procedure

On a workstation with Node.js 22.6+:

```bash
npm install
npm run build
```

The build runs `scripts/check-site.mjs` first. It must report 18 categories, 209 sub-types, zero unapproved records and successful brand/contrast/catalogue/poster checks. Upload the **contents** of `dist/` to the domain document root, not the `dist` folder itself.

Expected document-root structure:

```text
public_html/
  index.html
  .htaccess
  assets/                 # Vite-generated JS/CSS bundles
  media/                  # Approved website media
  api/
    enquiries.php
```

Do not upload the source tree, `node_modules`, `.env` files or private config into `public_html`.

## Private Resend configuration

Create `/home/CPANEL_USERNAME/baduz-private-config.php` (one directory above `public_html`) using the example `baduz-private-config.php.example`:

```php
<?php
return [
    'RESEND_API_KEY' => 're_your_real_secret_key',
    'BADUZ_FROM_EMAIL' => 'Baduz Website <enquiries@baduz.co.ke>',
    'BADUZ_ENQUIRY_TO' => ['info@baduz.co.ke', 'enquiry@baduz.co.ke'],
];
```

Replace the sender with an address on the domain verified in Resend. Do not use the example sender until Resend confirms the domain and sender are verified. Restrict file permissions to the cPanel account (typically 0600).

The PHP API sends to both confirmed recipient addresses and sets the visitor's email as Reply-To. It validates required fields, email, telephone and consent; enforces a 24 KB body limit; silently accepts the honeypot; and rate-limits each IP to five submissions per 15 minutes using a temporary file outside the document root.

## DNS / email prerequisites

Resend must show the sending domain as verified. Publish only the exact records supplied by Resend at the authoritative DNS provider. Do not remove or overwrite the domain's existing MX, mail, SPF, DKIM or DMARC records unless the DNS provider's instructions specifically require a coordinated change. A website can render while email delivery is still unconfigured; the form will return a clear service-unavailable response until the private key and verified sender are configured.

## Verification checklist

- [ ] `https://baduz.co.ke/` loads over HTTPS.
- [ ] `/about`, `/industrial-supplies`, category and subtype routes load directly and survive refresh.
- [ ] Engineering, Construction and Fabrication routes load directly.
- [ ] All media files return HTTP 200 (no 404s).
- [ ] Contact form validation works and sends a real test email to both recipients.
- [ ] Quote form sends selected division/category/sub-type and quote-list details.
- [ ] Reply-To is the visitor's submitted email.
- [ ] Invalid email, missing consent, oversized body and repeated submissions are rejected.
- [ ] API key is outside `public_html` and not present in browser bundles or repository history.

Do not declare the launch complete until the live form has been tested end-to-end after Resend verification.
