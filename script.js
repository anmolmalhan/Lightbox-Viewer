const lightbox = document.querySelector('.lightbox');
const closeBtn = document.getElementById('close-btn');
const lightboxImage = document.getElementById('lightbox-image');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(img => {
  img.addEventListener('click', () => {
    const fullSrc = img.src.replace('-thumbnail', '');
    lightboxImage.src = fullSrc;
    lightbox.style.display = 'flex';
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});