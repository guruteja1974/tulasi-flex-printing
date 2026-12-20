export const APP_NAME =
  import.meta.env.VITE_APP_NAME || 'Tulasi Flex Printing & Arts';

function readPublicUrl(value) {
  if (!value) {
    return '';
  }

  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch {
    return '';
  }
}

function getMapPreviewTileUrl(value) {
  const url = new URL(value);
  const query = url.searchParams.get('query') || url.searchParams.get('q') || '';
  const match = query.match(/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);
  if (!match) {
    return '';
  }

  const latitude = Number(match[1]);
  const longitude = Number(match[2]);
  if (
    !Number.isFinite(latitude)
    || latitude < -85.05112878
    || latitude > 85.05112878
    || !Number.isFinite(longitude)
    || longitude < -180
    || longitude > 180
  ) {
    return '';
  }

  const zoom = 14;
  const scale = 2 ** zoom;
  const x = Math.floor(((longitude + 180) / 360) * scale);
  const latitudeRadians = (latitude * Math.PI) / 180;
  const y = Math.floor(
    ((1 - Math.asinh(Math.tan(latitudeRadians)) / Math.PI) / 2) * scale,
  );
  return `https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`;
}

const businessPhone = (import.meta.env.VITE_BUSINESS_PHONE || '').trim();
const whatsappNumber = (import.meta.env.VITE_WHATSAPP_PHONE_NUMBER || '').replace(/\D/g, '');
const businessEmail = (import.meta.env.VITE_BUSINESS_EMAIL || '').trim();
const businessMapUrl =
  readPublicUrl(import.meta.env.VITE_BUSINESS_MAP_URL)
  || 'https://www.google.com/maps/search/?api=1&query=16.8942777%2C80.0980183';

export const BUSINESS_CONFIG = Object.freeze({
  name: APP_NAME,
  phone: businessPhone,
  phoneHref: businessPhone ? `tel:${businessPhone.replace(/[^\d+]/g, '')}` : '',
  whatsappNumber: /^\d{8,15}$/.test(whatsappNumber) ? whatsappNumber : '',
  email: businessEmail,
  address:
    import.meta.env.VITE_BUSINESS_ADDRESS?.trim()
    || 'Hyderabad Road, Jaggayyapeta, NTR District, Andhra Pradesh – 521175, India.',
  mapUrl: businessMapUrl,
  mapPreviewTileUrl: getMapPreviewTileUrl(businessMapUrl),
  socials: Object.freeze({
    instagram: readPublicUrl(import.meta.env.VITE_INSTAGRAM_URL),
    facebook: readPublicUrl(import.meta.env.VITE_FACEBOOK_URL),
    youtube: readPublicUrl(import.meta.env.VITE_YOUTUBE_URL),
  }),
});

export const WHATSAPP_PHONE_NUMBER = BUSINESS_CONFIG.whatsappNumber;
