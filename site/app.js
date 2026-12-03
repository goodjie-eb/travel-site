const menu = document.querySelector('.menu');
document.addEventListener('click', event => { if (!menu.contains(event.target)) menu.open = false; });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
});

const prepareButtons = document.querySelectorAll('.prepare-grid button');
for (const button of prepareButtons) {
  button.addEventListener('click', () => {
    for (const option of prepareButtons) {
      const selected = option === button;
      option.setAttribute('aria-pressed', String(selected));
      document.getElementById(option.getAttribute('aria-controls')).hidden = !selected;
    }
  });
}

const entryStepLink = document.querySelector('#prepare-entry a[href="#entry-step-four"]');
entryStepLink.addEventListener('click', event => {
  event.preventDefault();
  const step = document.getElementById('entry-step-four');
  step.focus({ preventScroll: true });
  step.scrollIntoView({ block: 'start' });
});

const taxFilterButtons = document.querySelectorAll('.tax-filter-btn');
const taxStoreRows = document.querySelectorAll('#tax-store-table tbody tr');
for (const button of taxFilterButtons) {
  button.addEventListener('click', () => {
    const mode = button.dataset.taxFilter;
    for (const option of taxFilterButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const row of taxStoreRows) {
      row.hidden = mode === 'zero' && row.dataset.zero !== 'yes';
    }
  });
}

const photoDialog = document.querySelector('.photo-dialog');
const previewImage = photoDialog.querySelector('img');
function initializePhotoGalleries(root = document) {
  root.querySelectorAll('.hotel-gallery').forEach(gallery => {
    const galleryButtons = gallery.parentElement.querySelectorAll('[data-gallery-step]');
    const galleryCount = gallery.parentElement.querySelector('.gallery-count');
    const galleryStep = () => gallery.querySelector('.hotel-photo').getBoundingClientRect().width + 10;
    function updateGallery() {
      if (!gallery.clientWidth) return;
      const start = Math.round(gallery.scrollLeft / galleryStep());
      const visible = Math.min(gallery.children.length, gallery.closest('.photo-carousel') || matchMedia('(max-width:600px)').matches ? 1 : 3);
      galleryCount.textContent = (start + 1) + (visible > 1 ? '–' + Math.min(start + visible, gallery.children.length) : '') + ' / ' + gallery.children.length;
      galleryButtons[0].disabled = gallery.scrollLeft < 2;
      galleryButtons[1].disabled = gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 2;
    }
    galleryButtons.forEach(button => button.addEventListener('click', () => {
      gallery.scrollBy({ left: Number(button.dataset.galleryStep) * galleryStep(), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' });
    }));
    gallery.addEventListener('scroll', updateGallery, { passive: true });
    const observer = new ResizeObserver(() => {
      if (gallery.isConnected) updateGallery();
      else observer.disconnect();
    });
    observer.observe(gallery);
    gallery.querySelectorAll('.hotel-photo').forEach(button => button.addEventListener('click', () => {
      const photo = button.querySelector('img');
      previewImage.src = photo.src;
      previewImage.alt = photo.alt;
      photoDialog.showModal();
    }));
    updateGallery();
  });
}
initializePhotoGalleries();
photoDialog.querySelector('.photo-close').addEventListener('click', () => photoDialog.close());
photoDialog.addEventListener('click', event => { if (event.target === photoDialog) photoDialog.close(); });
