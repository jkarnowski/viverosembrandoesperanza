// Nursery contact details, used across the site.
// TODO before launch: register viverosembrandoesperanza.cl and create the hola@ mailbox,
// and replace the WhatsApp placeholder with the real number.

export const site = {
  name: 'Vivero Sembrando Esperanza',
  /** Legal name (razón social) and RUT, shown in the footer once set (Ley 19.496 / SERNAC). */
  legalName: '',
  rut: '',
  email: 'hola@viverosembrandoesperanza.cl',
  /** Digits only, with country code, no "+" (used for wa.me links). TODO: real number. */
  whatsapp: '56900000000',
  /** Only the town is published; the exact location is sent when a visit is confirmed. */
  address: {
    city: 'Villarrica, Región de La Araucanía',
    country: 'Chile',
  },
  /** Leave empty until the account exists; the footer link is hidden when empty. */
  instagram: '',
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
