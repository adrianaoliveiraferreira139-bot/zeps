import ZepsLogo from './ZepsLogo'
import '../styles/Auth.css'

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-layout">
      <div className="auth-left">
        <div className="auth-hero">
          <div className="brand">
            <ZepsLogo size="large" />
            <h1>ZEPS</h1>
          </div>
          <h2 className="hero-title">Mensagens rápidas, design moderno</h2>
          <p className="hero-desc">Conecte-se com amigos, grupos e comunidades — privacidade e velocidade.</p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          {title && <h3 className="auth-title">{title}</h3>}
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
          <div className="auth-children">{children}</div>
        </div>
        <div className="auth-footer">Já tem conta? Faça login ou volte ao início.</div>
      </div>
    </div>
  )
}
