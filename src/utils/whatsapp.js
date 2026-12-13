import { SITE_CONFIG } from '../data/services'

export function buildWhatsAppUrl(customMessage, baseUrl) {
  const url = baseUrl || SITE_CONFIG.whatsappUrl
  const message = customMessage || SITE_CONFIG.defaultWhatsappMessage
  return `${url}?text=${encodeURIComponent(message)}`
}

export function formatContactToWhatsApp(
  { name, email, projectType, budget, description },
  baseUrl
) {
  const lines = [
    'Hello Saim! I visited your portfolio and would like to discuss a project.',
    '',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Project Type: ${projectType}`,
  ]

  if (budget && budget.trim()) {
    lines.push(`Budget: ${budget.trim()}`)
  }

  lines.push(`Project Details: ${description.trim()}`)
  return buildWhatsAppUrl(lines.join('\n'), baseUrl)
}
