# Baduz enquiry delivery — PHP 8.4 / Resend

The Contact and Request a Quote forms submit JSON to `POST /api/enquiries.php`. The PHP endpoint validates the submission and sends it to `info@baduz.co.ke` and `enquiry@baduz.co.ke` through Resend. The visitor email is set as Reply-To. No visitor form content is stored in a database.

## 1. Verify the sending domain

In Resend, add `baduz.co.ke` (or the approved sending subdomain) and publish the exact DNS records Resend provides at the authoritative DNS host. Do not remove the existing MX, SPF, DKIM or DMARC records without checking for conflicts and preserving current mail delivery. Wait until Resend reports the domain verified.

## 2. Create an API key

Create a Resend API key with permission to send email. Keep it secret.

## 3. Create the private PHP config

Copy `baduz-private-config.php.example` to `/home/CPANEL_USERNAME/baduz-private-config.php`, one directory above `public_html`. Add the real API key and a sender address on the verified domain:

```php
<?php
return [
    'RESEND_API_KEY' => 're_...',
    'BADUZ_FROM_EMAIL' => 'Baduz Website <enquiries@baduz.co.ke>',
    'BADUZ_ENQUIRY_TO' => ['info@baduz.co.ke', 'enquiry@baduz.co.ke'],
];
```

Use the actual cPanel username. Never put this file inside `public_html`, never add the real key to `.env` shipped to the browser, and never paste it into a public repository. Set restrictive file permissions (typically 0600).

## 4. PHP requirements

Select PHP 8.4.28 for the domain. JSON and OpenSSL extensions must be enabled, and the host must allow outbound HTTPS requests to `api.resend.com`. The endpoint uses PHP's HTTPS stream transport; cURL and mbstring are not required.

## 5. Test both forms

After deploying over HTTPS and verifying the sender domain, submit one contact enquiry and one quote request. Confirm both emails arrive at the two recipient addresses and Reply-To is the visitor's email. Also test invalid details, missing consent and repeated submissions. A browser success message is shown only when Resend accepts the email request.

## Troubleshooting

- `503`: private config is missing/incorrect, required values are absent, or PHP cannot use the required HTTPS transport.
- `502`: Resend rejected the message, sender is not verified, or outbound HTTPS failed. Inspect PHP error logs and Resend email logs.
- `429`: five submissions from the same IP in 15 minutes; wait and retry.
- No email: check Resend logs, spam/quarantine, recipient values and sender-domain verification.

The enquiry endpoint does not support file attachments. Do not invite visitors to submit sensitive documents through it.
