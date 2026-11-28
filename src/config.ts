export const MAPS_URL = 'https://share.google/0ldfUOLK3HKaQs30n'

// Coordinates and address verified against the Google listing linked above.
const STORE_COORDINATES = '32.7476465,74.2799766'
export const STORE_ADDRESS = 'Saran Market, Tanda Rd, Karianwala, 50830, Pakistan'
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(STORE_COORDINATES)}&z=17&output=embed`
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(STORE_COORDINATES)}`

const configuredNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.trim() || '923086139401'

export const hasWhatsAppNumber = /^\d{7,15}$/.test(configuredNumber)
export const invalidWhatsAppNumber = configuredNumber !== '' && !hasWhatsAppNumber

if (invalidWhatsAppNumber) {
  console.error('VITE_WHATSAPP_NUMBER must contain 7 to 15 digits, including the country code.')
}

export function whatsappUrl(message: string) {
  const number = hasWhatsAppNumber ? configuredNumber : ''
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const generalEnquiry = whatsappUrl(
  'Hello Siddique Uniforms, I would like to enquire about uniforms.',
)
