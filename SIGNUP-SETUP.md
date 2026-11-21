# Script beta signup

The homepage and /script use /api/script-signup. No email is sent by signing up; the contact is saved in a dedicated Resend segment for a later launch broadcast.

1. Create a free Resend account. Create a segment named Script public beta.
2. Set server-only RESEND_API_KEY (with contact access) and RESEND_SCRIPT_SEGMENT_ID in Vercel. For local development, put them in .env.local. Never use NEXT_PUBLIC_ for these values.
3. Verify the bias.pub sending domain in Resend before sending announcements.
4. Redeploy, then test with an address you own and confirm it appears in the Script segment. Repeat the signup to verify it remains a single contact.
5. Send the eventual announcement as a Resend Broadcast restricted to this segment, with unsubscribe support. This code does not send broadcasts automatically.

Missing configuration or provider errors return a visible failure, never a false success. Existing unsubscribed contacts are not resubscribed. The form has explicit consent, a honeypot and same-origin checks. Configure hosting rate limits before public launch; these checks are not a distributed rate limiter or proof of email ownership.

API references: https://resend.com/docs/api-reference/contacts/create-contact and https://resend.com/docs/api-reference/contacts/add-contact-to-segment

## Contact form

/contact posts to /api/contact. Set RESEND_API_KEY with sending access and RESEND_CONTACT_FROM to a sender on your verified domain, for example BIAS Website <website@bias.pub>. The recipient is fixed to info@bias.pub and the subject is fixed to website inquiry. Reply-To is the visitor's validated address. The message is sent as plain text.

The form includes a server-validated arithmetic question and an off-screen honeypot. These deter simple bots, not targeted automation. No contact messages are sent until the sender and API key are configured. Provider failures preserve the entered message and show an error.
