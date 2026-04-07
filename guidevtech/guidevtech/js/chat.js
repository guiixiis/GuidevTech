// ===== CHAT.JS — GuidevTech Live Chat Widget =====

(function initChat() {
  const fab = document.getElementById('chatFab');
  const widget = document.getElementById('chatWidget');
  const closeBtn = document.getElementById('chatClose');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSend');
  const messages = document.getElementById('chatMessages');
  const quickReplies = document.getElementById('quickReplies');
  if (!fab) return;

  let isOpen = false;

  function openChat() {
    isOpen = true;
    widget.classList.add('open');
    fab.style.opacity = '0.5';
    fab.style.transform = 'scale(0.95)';
    setTimeout(() => input.focus(), 300);
  }

  function closeChat() {
    isOpen = false;
    widget.classList.remove('open');
    fab.style.opacity = '';
    fab.style.transform = '';
  }

  fab.addEventListener('click', () => isOpen ? closeChat() : openChat());
  closeBtn.addEventListener('click', closeChat);

  // Quick replies
  document.querySelectorAll('.quick-reply').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = btn.getAttribute('data-msg');
      addMessage(msg, 'user');
      quickReplies.style.display = 'none';
      setTimeout(() => botReply(msg), 800);
    });
  });

  function addMessage(text, type) {
    const msg = document.createElement('div');
    msg.classList.add('chat-msg', type);
    msg.innerHTML = `<span>${text}</span>`;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
    return msg;
  }

  function addTyping() {
    const typing = document.createElement('div');
    typing.classList.add('chat-msg', 'bot', 'typing-indicator');
    typing.innerHTML = `<span style="display:flex;gap:4px;padding:4px 0">
      <span style="width:6px;height:6px;background:var(--text2);border-radius:50%;animation:typing 1.2s infinite;display:block"></span>
      <span style="width:6px;height:6px;background:var(--text2);border-radius:50%;animation:typing 1.2s infinite;animation-delay:0.2s;display:block"></span>
      <span style="width:6px;height:6px;background:var(--text2);border-radius:50%;animation:typing 1.2s infinite;animation-delay:0.4s;display:block"></span>
    </span>`;
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;
    return typing;
  }

  function botReply(userMsg) {
    const typing = addTyping();
    const delay = 800 + Math.random() * 600;

    setTimeout(() => {
      typing.remove();
      const reply = getReply(userMsg.toLowerCase());
      addMessage(reply, 'bot');
    }, delay);
  }

  function getReply(msg) {
    if (msg.includes('suporte') || msg.includes('técnico') || msg.includes('ajuda') || msg.includes('problema'))
      return 'Certo! Para abrir um ticket de suporte, clique em "Acessar Painel" no menu. Um técnico especializado estará com você em até 15 minutos. 🚀';
    if (msg.includes('plano') || msg.includes('preço') || msg.includes('valor') || msg.includes('custo'))
      return 'Temos 3 planos: Básico (R$49/mês), Profissional (R$149/mês) e Empresarial (R$349/mês). Quer que eu te explique cada um?';
    if (msg.includes('atendente') || msg.includes('humano') || msg.includes('pessoa'))
      return 'Vou te conectar com um especialista agora! Por favor, aguarde um instante... 👨‍💻';
    if (msg.includes('horário') || msg.includes('funciona') || msg.includes('disponível'))
      return 'Nosso suporte funciona 24 horas por dia, 7 dias por semana. Nos planos Profissional e Empresarial, a resposta é em até 15 minutos!';
    if (msg.includes('segurança') || msg.includes('vírus') || msg.includes('malware'))
      return 'Temos especialistas em segurança digital disponíveis agora. Posso abrir um ticket urgente para você. Qual o problema específico?';
    if (msg.includes('obrigad') || msg.includes('valeu') || msg.includes('tudo bem'))
      return 'Fico feliz em ajudar! 😊 Se precisar de mais alguma coisa, é só falar. Estamos aqui 24/7!';
    if (msg.includes('oi') || msg.includes('olá') || msg.includes('boa') || msg.includes('hello'))
      return 'Olá! 👋 Seja bem-vindo à GuidevTech! Como posso te ajudar hoje? Temos suporte em redes, segurança, cloud e muito mais!';
    // default
    const defaults = [
      'Entendido! Vou encaminhar sua mensagem para nosso time técnico. Posso te perguntar: qual dispositivo ou sistema está com problema?',
      'Que bom que entrou em contato! 😊 Pode me dar mais detalhes sobre o que está acontecendo? Assim consigo te direcionar melhor.',
      'Certo! Nossa equipe pode te ajudar com isso. Prefere continuar por aqui ou abrir um ticket no painel para acompanhar melhor?'
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
  }

  // Send message
  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    input.value = '';
    botReply(text);
  }

  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

})();
