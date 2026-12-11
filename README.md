# Baduz Ltd — production website source (cPanel / PHP)

This release preserves the approved React website and converts its delivery architecture for standard cPanel hosting: Vite builds a static frontend, React Router handles the existing page routes, Apache rewrites direct route requests to `index.html`, and PHP 8.4 handles enquiry delivery through Resend. No persistent Node.js application is required on the hosting account.

## Requirements

- Build workstation: Node.js 22.6+ and npm.
- cPanel hosting: PHP 8.1+ (the supplied host reports PHP 8.4.28), HTTPS, outbound HTTPS access to `api.resend.com`, and PHP JSON/OpenSSL support.
- Resend sending domain verified and a private API key.

## Build locally

```bash
npm install
npm run build
```

The content gate must report 18 categories, 209 sub-types and zero unapproved records. Vite writes the finished site to `dist/`; the `public/` directory (including media, `.htaccess` and `api/enquiries.php`) is copied into that output.

## cPanel deployment

1. Build the project on a workstation with Node.js and npm. Do not try to run a Node application on the cPanel host.
2. Upload the contents of `dist/` to the domain's `public_html/` directory (or the document root assigned to `baduz.co.ke`).
3. Keep `api/enquiries.php` at `public_html/api/enquiries.php` and `.htaccess` at the document root.
4. Create the private config file described in `BADUZ_ENQUIRY_SETUP.md` one directory above the document root. Never place the API key in `public_html`.
5. Enable PHP 8.4 for the domain and verify JSON and OpenSSL are enabled. The PHP endpoint uses PHP's HTTPS stream transport, so cURL is not required.
6. Enable HTTPS and force HTTPS in cPanel/hosting settings after the certificate is active.
7. Test homepage, direct route refreshes, media, contact form and quote form on the live domain.

## cPanel Git deployment

The included `.cpanel.yml` copies the already-built `dist/` folder to `public_html`. Replace `CPANEL_USERNAME` with the real account username. Build and commit/push the `dist/` folder before using cPanel Git deployment. This avoids requiring Node.js on the hosting server.

## Contact details

- WhatsApp: +254 112738100
- Email: info@baduz.co.ke and enquiry@baduz.co.ke

These values are sourced from the approved company contact data. No API key or sender secret belongs in browser code.
