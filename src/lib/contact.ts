export const SUPPORT_EMAIL = "loveverse.support@gmail.com" as const;
export const BUSINESS_EMAIL = "myloveverse.business@gmail.com" as const;

export function buildMailtoLink(email: string, subject: string, body?: string) {
  const params = new URLSearchParams({ subject });

  if (body) {
    params.set("body", body);
  }

  return `mailto:${email}?${params.toString()}`;
}
