# SammieDigital website

Static multi-page site: HTML5, CSS3, vanilla JS (no build step). Deploys to Vercel as-is.

## Routes
/, /services, /services/{gohighlevel-crm, workflow-automation, lead-management, ai-integration, website-and-funnel-development},
/industries, /industries/{contractors, roofing-hvac, real-estate, marketing-agencies}, /solutions, /about, /pricing,
/insights, /insights/{why-contractors-lose-leads, gohighlevel-for-contractor-pipelines, business-processes-you-can-automate, crm-vs-spreadsheet},
/contact, /book-a-call, /portfolio, /privacy-policy, /terms-of-service, /cookie-policy, 404. Also sitemap.xml, robots.txt.
/get-started and /process redirect (see vercel.json).

## Local testing
`npx serve .` (clean URLs) or any static server. Opening files directly will not resolve `/assets/...` paths.

## Deploy
Push the folder to GitHub, import the repo in Vercel (framework preset: Other). No build command.

## Enquiry form (needs credentials)
`/api/enquiry.js` is a Vercel function using Resend. Set env vars in Vercel: `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` (a verified sender).
Without them the form falls back to opening a prepared email. It never shows a fake success.

## Placeholders to complete
Founder photo; calendar embed on /book-a-call (GoHighLevel/Calendly); legal pages (items in [brackets], legal review); analytics (add after updating the cookie policy);
LinkedIn/X links (removed until real); 4 upcoming articles.
