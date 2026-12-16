# Kanhaiya Kunj Heritage Guest House

Website for Kanhaiya Kunj Heritage Guest House in Govardhan, Mathura. It includes room information, guest-house photos, booking enquiries, directions, and guest accounts.

## Run locally

Requirements: Node.js 22.12 or later and npm.

```sh
npm install
npm run dev
```

The development server prints the local website URL. The SQLite account database is created automatically at `data/kanhaiya-kunj-auth.sqlite` on first signup. Keep the `data` directory on a persistent disk when hosting the Node server; the SQLite file contains guest account records and is excluded from Git.

## Guest accounts

Signup and sign-in use the site's own Node.js backend. Passwords are stored as salted scrypt hashes, and login sessions use HTTP-only, SameSite cookies. No external authentication account or API key is required.

Email-based password reset is not configured because no email delivery service is connected. Guests who need password help can contact the front desk at **+91 97193 78899**.

## Property details

- Address: Sonkh Bypass Road, Govardhan, Mathura, Uttar Pradesh
- Phone / WhatsApp: +91 97193 78899
- Instagram: [@kanhaiya_kunj_goverdhan](https://www.instagram.com/kanhaiya_kunj_goverdhan/)
- Directions: [Google Maps](https://maps.app.goo.gl/5VRZDYYEKVQ8Bd5R8?g_st=aw)

## Build

```sh
npm run build
npm run preview
```

The app uses TanStack Start, React, TypeScript, Tailwind CSS, and a Node.js server runtime.
