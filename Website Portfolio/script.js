document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  const images = document.querySelectorAll('.gallery img');
  if (images.length > 0) {
    const modal = document.createElement('div');
    modal.classList.add('image-modal');
    modal.innerHTML = '<span class="close">&times;</span><img>';
    document.body.appendChild(modal);

    const modalImg = modal.querySelector('img');
    const closeBtn = modal.querySelector('.close');

    images.forEach(img => {
      img.addEventListener('click', () => {
        modal.style.display = 'flex';
        modalImg.src = img.src;
      });
    });

    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.style.display = 'none';
    });
  }

  document.querySelectorAll('.gallery-horizontal').forEach(gallery => {
    const container = gallery.querySelector('.scroll-container');
    const btnLeft = gallery.querySelector('.scroll-btn.left');
    const btnRight = gallery.querySelector('.scroll-btn.right');

    if (btnLeft) btnLeft.addEventListener('click', () => {
      container.scrollBy({ left: -container.offsetWidth / 2, behavior: 'smooth' });
    });
    if (btnRight) btnRight.addEventListener('click', () => {
      container.scrollBy({ left: container.offsetWidth / 2, behavior: 'smooth' });
    });

    let isDown = false;
    let startX;
    let scrollLeft;

    container.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
    });

    container.addEventListener('mouseleave', () => isDown = false);
    container.addEventListener('mouseup', () => isDown = false);

    container.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 2;
      container.scrollLeft = scrollLeft - walk;
    });
  });
});
