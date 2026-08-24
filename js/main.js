// Chat Widget
function toggleChat() {
  const chatContainer = document.getElementById('chatContainer');
  chatContainer.style.display = chatContainer.style.display === 'none' ? 'block' : 'none';
}

function sendMessage() {
  const chatInput = document.getElementById('chatInput');
  const message = chatInput.value.trim();
  
  if (message) {
    addMessageToChat(message, 'sent');
    chatInput.value = '';

    // Redirigir a WhatsApp con el mensaje
    const phone = '¡#@$*&%‡†!';
    const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');

    setTimeout(() => {
      addMessageToChat('Te redirigimos a WhatsApp para continuar la conversación. 💬', 'received');
    }, 600);
  }
}

function addMessageToChat(message, type) {
  const chatMessages = document.getElementById('chatMessages');
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  
  messageDiv.innerHTML = `
    <div class="message-content">
      ${message}
    </div>
    <div class="message-time">
      ${new Date().toLocaleTimeString()}
    </div>
  `;
  
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Back to Top Button
window.addEventListener('scroll', function() {
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    if (window.pageYOffset > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
});

const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Navbar Scroll (en todas las páginas con navbar)
const navbar = document.querySelector('.navbar');
if (navbar) {
  const toggleNavbarScroll = function() {
    navbar.classList.toggle('scrolled', window.pageYOffset > 50);
  };

  window.addEventListener('scroll', toggleNavbarScroll, { passive: true });
  toggleNavbarScroll();
}

// Form Submission - Netlify Forms
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Validar el formulario
    if (!this.checkValidity()) {
      e.stopPropagation();
      this.classList.add('was-validated');
      return;
    }

    // Verificar honeypot
    const botField = this.querySelector('[name="bot-field"]');
    if (botField && botField.value) {
      return;
    }

    // Mostrar spinner
    const submitBtn = document.getElementById('submitBtn');
    const btnSpinner = document.getElementById('btnSpinner');
    const btnIcon = document.getElementById('btnIcon');
    const btnText = document.getElementById('btnText');
    const formStatus = document.getElementById('formStatus');

    submitBtn.disabled = true;
    if (btnSpinner) btnSpinner.classList.remove('d-none');
    if (btnIcon) btnIcon.classList.add('d-none');
    if (btnText) btnText.textContent = 'Enviando...';
    if (formStatus) formStatus.textContent = '';

    const formData = new FormData(this);
    const params = new URLSearchParams(formData);

    if (!params.has('form-name')) {
      params.append('form-name', 'contacto');
    }

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
      });

      if (response.ok) {
        this.reset();
        this.classList.remove('was-validated');
        if (formStatus) {
          formStatus.style.color = '#28a745';
          formStatus.textContent = '¡Mensaje enviado con éxito!';
        }
      } else {
        if (formStatus) {
          formStatus.style.color = '#dc3545';
          formStatus.textContent = `Error del servidor (Código: ${response.status}).`;
        }
      }
    } catch (error) {
      console.error('Error:', error);
      if (formStatus) {
        formStatus.style.color = '#dc3545';
        formStatus.textContent = 'Error de conexión. Inténtalo de nuevo.';
      }
    } finally {
      submitBtn.disabled = false;
      if (btnSpinner) btnSpinner.classList.add('d-none');
      if (btnIcon) btnIcon.classList.remove('d-none');
      if (btnText) btnText.textContent = 'Enviar Mensaje';
    }
  });
}

// Initialize AOS
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true
  });
}