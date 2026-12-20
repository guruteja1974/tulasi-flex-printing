import { BUSINESS_CONFIG } from '../constants/appConstants.js';

export function createWhatsAppUrl(message, number = BUSINESS_CONFIG.whatsappNumber) {
  const digits = String(number ?? '').replace(/\D/g, '');
  if (!/^\d{8,15}$/.test(digits)) {
    return '';
  }

  const text = String(message ?? '').trim();
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
