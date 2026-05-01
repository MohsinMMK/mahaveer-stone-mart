export const contactLinks = {
  // TODO: Replace 0000000000 with real WhatsApp/phone number from Google Business listing
  whatsapp: 'https://wa.me/910000000000?text=Hi%20Mahaveer%20Stone%20Mart%2C%20I\'m%20interested%20in%20your%20stone%20collection.',
  call: 'tel:+910000000000',
  visit: '#showroom',
}

export const businessAddress = {
  street: 'Ground floor, Pillar No 255, Attapur',
  city: 'Hyderabad',
  area: 'Rajendernagar',
  pincode: '500048',
  state: 'Telangana',
  country: 'India',
  full: 'Ground floor, Pillar No 255, Attapur, Rajendernagar, Hyderabad – 500048, Telangana, India',
}

export const businessDetails = {
  name: 'Mahaveer Stone Mart',
  gst: '36CQWPK9792H1ZQ',
  established: 2017,
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.0!2d78.43!3d17.36!2m3!1f0!2f0!3f0!3m3!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb96a000000000%3A0x0!2sAttapur%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1700000000000',
  googleMapsLink: 'https://maps.google.com/?q=Attapur,Hyderabad,Telangana',
}

export function getWhatsAppLink(message: string) {
  // TODO: Update phone number when real number is available
  return `https://wa.me/910000000000?text=${encodeURIComponent(message)}`
}
