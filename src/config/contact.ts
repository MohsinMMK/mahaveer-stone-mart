export const contactLinks = {
  // TODO: Replace 0000000000 with real WhatsApp/phone number from business owner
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
  brand: 'Mahaveer Stone',
  gst: '36CQWPK9792H1ZQ',
  established: 2017,
  gstRegDate: 'October 2017',
  legalStatus: 'Proprietorship',
  natureOfBusiness: 'Wholesale Trader & Retailer',
  employees: 'Up to 10',
  annualTurnover: '₹1.5 – 5 Crore',
  indiamartMemberSince: 'April 2015',
  shipsFrom: 'Hyderabad',
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.0!2d78.4257015!3d17.3385632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb962c6944c541%3A0x3c82a2aa0fe48026!2sMahaveer%20Stone%20Mart!5e0!3m2!1sen!2sin!4v1700000000000',
  googleMapsLink: 'https://www.google.com/maps/place/Mahaveer+Stone+Mart/@17.3385632,78.4257015,17z',
}

export const realProducts = [
  {
    name: 'Classic White Granite',
    type: 'Granite Slab',
    thickness: '15 mm',
    pricePerSqft: 200,
    finish: 'Polished',
    shape: 'Rectangular',
    usage: 'Flooring',
    color: 'Classic White',
    availability: 'In Stock',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/8/337607144/FY/YJ/TK/15126517/classic-white-granite-1000x1000.jpeg',
  },
  {
    name: 'Far East Granite',
    type: 'Granite Slab',
    thickness: '20 mm',
    pricePerSqft: 180,
    finish: 'Polished',
    shape: 'Rectangular',
    usage: 'Flooring',
    color: 'White',
    pattern: 'Far East',
    availability: 'In Stock',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/8/338317721/RU/VI/KU/15126517/far-east-granite-slab-1000x1000.jpg',
  },
  {
    name: 'Ivory White Granite',
    type: 'Granite Slab',
    thickness: '18 mm',
    pricePerSqft: 125,
    finish: 'Polished',
    shape: 'Rectangular',
    usage: 'Flooring',
    color: 'Ivory White',
    availability: 'In Stock',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/8/337790826/YB/VZ/YI/15126517/ivory-white-granite-1000x1000.jpeg',
  },
  {
    name: 'Asian Top Granite',
    type: 'Granite Slab',
    thickness: '14–18 mm',
    pricePerSqft: 120,
    finish: 'Polished',
    usage: 'Flooring',
    availability: 'In Stock',
    image: '', // No direct image found
  },
  {
    name: 'Mahogany Antique Marble',
    type: 'Marble Slab',
    thickness: '17 mm',
    pricePerSqft: 105,
    finish: 'Polished',
    usage: 'Flooring',
    color: 'Mahogany',
    availability: 'In Stock',
    image: '', // No direct image found
  },
] as const

export function getWhatsAppLink(message: string) {
  // TODO: Update phone number when real number is available
  return `https://wa.me/910000000000?text=${encodeURIComponent(message)}`
}
