document.addEventListener('DOMContentLoaded', () => {
  const animLayer = document.getElementById('animLayer');
  const qrBtn = document.getElementById('qrBtn');
  const qrModal = document.getElementById('qrModal');
  const closeQr = document.getElementById('closeQr');
  const qrcodeContainer = document.getElementById('qrcode');
  const copyLinkBtn = document.getElementById('copyLink');
  const openLetter = document.getElementById('openLetter');
  const letterModal = document.getElementById('letterModal');
  const closeLetter = document.getElementById('closeLetter');

  // Link para compartir (la misma página)
  const linkToShare = window.location.href;

  // Generar QR
  function generateQR() {
    qrcodeContainer.innerHTML = '';
    new QRCode(qrcodeContainer, {
      text: linkToShare,
      width: 200,
      height: 200,
      colorDark : "#000000",
      colorLight : "#ffffff",
    });
  }

  qrBtn.addEventListener('click', () => {
    qrModal.classList.add('show');
    generateQR();
  });
  closeQr.addEventListener('click', () => {
    qrModal.classList.remove('show');
    qrcodeContainer.innerHTML = '';
  });

  copyLinkBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(linkToShare);
      copyLinkBtn.textContent = 'Copiado ✅';
      setTimeout(()=>copyLinkBtn.textContent='Copiar enlace',1500);
    } catch {
      copyLinkBtn.textContent = 'No se pudo copiar';
      setTimeout(()=>copyLinkBtn.textContent='Copiar enlace',1500);
    }
  });

  // Carta
  openLetter.addEventListener('click', () => {
    letterModal.classList.add('show');
  });
  closeLetter.addEventListener('click', () => {
    letterModal.classList.remove('show');
  });

  // Animación automática (flores/corazones)
  function spawn() {
    const el = document.createElement('div');
    el.className = 'float-item';
    el.style.left = `${Math.random() * 95 + 5}%`;
    el.style.animation = `floatUp ${8 + Math.random()*8}s linear forwards`;
    el.innerHTML = `
      <svg class="heart" viewBox="0 0 32 29" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.6 0C20.9 0 18.5 1.5 17 3.8 15.5 1.5 13.1 0 10.4 0 4.6 0 0 4.9 0 10.9 0 18 8 23.1 16 28.6 24 23.1 32 18 32 10.9 32 4.9 27.4 0 23.6 0z" fill="rgba(255,80,100,0.95)"/>
      </svg>`;
    animLayer.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  setInterval(spawn, 900);

  // ESC para cerrar modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      qrModal.classList.remove('show');
      letterModal.classList.remove('show');
    }
  });
});
