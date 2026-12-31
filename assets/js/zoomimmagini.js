const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.getElementById('close-btn');

// Apre il lightbox al click su qualsiasi immagine .zoomable
document.querySelectorAll('.zoomable').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxCaption.textContent = img.dataset.caption || img.alt || '';
    lightbox.classList.add('active');
  });
});

// Funzione di chiusura
const closeLightbox = () => lightbox.classList.remove('active');

// Chiude cliccando sulla X
closeBtn.addEventListener('click', closeLightbox);

// Chiude cliccando sullo sfondo nero (ma non sull'immagine)
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Chiude premendo il tasto Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
