export const contact = {
  name: 'leninsio',
  email: 'hello@lenin.dev',
  whatsapp: '584141292162',
} as const;

export function emailUrl() {
  return `mailto:${contact.email}`;
}

export function whatsappUrl(text: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
