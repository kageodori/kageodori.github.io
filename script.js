// ── ナビゲーション スクロール検知 ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ── モバイルメニュー ──
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// メニューリンクをクリックしたら閉じる
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ── フェードインアニメーション ──
const fadeTargets = document.querySelectorAll(
  '.work-card, .about-grid, .news-item, .blog-card, .contact-inner'
);

fadeTargets.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeTargets.forEach(el => observer.observe(el));

// ── ライトボックス ──
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

lightboxClose.addEventListener('click', () => {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ── アクセスカウンター（localStorage） ──
(function() {
  const STORAGE_KEY = 'kage_odori_visits';

  function getVisitData() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { total: 0, history: [] };
    } catch {
      return { total: 0, history: [] };
    }
  }

  function saveVisitData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  // 訪問を記録
  const data = getVisitData();
  const now = new Date();
  const dateStr = now.toLocaleDateString('ja-JP');
  const timeStr = now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });

  data.total++;
  data.history.unshift({ date: dateStr, time: timeStr, ts: now.toISOString() });
  // 直近100件だけ保持
  if (data.history.length > 100) data.history = data.history.slice(0, 100);
  if (!data.firstVisit) data.firstVisit = now.toISOString();

  saveVisitData(data);

  // パネル表示時にデータを反映
  function updatePanel() {
    const d = getVisitData();
    const today = new Date().toLocaleDateString('ja-JP');
    const thisMonth = new Date().toLocaleDateString('ja-JP', { year: 'numeric', month: '2-digit' });

    document.getElementById('statTotal').textContent = d.total;
    document.getElementById('statToday').textContent =
      d.history.filter(v => v.date === today).length;
    document.getElementById('statMonth').textContent =
      d.history.filter(v => v.date.startsWith(thisMonth.slice(0, 7))).length;
    document.getElementById('statFirst').textContent =
      d.firstVisit ? new Date(d.firstVisit).toLocaleDateString('ja-JP') : '--';

    const historyEl = document.getElementById('statHistory');
    historyEl.innerHTML = d.history.slice(0, 20).map(v =>
      `<li>${v.date} ${v.time}</li>`
    ).join('');
  }

  // Ctrl+Shift+K で管理者パネル表示/非表示
  const adminPanel = document.getElementById('adminPanel');
  const adminClose = document.getElementById('adminClose');

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'K') {
      e.preventDefault();
      if (adminPanel.classList.contains('active')) {
        adminPanel.classList.remove('active');
        document.body.style.overflow = '';
      } else {
        updatePanel();
        adminPanel.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    }
  });

  adminClose.addEventListener('click', () => {
    adminPanel.classList.remove('active');
    document.body.style.overflow = '';
  });

  adminPanel.addEventListener('click', (e) => {
    if (e.target === adminPanel) {
      adminPanel.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
})();

// ── スムーススクロール（Safari対策） ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
