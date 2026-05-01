export const contactLinks = {
  whatsapp: 'https://wa.me/910000000000?text=Hi%20Mahaveer%20Stone%20Mart%2C%20I\'m%20interested%20in%20your%20stone%20collection.',
  call: 'tel:+910000000000',
  visit: '#visit-showroom-placeholder',
}

export function getWhatsAppLink(message: string) {
  return `https://wa.me/910000000000?text=${encodeURIComponent(message)}`
}
