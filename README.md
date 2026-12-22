# MiFam — Grow smarter, rooted in Sierra Leone

A responsive Next.js, TypeScript and Tailwind CSS website concept for MiFam. Its visual system pairs a bold, blue-led editorial layout with MiFam's own green accents and branding. The landing page includes a locally focused app illustration, an interactive crop dashboard, a searchable marketplace preview, and a small farming-guidance demo.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run build` to create a production build, `npm run start` to serve it, `npm run lint` to run ESLint, and `npm run typecheck` to run TypeScript checks.

## Contact email delivery

The Grow With Us contact form sends messages through EmailJS to MiFam. Configure these variables in `.env.local` and in the deployment platform's environment settings:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`: EmailJS service ID.
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`: EmailJS template ID.
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`: EmailJS public key.
- `EMAILJS_PRIVATE_KEY`: EmailJS private key. Keep this server-side; never use a `NEXT_PUBLIC_` prefix for it.

Use `.env.example` as the variable-name template. For Vercel, add all four variables in **Project Settings → Environment Variables** for the environments you deploy (Production, and Preview if applicable), then redeploy; Vercel does not read your local `.env.local` file. In the EmailJS template, set the recipient to `{{to_email}}`, Reply-To to `{{reply_to}}`, and include `{{message}}` in the message body. The endpoint sets `to_email` to `mansarayumar12@gmail.com`. Restart the Next.js development server after changing `.env.local`. Without all four settings, the form reports that email sending is not configured.

## Prototype limitations

- The phone and field artwork are CSS illustrations; no external image service is required.
- GSAP and ScrollTrigger provide restrained hero and scroll-entry motion; reduced-motion preferences are respected.
- The typeface uses Manrope when available, with system sans-serif fallbacks.
- Crop examples are illustrative, not verified live marketplace listings.
- The assistant uses a small local demo knowledge base. It is not a connected AI model and does not replace local agriculture extension advice.
- Contact email delivery requires the EmailJS configuration above.
- Weather, accounts, and marketplace services are not connected.
- The Privacy, Terms, Refund, and Cookie pages describe this prototype, not a connected mobile app or a compliance certification. The cookie preference control records choices in first-party browser storage for 180 days; no optional analytics or advertising trackers are connected. Verify live hosting, EmailJS/mailbox retention, and legal requirements before production use.
