// ========================================
// シネマティック・イントロ演出
// ========================================

(function () {
  const cinema = document.getElementById('cinema');
  if (!cinema) return;

  const lines = document.querySelectorAll('.cinema-line');
  const titleReveal = document.getElementById('cinemaTitleReveal');
  const enterBtn = document.getElementById('cinemaEnter');
  const skipBtn = document.getElementById('cinemaSkip');
  const workPage = document.getElementById('workPage');
  const particles = document.getElementById('particles');

  // パーティクル生成（雪のような光）
  function createParticles() {
    for (let i = 0; i < 50; i++) {
      const p = document.createElement('div');
      p.className = 'cinema-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (4 + Math.random() * 6) + 's';
      p.style.animationDelay = Math.random() * 8 + 's';
      p.style.width = p.style.height = (1 + Math.random() * 3) + 'px';
      p.style.opacity = 0.2 + Math.random() * 0.5;
      particles.appendChild(p);
    }
  }

  createParticles();

  // テキストを順番に表示
  let timeouts = [];
  let lastLineEnd = 0;

  lines.forEach((line) => {
    const delay = parseInt(line.dataset.delay);
    const t = setTimeout(() => {
      line.classList.add('show');
    }, delay);
    timeouts.push(t);
    lastLineEnd = Math.max(lastLineEnd, delay + 1500);
  });

  // 全行フェードアウト → タイトル表示
  const hideTimeout = setTimeout(() => {
    lines.forEach((line) => {
      line.classList.add('hide');
    });
  }, lastLineEnd + 1500);
  timeouts.push(hideTimeout);

  const titleTimeout = setTimeout(() => {
    titleReveal.classList.add('show');
  }, lastLineEnd + 2800);
  timeouts.push(titleTimeout);

  // ページ遷移
  function enterPage() {
    cinema.classList.add('done');
    workPage.classList.add('visible');
    document.body.style.overflow = '';
    setTimeout(() => {
      cinema.style.display = 'none';
    }, 1000);
  }

  // Skip
  function skipIntro() {
    timeouts.forEach(clearTimeout);
    enterPage();
  }

  enterBtn.addEventListener('click', enterPage);
  skipBtn.addEventListener('click', skipIntro);

  // スクロール無効化（イントロ中）
  document.body.style.overflow = 'hidden';

  // ── あらすじスクロールアニメーション ──
  const synopsisObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          synopsisObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('.wd-para, .wd-dialogue').forEach(el => {
    synopsisObserver.observe(el);
  });
})();
