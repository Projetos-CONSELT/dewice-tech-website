export const LINKEDIN_URL =
  'https://www.linkedin.com/company/dewice-tech-automa%C3%A7%C3%A3o-industrial/people/'
export const WHATSAPP_NUMBER = '5534932295277'
export const PHONE = '(34) 3229-5277'
export const PHONE_TEL = '+553432295277'

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_WHATSAPP_URL = getWhatsAppUrl(
  'Olá, gostaria de falar com um especialista da Dewice Tech.'
)
