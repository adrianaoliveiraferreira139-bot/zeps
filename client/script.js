async function login() {
  const email = document.getElementById('email').value
  const password = document.getElementById('password').value

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    })

    const data = await response.json()

    if (data.success) {
      alert('Login realizado 🚀')
      window.location.href = 'dashboard.html'
    } else {
      alert('Email ou senha inválidos')
    }

  } catch (error) {
    alert('Erro ao conectar com servidor')
  }
}