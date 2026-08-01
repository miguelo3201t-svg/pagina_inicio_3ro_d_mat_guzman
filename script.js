document.addEventListener('DOMContentLoaded', () => {

  // --- 1. TRANSICIÓN SECUENCIAL CADA 2 SEGUNDOS ---
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  const slideIntervalTime = 3000; // 2 segundos

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      dots[i].classList.remove('active');
    });

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  const nextSlide = () => {
    showSlide(currentSlide + 1);
  };

  let slideTimer = setInterval(nextSlide, slideIntervalTime);

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      clearInterval(slideTimer);
      showSlide(index);
      slideTimer = setInterval(nextSlide, slideIntervalTime);
    });
  });

  // --- 2. FORMULARIO DE RESERVA ---
  const perfumeForm = document.getElementById('perfume-form');
  const btnCatalogo = document.getElementById('btn-catalogo');

  if (perfumeForm) {
    perfumeForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const familia = document.getElementById('familia').value;
      const concentracion = document.getElementById('concentracion').value;
      const tamanoSelect = document.getElementById('tamano');
      const tamanoTexto = tamanoSelect.options[tamanoSelect.selectedIndex].text;
      const precioUnitario = parseFloat(tamanoSelect.options[tamanoSelect.selectedIndex].dataset.price);
      const cantidad = parseInt(document.getElementById('cantidad').value);

      const total = precioUnitario * cantidad;

      alert(
        `¡Excelente elección!\n\n` +
        `Resumen de Selección:\n` +
        `- Familia: ${familia}\n` +
        `- Concentración: ${concentracion}\n` +
        `- Presentación: ${tamanoTexto}\n` +
        `- Cantidad: ${cantidad}\n\n` +
        `Total estimado: $${total} USD`
      );
    });
  }

  if (btnCatalogo) {
    btnCatalogo.addEventListener('click', () => {
      const coleccionesSection = document.getElementById('colecciones');
      if (coleccionesSection) {
        coleccionesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // --- 3. CHAT INTERACTIVO ---
  const floatingChat = document.getElementById('floating-chat');
  const chatModal = document.getElementById('chat-modal');
  const closeChat = document.getElementById('close-chat');
  const sendChat = document.getElementById('send-chat');
  const chatInput = document.getElementById('chat-input');
  const chatBody = document.getElementById('chat-body');
  const chatBadge = document.getElementById('chat-badge');

  if (floatingChat && chatModal) {
    floatingChat.addEventListener('click', () => {
      chatModal.classList.toggle('active');
      if (chatBadge) chatBadge.style.display = 'none';
    });
  }

  if (closeChat) {
    closeChat.addEventListener('click', () => {
      chatModal.classList.remove('active');
    });
  }

  const sendMessage = () => {
    const text = chatInput.value.trim();
    if (!text) return;

    appendMessage(text, 'user');
    chatInput.value = '';

    setTimeout(() => {
      let botReply = "Con gusto le brindamos información sobre las notas olfativas de nuestros extractos de diseñador.";
      const lowerText = text.toLowerCase();

      if (lowerText.includes('chanel')) {
        botReply = "Chanel N°5 destaca por sus notas de Aldehídos, Jazmín de Grasse y Vainilla.";
      } else if (lowerText.includes('dior')) {
        botReply = "Sauvage de Dior combina Bergamota de Reggio di Calabria con especias y Ambroxan.";
      } else if (lowerText.includes('versace')) {
        botReply = "Versace Eros resalta con Menta fresca, Manzana Verde y Haba Tonka.";
      } else if (lowerText.includes('precio')) {
        botReply = "Nuestros precios van desde $20 (15ml) hasta $75 (100ml).";
      }

      appendMessage(botReply, 'bot');
    }, 800);
  };

  const appendMessage = (text, sender) => {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('chat-message', sender);
    msgDiv.textContent = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  if (sendChat) sendChat.addEventListener('click', sendMessage);
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }

});
document.addEventListener("DOMContentLoaded", function () {
  const brandCards = document.querySelectorAll(".brand-card");
  const modal = document.getElementById("perfume-modal");
  const closeModalBtn = document.getElementById("close-perfume-modal");
  const modalBuyBtn = document.getElementById("modal-buy-btn");

  // Elementos internos del modal
  const modalImg = document.getElementById("modal-img");
  const modalBrand = document.getElementById("modal-brand");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalSalida = document.getElementById("modal-salida");
  const modalCorazon = document.getElementById("modal-corazon");
  const modalFondo = document.getElementById("modal-fondo");
  const modalPrice = document.getElementById("modal-price");

  // Evento Clic en cada tarjeta
  brandCards.forEach((card) => {
    card.addEventListener("click", () => {
      // Cargar datos del dataset de la tarjeta
      modalImg.src = card.dataset.img;
      modalBrand.textContent = card.dataset.brand;
      modalTitle.textContent = card.dataset.title;
      modalDesc.textContent = card.dataset.desc;
      modalSalida.textContent = card.dataset.salida;
      modalCorazon.textContent = card.dataset.corazon;
      modalFondo.textContent = card.dataset.fondo;
      modalPrice.textContent = card.dataset.price;

      // Abrir modal
      modal.classList.add("active");
    });
  });

  // Cerrar Modal con el botón X
  closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  // Cerrar Modal si se hace clic fuera del contenido
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });

  // Acción del botón Comprar dentro del Modal
  modalBuyBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    
    // Desplazamiento suave hacia el formulario de reserva/compra
    const selectorBar = document.getElementById("selector-bar");
    if (selectorBar) {
      selectorBar.scrollIntoView({ behavior: "smooth" });
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {

  // 1. MODAL PARA TARJETAS DE MARCAS (DESIGNER)
  const brandCards = document.querySelectorAll('.brand-card');
  const perfumeModal = document.getElementById('perfume-modal');
  const closeModalBtn = document.getElementById('close-perfume-modal');

  brandCards.forEach(card => {
    card.addEventListener('click', () => {
      document.getElementById('modal-title').innerText = card.dataset.title || '';
      document.getElementById('modal-brand').innerText = card.dataset.brand || '';
      document.getElementById('modal-price').innerText = card.dataset.price || '';
      document.getElementById('modal-img').src = card.dataset.img || '';
      document.getElementById('modal-desc').innerText = card.dataset.desc || '';
      document.getElementById('modal-salida').innerText = card.dataset.salida || 'N/A';
      document.getElementById('modal-corazon').innerText = card.dataset.corazon || 'N/A';
      document.getElementById('modal-fondo').innerText = card.dataset.fondo || 'N/A';

      perfumeModal.style.display = 'flex';
    });
  });

  closeModalBtn.addEventListener('click', () => {
    perfumeModal.style.display = 'none';
  });

  window.addEventListener('click', (e) => {
    if (e.target === perfumeModal) {
      perfumeModal.style.display = 'none';
    }
  });


  // 2. SLIDESHOW SECUENCIAL
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  setInterval(nextSlide, 2500);


  // 3. SECCIÓN INTERACTIVA DE COLECCIONES (CONFIGURADOR)
  const interactiveOptions = document.querySelectorAll('.interactive-option');
  const workspace = document.getElementById('interactive-workspace');
  const workspaceTitle = document.getElementById('interactive-title');
  const customSelect = document.getElementById('custom-option-select');
  const closeWorkspaceBtn = document.getElementById('close-workspace-btn');
  const confirmOrderBtn = document.getElementById('confirm-order-btn');

  interactiveOptions.forEach(option => {
    option.addEventListener('click', () => {
      const type = option.dataset.type;

      workspace.style.display = 'block';
      workspace.scrollIntoView({ behavior: 'smooth' });

      customSelect.innerHTML = '';

      if (type === 'autor') {
        workspaceTitle.innerText = 'PERSONALIZAR: EXTRACTO DE AUTOR';
        customSelect.innerHTML = `
          <option value="Oud Real & Resinas Orientales">Oud Real & Resinas Orientales ($85.00)</option>
          <option value="Rosa Macerada & Ámbar Gris">Rosa Macerada & Ámbar Gris ($80.00)</option>
          <option value="Vainilla Negra & Maderas Nobles">Vainilla Negra & Maderas Nobles ($90.00)</option>
        `;
      } else if (type === 'personalizacion') {
        workspaceTitle.innerText = 'CREADOR DE PERFUME A MEDIDA';
        customSelect.innerHTML = `
          <option value="Base Cítrica + Notas Amaderadas">Base Cítrica + Notas Amaderadas ($95.00)</option>
          <option value="Base Gourmand + Notas Especiadas">Base Gourmand + Notas Especiadas ($95.00)</option>
          <option value="Base Floral + Acordes de Cuero">Base Floral + Acordes de Cuero ($100.00)</option>
        `;
      } else if (type === 'sets') {
        workspaceTitle.innerText = 'CONFIGURADOR DE SETS Y REGALOS';
        customSelect.innerHTML = `
          <option value="Duo Set: 100ml + Atomizador">Duo Set: 100ml + Atomizador Recargable ($110.00)</option>
          <option value="Tríptico de Colección">Tríptico de Colección: 3x30ml Extractos ($125.00)</option>
          <option value="Luxury Box">Luxury Box: Perfume + Vela Aromática Premium ($140.00)</option>
        `;
      }
    });
  });

  closeWorkspaceBtn.addEventListener('click', () => {
    workspace.style.display = 'none';
  });

  confirmOrderBtn.addEventListener('click', () => {
    const title = workspaceTitle.innerText;
    const selectedOption = customSelect.value;
    const engraving = document.getElementById('custom-engraving').value;

    alert(`¡Pedido Registrado con Éxito!\n\nSección: ${title}\nSelección: ${selectedOption}\nGrabado: ${engraving ? engraving : 'Sin grabado'}`);
  });


  // 4. CHAT INTERACTIVO FLOTANTE
  const floatingChat = document.getElementById('floating-chat');
  const chatModal = document.getElementById('chat-modal');
  const closeChat = document.getElementById('close-chat');
  const sendChat = document.getElementById('send-chat');
  const chatInput = document.getElementById('chat-input');
  const chatBody = document.getElementById('chat-body');

  floatingChat.addEventListener('click', () => {
    chatModal.style.display = chatModal.style.display === 'flex' ? 'none' : 'flex';
  });

  closeChat.addEventListener('click', () => {
    chatModal.style.display = 'none';
  });

  sendChat.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user';
    userMsg.innerText = text;
    chatBody.appendChild(userMsg);

    chatInput.value = '';
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'chat-message bot';
      botMsg.innerText = "¡Gracias por contactarnos! Un asesor te responderá enseguida sobre esa fragancia.";
      chatBody.appendChild(botMsg);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 1000);
  }

});