import { useState } from 'react'
import '../styles/Login.css'
import AuthLayout from './AuthLayout'
import ZepsLogo from './ZepsLogo'
import { API_BASE, parseApiResponse } from '../api'

function Login({ onLogin, onGoToRegister }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [recoveryData, setRecoveryData] = useState({
    email: '',
    code: '',
    password: '',
    confirmPassword: ''
  })
  const [recoveryMode, setRecoveryMode] = useState(false)
  const [recoveryStep, setRecoveryStep] = useState('request')
  const [apiError, setApiError] = useState('')
  const [infoMessage, setInfoMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleRecoveryChange = (e) => {
    const { name, value } = e.target
    setRecoveryData(prev => ({ ...prev, [name]: value }))
    if (apiError) setApiError('')
    if (infoMessage) setInfoMessage('')
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setApiError('')
    setInfoMessage('')
    setIsLoading(true)

    try {
      const loginUrl = `${API_BASE}/api/auth/login`
      console.log('🔐 Tentando login em:', loginUrl)
      console.log('📧 Email:', formData.email)
      
      const response = await fetch(loginUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      console.log('📡 Resposta recebida - Status:', response.status, 'StatusText:', response.statusText)
      
      const data = await parseApiResponse(response)
      console.log('📦 Dados parseados:', data)
      
      if (!response.ok) {
        const errorMsg = data.message || data.error || response.statusText || 'Erro desconhecido'
        console.error('❌ Erro no login:', errorMsg)
        throw new Error(errorMsg)
      }

      if (!data.token) {
        console.error('❌ Token não retornado pela API')
        throw new Error('Servidor não retornou token de autenticação')
      }

      console.log('✅ Login bem-sucedido! Token:', data.token.substring(0, 20) + '...')
      localStorage.setItem('authToken', data.token)
      onLogin(data.user)
    } catch (err) {
      console.error('🚨 Erro na função de login:', err)
      const detailedError = err.message || 'Erro ao fazer login. Verifique o console para mais detalhes.'
      setApiError(detailedError)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRecoveryRequest = async (e) => {
    e.preventDefault()
    setApiError('')
    setInfoMessage('')
    setIsLoading(true)

    if (!recoveryData.email) {
      setApiError('Informe seu email para recuperar a conta')
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch(`${API_BASE}/api/auth/recover-request`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: recoveryData.email.toLowerCase() })
      })

      const data = await parseApiResponse(response)
      if (!response.ok) {
        throw new Error(data.message || data.error || response.statusText || 'Erro ao solicitar recuperação')
      }

      setInfoMessage(`${data.message} Use o email de verificação ${data.supportEmail}.`)
      setRecoveryStep('verify')
    } catch (err) {
      setApiError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    setApiError('')
    setInfoMessage('')
    setIsLoading(true)

    if (!recoveryData.email || !recoveryData.code || !recoveryData.password) {
      setApiError('Preencha email, código e nova senha')
      setIsLoading(false)
      return
    }

    if (recoveryData.password !== recoveryData.confirmPassword) {
      setApiError('As senhas não coincidem')
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch(`${API_BASE}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: recoveryData.email.toLowerCase(),
          code: recoveryData.code,
          newPassword: recoveryData.password
        })
      })

      const data = await parseApiResponse(response)
      if (!response.ok) {
        throw new Error(data.message || data.error || response.statusText || 'Erro ao redefinir senha')
      }

      setInfoMessage(data.message || 'Senha redefinida com sucesso. Agora faça login.')
      setRecoveryMode(false)
      setRecoveryStep('request')
      setRecoveryData({ email: '', code: '', password: '', confirmPassword: '' })
    } catch (err) {
      setApiError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleStartRecovery = () => {
    setRecoveryMode(true)
    setRecoveryStep('request')
    setApiError('')
    setInfoMessage('')
    setRecoveryData({ email: '', code: '', password: '', confirmPassword: '' })
  }

  const handleCancelRecovery = () => {
    setRecoveryMode(false)
    setRecoveryStep('request')
    setApiError('')
    setInfoMessage('')
    setRecoveryData({ email: '', code: '', password: '', confirmPassword: '' })
  }

  return (
    <AuthLayout title="Entrar" subtitle="Acesse sua conta ZEPS">
      <ZepsLogo size="small" showText={false} />
      {recoveryMode ? (
        <form onSubmit={recoveryStep === 'request' ? handleRecoveryRequest : handleResetPassword}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={recoveryData.email}
              onChange={handleRecoveryChange}
              disabled={isLoading}
            />
          </div>

          {recoveryStep === 'verify' && (
            <>
              <div className="form-group">
                <label>Código de verificação</label>
                <input
                  type="text"
                  name="code"
                  value={recoveryData.code}
                  onChange={handleRecoveryChange}
                  disabled={isLoading}
                />
              </div>
              <div className="form-group">
                <label>Nova senha</label>
                <input
                  type="password"
                  name="password"
                  value={recoveryData.password}
                  onChange={handleRecoveryChange}
                  disabled={isLoading}
                />
              </div>
              <div className="form-group">
                <label>Confirmar nova senha</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={recoveryData.confirmPassword}
                  onChange={handleRecoveryChange}
                  disabled={isLoading}
                />
              </div>
            </>
          )}

          {apiError && <p className="error-banner">{apiError}</p>}
          {infoMessage && <p className="success-banner">{infoMessage}</p>}

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading
              ? recoveryStep === 'request'
                ? 'Enviando...'
                : 'Redefinindo...'
              : recoveryStep === 'request'
                ? 'Enviar código'
                : 'Redefinir senha'}
          </button>

          <button type="button" className="btn-secondary" onClick={handleCancelRecovery} disabled={isLoading}>
            Voltar ao login
          </button>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Email"
            onChange={handleInputChange}
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            placeholder="Senha"
            onChange={handleInputChange}
          />

          {apiError && <p className="error-banner">{apiError}</p>}
          {infoMessage && <p className="success-banner">{infoMessage}</p>}

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? 'Entrando...' : 'Entrar'}
          </button>

          <button type="button" className="btn-secondary" onClick={onGoToRegister}>
            Criar conta
          </button>

          <button type="button" className="btn-tertiary" onClick={handleStartRecovery}>
            Esqueci minha senha
          </button>
        </form>
      )}
    </AuthLayout>
  )
}

export default Login