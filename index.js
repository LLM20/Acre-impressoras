// Rolagem suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Animação fade-in
const elements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
});
elements.forEach(el => observer.observe(el));

// Envio do formulário via WhatsApp
document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const problema = document.getElementById("problema").value.trim();
  const numeroTelefone = "5568992406032";
  const mensagem = encodeURIComponent(`Olá! Meu nome é ${nome}. Tenho o seguinte interesse/problema: ${problema}. Por favor, entre em contato!`);
  window.open(`https://wa.me/${numeroTelefone}?text=${mensagem}`, "_blank");
  e.target.reset();
});

// Chatbot
let chatVisible = false;
function toggleChat() {
  chatVisible = !chatVisible;
  document.getElementById('chatBody').style.display = chatVisible ? 'flex' : 'none';
  document.getElementById('chatInput').style.display = chatVisible ? 'flex' : 'none';
}

function sendMessage() {
  const input = document.getElementById('userInput');
  const message = input.value.trim();
  if (!message) return;
  appendMessage('user', message);
  input.value = '';
  setTimeout(() => appendMessage('bot', gerarRespostaSimples(message)), 600);
}

function appendMessage(type, text) {
  const msg = document.createElement('div');
  msg.className = `chat-message ${type}`;
  msg.textContent = text;
  document.getElementById('chatBody').appendChild(msg);
  document.getElementById('chatBody').scrollTop = document.getElementById('chatBody').scrollHeight;
}

function gerarRespostaSimples(pergunta) {
  const lower = pergunta.toLowerCase();
  if (lower.includes('instalar') || lower.includes('driver')) return "Para instalar sua impressora, baixe o driver no site oficial do fabricante.";
  if (lower.includes('limpar')) return "Use a função de limpeza automática no software da impressora.";
  if (lower.includes('wifi') || lower.includes('conectar')) return "Para conectar ao Wi-Fi, acesse o menu de rede na tela da impressora.";
  if (lower.includes('tinta')) return "Para trocar a tinta, abra a tampa e insira o novo cartucho corretamente.";
  return "Ainda estou aprendendo! Posso te ajudar com instalação, limpeza e conexão.";
}
