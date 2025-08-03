/*
// ======== Configuración del loading =========
// ======== Configuración del loading =========
const loadingImageSrc = '/images/logo.png'; // Cambia esto por la ruta de tu imagen
const loadingDuration = 4400; // duración en milisegundos (ejemplo: 3000ms = 3 segundos)

// Asigna la imagen en el elemento
const loadingImage = document.getElementById('loadingImage');
loadingImage.src = loadingImageSrc;

// Mostrar y ocultar la pantalla de carga
window.addEventListener('load', () => {
  const loadingScreen = document.getElementById('loading');

  // La pantalla de carga ya está visible por defecto, la ocultamos después del tiempo
  setTimeout(() => {
    loadingScreen.style.display = 'none';
  }, loadingDuration);
});
// ======== Configuración del loading =========
// ======== Configuración del loading =========
*/


// ======== Falling numbers =========
// ======== Falling numbers =========
  // Función para crear números flotantes
  function createFallingNumber() {
    const container = document.querySelector('.falling-numbers');
    const number = document.createElement('div');

    const num = Math.random() < 0.5 ? 0 : 1;
    number.textContent = num;
    number.className = 'falling-number';

    const header = document.querySelector('header');
    const headerWidth = header.offsetWidth;
    const margin = 20;
    const zoneWidth = (headerWidth - 2 * margin) / 2;

    const side = Math.random() < 0.5 ? 'left' : 'right';

    let posX;
    if (side === 'left') {
      posX = Math.random() * zoneWidth + margin;
    } else {
      posX = Math.random() * zoneWidth + margin + zoneWidth;
    }

    number.style.left = `${posX}px`;
    number.style.top = `-50px`;
    container.appendChild(number);

    number.addEventListener('animationend', () => {
      if (container.contains(number)) {
        container.removeChild(number);
      }
    });
  }

  setInterval(createFallingNumber, 235);

 
// ======== Falling numbers =========
// ======== Falling numbers =========




// ======== MENU TOGGLE =========
// ======== MENU TOGGLE =========
 // Obtener elementos
const toggleBtn = document.getElementById('toggleBtn');
const stickyMenu = document.getElementById('stickyMenu');

// Mostrar u ocultar el menú al hacer clic en el botón
toggleBtn.addEventListener('click', () => {
  stickyMenu.classList.toggle('sticky-active');
});

// Opcional: gestionar la visibilidad del menú en scroll si quieres que aparezca solo después de cierto desplazamiento
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY || window.pageYOffset;
  const triggerPoint = 200; // ajusta a tu preferencia
  if (scrollY > triggerPoint) {
    // Puedes hacer que el botón sea fijo siempre, o solo en ciertos puntos
    // Aquí, simplemente no necesitas ocultarlo
  }
});

// Opcional: cerrar el menú al hacer clic en alguna opción en móvil
document.querySelectorAll('.menu-link').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 600) {
      stickyMenu.classList.remove('sticky-active');
    }
  });
});

// ======== MENU TOGGLE =========
// ======== MENU TOGGLE =========







// ======== EFECTO CARTA VISIBLE =========
// ======== EFECTO CARTA VISIBLE =========
 // Detectar cuando la sección entra en vista
  window.addEventListener('scroll', () => {
    const section = document.getElementById('cardSection');
    const rect = section.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;

    if (rect.top <= windowHeight - 50) {
      // Añadir la clase para activar la animación solo una vez
      section.classList.add('card-visible');
    }
  });  
// ======== EFECTO CARTA VISIBLE =========
// ======== EFECTO CARTA VISIBLE =========










// ======== SELECTION AND FORM =========
// ======== SELECTION AND FORM =========
 // Mostrar la sección de tickets al hacer clic en "Ingresar a la carta"
  document.getElementById('showTicketsBtn').addEventListener('click', () => {
    document.getElementById('cardSection').style.display = 'none'; // opcional, oculta la carta original
    document.getElementById('ticketSection').style.display = 'block'; // muestra la sección de compra
    
    // Opcional: desplazar hacia abajo
    document.getElementById('ticketSection').scrollIntoView({behavior: "smooth"});
  });

  // El resto de tu script permanece igual

  // Variables y funciones para la selección de tickets...
  const ticketInput = document.getElementById('ticketCount');
  const ticketsDisplay = document.getElementById('ticketsSelected');
  const usdDisplay = document.getElementById('usdPrice');
  const vesDisplay = document.getElementById('vesPrice');

  const quickButtons = document.querySelectorAll('.quick-buttons button');

  const selectionSummary = document.getElementById('selectionSummary');

  const buyTicketsBtn = document.getElementById('buyTicketsBtn');

  const purchaseFormDiv = document.getElementById('purchaseForm');

  const totalTicketsInput = document.getElementById('totalTickets');
  const totalUSDInput = document.getElementById('totalUSD');
  const totalVESInput = document.getElementById('totalVES');

  const orderForm = document.getElementById('orderForm');

  const paymentMethodsDiv = document.querySelector('.payment-methods');
  const paymentDetailsDiv = document.getElementById('paymentDetails');
  const selectedMethodSpan = document.getElementById('selectedMethod');
  const bankDetailsContent = document.getElementById('bankDetailsContent');

  const proofFileInput = document.getElementById('proofFile');

  const confirmationPopup = document.getElementById('confirmationPopup');

  let selectedPaymentMethod = '';


//Aumentar y Disminuir
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');

incrementBtn.addEventListener('click', () => {
  const currentCount = parseInt(ticketInput.value);
  updateSelection(currentCount + 1);
});

decrementBtn.addEventListener('click', () => {
  const currentCount = parseInt(ticketInput.value);
  updateSelection(currentCount - 1);
});




  // Funciones y eventos para manejo de tickets...
  function updateSelection(count) {
    if (count < 1) count = 1;
    if (count > 10000) count = 10000;
    ticketInput.value = count;
    updateDisplay();
  }

  function updateDisplay() {
    const count = parseInt(ticketInput.value);
    ticketsDisplay.textContent = `Tickets: ${count}`;
    const usdPrice = (count * 1).toFixed(2);
    const vesPrice = count * 140;
    usdDisplay.textContent = `USD: $${usdPrice}`;
    vesDisplay.textContent = `VES: Bs. ${vesPrice}`;
  }

  quickButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      updateSelection(parseInt(btn.dataset.value));
    });
  });

  ticketInput.addEventListener('input', () => {
    updateDisplay();
  });

  document.getElementById('buyTicketsBtn').addEventListener('click', () => {
    // Llenar los datos ocultos
    const count = parseInt(ticketInput.value);
    totalTicketsInput.value = count;
    totalUSDInput.value = (count * 1).toFixed(2);
    totalVESInput.value = count * 140;

    // Mostrar formulario de compra
    document.getElementById('purchaseForm').style.display = 'block';

    // Opcional: desplazarse hacia el formulario
    document.getElementById('purchaseForm').scrollIntoView({behavior: "smooth"});
  });

  // Selección de método de pago
  // Cuando el usuario selecciona un método de pago
document.querySelectorAll('.payment-method').forEach(div => {
  div.addEventListener('click', () => {
    selectedPaymentMethod = div.dataset.method;
    // Resaltar método seleccionado
    document.querySelectorAll('.payment-method').forEach(d => d.style.border = 'none');
    div.style.border = '2px solid #007bff';

    // Mostrar detalles del método
    document.getElementById('selectedMethod').textContent = selectedPaymentMethod;
    document.getElementById('paymentDetails').style.display = 'block';

    // Actualizar el importe total dependiendo del método
    updateImporteTotal();
    // Insertar detalles del método
    switch(selectedPaymentMethod) {
      case 'Pago Movil':
        bankDetailsContent.innerHTML = `
          <p>Banco Fondo Común (0151)</p>
          <p>V-27053243</p>
          <p>04242104172</p>
        `;
        break;
      case 'Zelle':
        bankDetailsContent.innerHTML = `
          <p>Email: anicova@gmail.com</p>
        `;
        break;
      case 'Binance':
        bankDetailsContent.innerHTML = `
          <p>Wallet Address: bnb1exampleaddressxyz</p>
        `;
        break;
      case 'Paypal':
        bankDetailsContent.innerHTML = `
          <p>PayPal Email: juanperez@gmail.com</p>
        `;
        break;
      default:
        bankDetailsContent.innerHTML = '';
    }
  });
});

// Función para actualizar el importe total en la sección "Importe total"
function updateImporteTotal() {
  const ticketCount = parseInt(document.getElementById('ticketCount').value);
  // Valor en USD y VES
  const usdAmount = (ticketCount * 1).toFixed(2);
  const vesAmount = ticketCount * 140;

  if (selectedPaymentMethod === 'Pago Movil') {
    document.getElementById('importeTotal').textContent = `Monto: Bs. ${vesAmount}`;
  } else {
    document.getElementById('importeTotal').textContent = `Monto: $${usdAmount}`;
  }
}

// También, para mantener actualizado el importe si el usuario cambia tickets o en quick buttons
function updateDisplay() {
  const count = parseInt(ticketInput.value);
  ticketsDisplay.textContent = `Tickets: ${count}`;
  const usdPrice = (count * 1).toFixed(2);
  const vesPrice = count * 140;
  usdDisplay.textContent = `Monto: $${usdPrice}`;
  vesDisplay.textContent = `Monto: Bs. ${vesPrice}`;

  // Actualizar el importe total en la sección de pago si ya hay método seleccionado
  if (document.getElementById('paymentDetails').style.display === 'block') {
    updateImporteTotal();
  }
}

// Y, cuando el usuario cambie la cantidad de tickets con los botones o input, también actualiza el importe total
ticketInput.addEventListener('input', () => {
  updateDisplay();
});


  

  document.getElementById('submitOrder').addEventListener('click', () => {
    // Validar formulario
    if (!selectedPaymentMethod) {
      alert('Por favor, selecciona un método de pago.');
      return;
    }
    const proofFile = proofFileInput.files[0];
    if (!proofFile) {
      alert('Por favor, sube tu comprobante.');
      return;
    }

    // Preparar datos
    const formData = new FormData();
    formData.append('fullName', document.getElementById('fullName').value);
    formData.append('phone', document.getElementById('phone').value);
    formData.append('email', document.getElementById('email').value);
    formData.append('tickets', totalTicketsInput.value);
    formData.append('usd', totalUSDInput.value);
    formData.append('ves', totalVESInput.value);
    formData.append('paymentMethod', selectedPaymentMethod);
    formData.append('proof', proofFile);

    // Enviar
    fetch('http://localhost:3001/submit', {
      method: 'POST',
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      if (data.message) {
        // Mostrar popup
        document.getElementById('confirmationPopup').style.display = 'flex';
      } else {
        alert('Error: ' + data.error);
      }
    })
    .catch(error => {
      alert('Ocurrió un error al enviar tu orden.');
      console.error(error);
    });
  });

  // Cerrar popup
  document.getElementById('closePopupBtn').addEventListener('click', () => {
    document.getElementById('confirmationPopup').style.display = 'none';
  });



  // BOTON SUBIR ARCHIVO
  //MOSTRAR NOMBRE DE ARCHIVO
  const fileInput = document.getElementById('proofFile');
const fileLabel = document.querySelector('.custom-file-label');

fileInput.addEventListener('change', () => {
  const fileName = fileInput.files.length > 0 ? fileInput.files[0].name : 'Ningún archivo seleccionado';
  // Puedes mostrar el nombre del archivo en algún elemento si quieres
  // Por ejemplo:
  let fileNameDisplay = document.getElementById('fileName');
  if (!fileNameDisplay) {
    fileNameDisplay = document.createElement('div');
    fileNameDisplay.id = 'fileName';
    fileLabel.parentNode.insertBefore(fileNameDisplay, fileLabel.nextSibling);
  }
  fileNameDisplay.textContent = fileName;
});

  //MOSTRAR NOMBRE DE ARCHIVO
  //MOSTRAR NOMBRE DE ARCHIVO
  
// ======== SELECTION AND FORM =========
// ======== SELECTION AND FORM =========