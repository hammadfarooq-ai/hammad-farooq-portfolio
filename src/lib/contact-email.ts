import type { ContactInput } from "./contact";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Notification sent to the site owner, as HTML (tables + inline styles for email clients) and plain text. */
export function contactEmail({ name, email, subject, message }: ContactInput) {
  const text = [
    "New message from hammadfarooq.net",
    "",
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Subject: ${subject}`,
    "",
    message,
    "",
    "--",
    `Reply to this email to answer ${name} directly.`,
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#675f55;font-size:13px;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0;color:#16130f;font-size:15px;word-break:break-word">${value}</td></tr>`;

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f2eee6;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2eee6"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;border-top:4px solid #b53c0c">
<tr><td style="padding:28px 32px 8px"><p style="margin:0;color:#b53c0c;font-size:13px;font-weight:bold">Portfolio enquiry</p>
<h1 style="margin:6px 0 0;color:#16130f;font-size:22px;line-height:1.3">${escapeHtml(subject)}</h1></td></tr>
<tr><td style="padding:12px 32px"><table role="presentation" cellpadding="0" cellspacing="0">
${row("Name", escapeHtml(name))}
${row("Email", `<a href="mailto:${escapeHtml(encodeURI(email))}" style="color:#b53c0c">${escapeHtml(email)}</a>`)}
${row("Subject", escapeHtml(subject))}
</table></td></tr>
<tr><td style="padding:12px 32px 28px"><div style="border-top:1px solid #e9e4d9;padding-top:20px;color:#16130f;font-size:15px;line-height:1.6;word-break:break-word">${escapeHtml(message).replace(/\n/g, "<br>")}</div></td></tr>
<tr><td style="padding:16px 32px;border-top:1px solid #e9e4d9;color:#675f55;font-size:13px">Reply to this email to answer ${escapeHtml(name)} directly.</td></tr>
</table></td></tr></table></body></html>`;

  return { subject: `Portfolio: ${subject} (${name})`, text, html };
}
