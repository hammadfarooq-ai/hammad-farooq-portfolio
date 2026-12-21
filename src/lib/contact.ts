/** Contact form rules, shared by the browser form and the API route so both agree. */

export const contactLimits = { name: 100, email: 254, subject: 150, message: 5000 } as const;

export type ContactField = keyof typeof contactLimits;
export type ContactInput = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const contactFields = Object.keys(contactLimits) as ContactField[];

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

/** One line, no control characters: keeps values safe to use in email headers. */
const singleLine = (v: string) => v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim();
/** Keeps line breaks and tabs, drops every other control character. */
const multiLine = (v: string) =>
  v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim();

/** Trims and cleans untrusted input. Anything that isn't a string becomes empty. */
export function cleanContact(raw: Record<string, unknown>): ContactInput {
  const text = (k: ContactField) => (typeof raw[k] === "string" ? (raw[k] as string) : "");
  return {
    name: singleLine(text("name")),
    email: singleLine(text("email")),
    subject: singleLine(text("subject")),
    message: multiLine(text("message")),
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.name) errors.name = "Please enter your name.";
  if (!input.email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(input.email)) errors.email = "Please enter a valid email address.";
  if (!input.subject) errors.subject = "Please add a subject.";
  if (!input.message) errors.message = "Please write a message.";
  for (const k of contactFields) {
    if (!errors[k] && input[k].length > contactLimits[k]) errors[k] = `Please keep this under ${contactLimits[k]} characters.`;
  }
  return errors;
}
