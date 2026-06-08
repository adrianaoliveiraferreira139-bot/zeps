// Determine the API base URL based on environment
let API_BASE_URL;

// Check if VITE_API_URL is explicitly set
if (import.meta.env.VITE_API_URL) {
  API_BASE_URL = import.meta.env.VITE_API_URL;
} 
// Development mode
else if (import.meta.env.MODE === 'development') {
  API_BASE_URL = 'http://localhost:3001';
}
// Production mode - require explicit VITE_API_URL or warn
else {
  // For production, we need an explicit API URL
  // If not provided, try common deployment URLs
  const hostname = window.location.hostname;
  
  if (hostname === 'zeps.netlify.app') {
    // If the site is hosted at zeps.netlify.app and there's no VITE_API_URL,
    // assume the backend is available at the same origin (useful when backend
    // is proxied or functions are mounted under the same domain).
    API_BASE_URL = window.location.origin;
    console.info('ℹ️ Host is zeps.netlify.app — using same origin for API:', API_BASE_URL);
  } else {
    API_BASE_URL = 'http://localhost:3001';
  }
}

export const API_BASE = API_BASE_URL;

console.log('🔧 API_BASE configurada para:', API_BASE);
console.log('📱 Modo:', import.meta.env.MODE);
console.log('🌍 Origin:', window.location.origin);
console.log('🌐 Hostname:', window.location.hostname);
if (import.meta.env.VITE_API_URL) {
  console.log('✅ VITE_API_URL definida:', import.meta.env.VITE_API_URL);
}

export async function parseApiResponse(response) {
  const text = await response.text()
  if (!text) {
    return {}
  }

  const trimmedText = text.trim()
  if (trimmedText.startsWith('<!DOCTYPE') || trimmedText.startsWith('<html')) {
    console.error('❌ Servidor retornou HTML em vez de JSON:', trimmedText.substring(0, 100))
    return {
      message: 'Servidor retornou HTML. Backend pode estar fora do ar ou rota não existe.',
      html: trimmedText,
      status: response.status,
      statusText: response.statusText
    }
  }

  try {
    return JSON.parse(text)
  } catch (err) {
    console.error('❌ Erro ao fazer parse JSON:', err.message, 'Texto:', trimmedText.substring(0, 200))
    return { message: `Resposta inválida: ${text}`, error: true }
  }
}
