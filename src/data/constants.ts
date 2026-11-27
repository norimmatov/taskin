export const CONTACT = {
  phoneRaw: '+998557060030',
  phoneDisplay: '+998 55 706 00 30',
  whatsappUrl: 'https://wa.me/998557060030',
  telegramUrl: 'https://t.me/+998557060030',
  plusCode: 'JXPF+R4 Samarkand',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=JXPF%2BR4+Samarkand+Uzbekistan',
  yandexGoUrl:
    'https://yandex.uz/maps/?text=Namozgoh+Street+Samarkand+Taskin',
} as const;

export const PRICING = {
  standardPerKgUzs: 40000,
  expressPerKgUzs: 60000,
  hotelDeliveryFeeUzs: 25000,
  uzsPerUsd: 12800,
  uzsPerEur: 13600,
} as const;

export const ASSETS = {
  heroAtelier: '/src/assets/images/hero_laundry_atelier_1795800680195.jpg',
  dryCleaning: '/src/assets/images/service_dry_cleaning_1795800681048.jpg',
  washAndFold: '/src/assets/images/service_fold_kilo_1795800680976.jpg',
  hotelDelivery: '/src/assets/images/samarkand_hotel_delivery_1795800681138.jpg',
} as const;

export function formatUzs(amount: number): string {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function buildWhatsAppLink(message: string): string {
  return `${CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildTelegramShareLink(message: string): string {
  return `https://t.me/share/url?url=${encodeURIComponent(
    'https://maps.google.com/?q=JXPF%2BR4+Samarkand'
  )}&text=${encodeURIComponent(message)}`;
}
