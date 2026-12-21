export const CONTACT_EMAIL = "danishmoosashameem@gmail.com";

export interface MailLinks { mailto: string; gmail: string; }

/** Build pre-filled mailto + Gmail compose links for the postcard form. */
export function buildMailLinks(name: string, email: string, message: string): MailLinks {
  const subject = encodeURIComponent(`Postcard from ${name} — via your portfolio`);
  const body = encodeURIComponent(
    `Dear dansk,\n\n${message}\n\n— ${name}${email ? `\nReply to: ${email}` : ""}`,
  );
  return {
    mailto: `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${subject}&body=${body}`,
  };
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
