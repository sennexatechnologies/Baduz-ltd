# Build status for this handoff

The application architecture has been converted from the Next.js server deployment to a Vite static frontend plus PHP enquiry endpoint for standard cPanel hosting.

The approved content gate and PHP syntax check pass. The complete Vite production bundle has **not** been generated in this environment because the package registry could not be reached (`EAI_AGAIN registry.npmjs.org`) during dependency installation. Therefore this source handoff is not yet an upload-ready `dist/` release. On a workstation with npm registry access, run `npm install` and `npm run build`; then verify the generated `dist/` before uploading it.
