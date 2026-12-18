/** Lista de e-mails que viram admin automaticamente. */

function splitEmails(raw: string | undefined) {
  if (!raw) return [];
  return raw
    .split(/[,;\s]+/)
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function getBootstrapAdminEmails() {
  const fromList = splitEmails(process.env.ADMIN_BOOTSTRAP_EMAILS);
  const single = (process.env.ADMIN_BOOTSTRAP_EMAIL || "marianowictor@gmail.com")
    .trim()
    .toLowerCase();
  const set = new Set<string>([...fromList, single]);
  return [...set];
}

export function isBootstrapAdminEmail(email: string) {
  return getBootstrapAdminEmails().includes(email.trim().toLowerCase());
}
