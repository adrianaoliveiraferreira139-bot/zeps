import { useState, useEffect } from 'react'
import '../styles/Support.css'
import { API_BASE } from '../api'

function Support({ onBack }) {
  const [activeTab, setActiveTab] = useState('faq')
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [supportEmail, setSupportEmail] = useState('suporte.zeps@gmail.com')
  const [newTicket, setNewTicket] = useState({ subject: '', message: '' })

  useEffect(() => {
    // Obter email de suporte do servidor
    fetch(`${API_BASE}/api/support/info`)
      .then(res => res.json())
      .then(data => {
        if (data.email) {
          setSupportEmail(data.email)
        }
      })
      .catch(err => console.log('Usando email padrão:', err))
  }, [])

  const faqs = [
    {
      id: 1,
      question: 'Como criar uma conta?',
      answer: 'Clique no botão "Cadastro" na tela inicial, preencha seus dados e siga os passos. É rápido e fácil!'
    },
    {
      id: 2,
      question: 'Posso recuperar minha senha?',
      answer: 'Sim! Clique em "Esqueci minha senha" na tela de login e siga as instruções enviadas para seu email.'
    },
    {
      id: 3,
      question: 'As mensagens são criptografadas?',
      answer: 'Sim, utilizamos criptografia end-to-end para manter suas conversas seguras e privadas.'
    },
    {
      id: 4,
      question: 'Como faço para deletar minha conta?',
      answer: 'Vá para Configurações > Privacidade e Segurança > Deletar Conta. Seus dados serão removidos em 30 dias.'
    },
    {
      id: 5,
      question: 'Posso usar em múltiplos dispositivos?',
      answer: 'Sim! Você pode acessar sua conta em até 5 dispositivos simultaneamente.'
    },
    {
      id: 6,
      question: 'Como reportar um problema?',
      answer: 'Use a aba "Suporte" para abrir um ticket e nossa equipe responderá em até 24 horas.'
    }
  ]

  const tickets = [
    {
      id: 'TKT-001',
      subject: 'Não consigo enviar mensagens',
      status: 'resolvido',
      date: '2026-01-03'
    },
    {
      id: 'TKT-002',
      subject: 'Pergunta sobre privacidade',
      status: 'respondido',
      date: '2026-01-02'
    }
  ]

  return (
    <div className="support-container">
      <div className="support-header">
        <button className="back-btn" onClick={onBack}>← Voltar</button>
        <h1>❔ Suporte</h1>
        <div></div>
      </div>

      <div className="support-tabs">
        <button 
          className={`tab-btn ${activeTab === 'faq' ? 'active' : ''}`}
          onClick={() => setActiveTab('faq')}
        >
          ❓ FAQ
        </button>
        <button 
          className={`tab-btn ${activeTab === 'tickets' ? 'active' : ''}`}
          onClick={() => setActiveTab('tickets')}
        >
          🎫 Tickets
        </button>
        <button 
          className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
          onClick={() => setActiveTab('contact')}
        >
          ✉️ Contato
        </button>
      </div>

      <div className="support-content">
        {activeTab === 'faq' && (
          <div className="faq-section">
            <h2>Perguntas Frequentes</h2>
            <div className="faq-list">
              {faqs.map(faq => (
                <div key={faq.id} className="faq-item">
                  <button 
                    className="faq-question"
                    onClick={() => setSelectedTicket(selectedTicket === faq.id ? null : faq.id)}
                  >
                    <span>{faq.question}</span>
                    <span className="icon">{selectedTicket === faq.id ? '▼' : '▶'}</span>
                  </button>
                  {selectedTicket === faq.id && (
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tickets' && (
          <div className="tickets-section">
            <h2>Meus Tickets de Suporte</h2>
            {tickets.length === 0 ? (
              <div className="empty-tickets">
                <p>Você não tem tickets abertos</p>
              </div>
            ) : (
              <div className="tickets-list">
                {tickets.map(ticket => (
                  <div key={ticket.id} className="ticket-item">
                    <div className="ticket-info">
                      <h3>{ticket.subject}</h3>
                      <p className="ticket-id">{ticket.id}</p>
                    </div>
                    <div className="ticket-meta">
                      <span className={`status ${ticket.status}`}>{ticket.status}</span>
                      <span className="date">{new Date(ticket.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="contact-section">
            <h2>Abrir um Novo Ticket</h2>
            <form className="contact-form">
              <div className="form-group">
                <label>Assunto *</label>
                <input
                  type="text"
                  value={newTicket.subject}
                  onChange={(e) => setNewTicket(prev => ({ ...prev, subject: e.target.value }))}
                  placeholder="Descreva seu problema..."
                  maxLength="100"
                />
              </div>

              <div className="form-group">
                <label>Mensagem *</label>
                <textarea
                  value={newTicket.message}
                  onChange={(e) => setNewTicket(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Descreva detalhadamente o que aconteceu..."
                  maxLength="1000"
                  rows="6"
                />
                <span className="char-count">{newTicket.message.length}/1000</span>
              </div>

              <button type="submit" className="submit-btn">
                Enviar Ticket 📤
              </button>
            </form>

            <div className="contact-info">
              <h3>Outras Formas de Contato</h3>
              <div className="contact-item">
                <span>📧 Email de Suporte:</span>
                <p>
                  <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
                </p>
                <small>Para envio de códigos de verificação e atendimento ao cliente</small>
              </div>
              <div className="contact-item">
                <span>📱 WhatsApp:</span>
                <p>+55 (11) 99999-9999</p>
              </div>
              <div className="contact-item">
                <span>🕐 Horário:</span>
                <p>Segunda a Sexta, 9h às 18h</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Support
