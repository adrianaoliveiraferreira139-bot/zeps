export const API_BASE = import.meta.env.VITE_API_URL ||
  (import.meta.env.MODE === 'development' ? 'http://localhost:3001' : window.location.origin)

export async function parseApiResponse(response) {
  const text = await response.text()
  if (!text) {
    return {}
  }

  const trimmedText = text.trim()
  if (trimmedText.startsWith('<!DOCTYPE') || trimmedText.startsWith('<html')) {
    return {
      message: 'Resposta HTML inesperada do servidor. Verifique a URL da API e se o backend está ativo.',
      html: trimmedText
    }
  }

  try {
    return JSON.parse(text)
  } catch {
    return { message: text }
  }
}
