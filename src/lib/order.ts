export const products = ['milk', 'ghee', 'dahi', 'lassi'] as const;
export type Product = typeof products[number];

export function normalizeDigits(value: string) {
  return value.replace(/[०-९]/g, digit => String(digit.charCodeAt(0) - 0x966));
}

export function validateContact(name: string, phone: string, address: string) {
  if (name.trim().length < 2 || name.length > 100) return 'invalidName';
  if (!/^[6-9]\d{9}$/.test(phone)) return 'invalidPhone';
  if (address.length > 500 || !/(?:^|\D)[1-9]\d{5}(?!\d)/.test(address) ||
      !/\p{L}/u.test(address)) return 'invalidAddress';
}

export function normalizePhone(value: string) {
  return normalizeDigits(value).replace(/[\s()-]/g, '').replace(/^(?:\+?91|0)(?=\d{10}$)/, '');
}
