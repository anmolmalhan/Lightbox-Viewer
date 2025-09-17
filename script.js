const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const closeBtn = document.getElementById('close-btn');

galleryItems.forEach(img => {
  img.addEventListener('click', () => {
    const fullSrc = img.src.replace('-thumbnail', '');
    lightboxImage.src = fullSrc;
    lightbox.classList.add('visible');
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.classList.remove('visible');
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) {
    lightbox.classList.remove('visible');
  }
});