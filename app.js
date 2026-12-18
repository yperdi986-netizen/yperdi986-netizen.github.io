document.getElementById('year').textContent = new Date().getFullYear();

const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('#cards-container article');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  const target = btn.getAttribute('data-filter');
  filterBtns.forEach(b => {
    const active = b === btn;
    b.setAttribute('aria-pressed', String(active));
    b.classList.toggle('bg-white', active);
    b.classList.toggle('text-slate-900', active);
    b.classList.toggle('shadow-sm', active);
    b.classList.toggle('text-slate-600', !active);
  });
  cards.forEach(card => card.classList.toggle('hidden', target !== 'all' && card.getAttribute('data-category') !== target));
}));

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('toast-enter');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('toast-enter');
  }, 2000);
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.className = 'clipboard-fallback';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(textarea);
  showToast(copied ? 'Link berhasil disalin!' : 'Salin manual: ' + text);
}

document.querySelectorAll('.copy-btn').forEach(btn => btn.addEventListener('click', () => {
  const text = btn.getAttribute('data-copy');
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast('Link berhasil disalin!'))
      .catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}));

const modal = document.getElementById('detail-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalBadge = document.getElementById('modal-badge');
const modalTitle = document.getElementById('modal-title');
const modalList = document.getElementById('modal-list');
const modalCta = document.getElementById('modal-cta');
let lastTrigger = null;
const detailsData = {
  digital: {
    badge: 'Etalase Lynk.id',
    title: 'Jejak Warna Nusantara & Produk Digital',
    items: [
      '14 halaman PDF A4 siap cetak (sampul + panduan orang tua + sertifikat).',
      '8 satwa Indonesia dengan kotak CONTOH berwarna, fakta seru, dan huruf putus-putus.',
      '2 halaman mini-aktivitas (pasangkan asal pulau & labirin Penyu Kecil ke Laut).',
      'Sekali bayar, file langsung terkirim otomatis dan bisa dicetak ulang berkali-kali.'
    ],
    url: 'https://lynk.id/perdi_yansah',
    cta: 'Buka Etalase Lynk.id'
  },
  jasa: {
    badge: 'Layanan Fastwork',
    title: 'Freelancer Desain & Pengelolaan Data',
    items: [
      'Desain & Edit Foto Produk Katalog UMKM: cukup kirim foto HP tanpa kirim barang fisik (rasio 1:1 & 9:16).',
      'Pengelolaan & Perapihan Data: input data, merapikan spreadsheet/katalog, dan laporan terstruktur.',
      'Pilihan paket foto katalog mulai Rp 99.000 (4 foto), Rp 175.000 (8 foto + 2 banner), hingga Rp 299.000 (18 foto + 3 banner).',
      'Seluruh pemesanan & pembayaran aman melalui sistem rekber Fastwork.'
    ],
    url: 'https://fastwork.id/byob/4j8KyBCF5Z?openExternalBrowser=1',
    cta: 'Order via Fastwork'
  }
};

function isSafeUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

document.querySelectorAll('.detail-btn').forEach(btn => btn.addEventListener('click', () => {
  const data = detailsData[btn.getAttribute('data-detail')];
  if (!data || !isSafeUrl(data.url)) return;
  lastTrigger = btn;
  modalBadge.textContent = data.badge;
  modalTitle.textContent = data.title;
  modalList.replaceChildren();
  data.items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    modalList.appendChild(li);
  });
  modalCta.href = data.url;
  modalCta.querySelector('span').textContent = data.cta;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  closeModalBtn.focus();
}));

function closeModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  if (lastTrigger) {
    lastTrigger.focus();
    lastTrigger = null;
  }
}

closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', event => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
});
