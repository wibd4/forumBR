(function initNewYearAtmosphere() {
  // 1. Создаем новогоднюю гирлянду сверху экрана
  if (!document.getElementById('br-ny-garland')) {
    const garland = document.createElement('ul');
    garland.id = 'br-ny-garland';
    garland.className = 'br-ny-garland';

    for (let i = 0; i < 45; i++) {
      const bulb = document.createElement('li');
      garland.appendChild(bulb);
    }
    document.body.appendChild(garland);
  }

  // 2. Создаем слой для падающего снега
  if (!document.getElementById('br-ny-snow')) {
    const canvas = document.createElement('canvas');
    canvas.id = 'br-ny-snow';
    canvas.style.cssText = 'position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 9998;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const snowflakes = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.5 + 1.1,
      speedY: Math.random() * 1.1 + 0.4,
      speedX: Math.random() * 0.5 - 0.25,
      opacity: Math.random() * 0.55 + 0.25
    }));

    function drawSnow() {
      ctx.clearRect(0, 0, width, height);
      for (const flake of snowflakes) {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 245, 255, ${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speedY;
        flake.x += flake.speedX + Math.sin(flake.y * 0.015) * 0.3;

        if (flake.y > height) {
          flake.y = -5;
          flake.x = Math.random() * width;
        }
        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
      }
      requestAnimationFrame(drawSnow);
    }

    drawSnow();
  }

  // 3. Подсветка ников и плашек (иконок) ролей в их собственный цвет
  function glowUsersAndRoles() {
    // Подсветка ников
    const usernameElements = document.querySelectorAll('.username, .username span, [class*="username--style"]');
    usernameElements.forEach(el => {
      if (el.dataset.brGlowApplied) return;

      const computedColor = window.getComputedStyle(el).color;
      if (computedColor && computedColor !== 'rgba(0, 0, 0, 0)') {
        el.style.textShadow = `0 0 8px ${computedColor}, 0 0 14px ${computedColor}`;
        el.dataset.brGlowApplied = 'true';
      }
    });

    // Подсветка плашек / иконок ролей (.userBanner)
    const roleBanners = document.querySelectorAll('.userBanner');
    roleBanners.forEach(banner => {
      if (banner.dataset.brRoleGlowApplied) return;

      const styles = window.getComputedStyle(banner);
      const bgColor = styles.backgroundColor;
      const borderColor = styles.borderColor;
      const textColor = styles.color;

      // Определяем основной цвет плашки: берем фон, если он не прозрачный, иначе цвет рамки или текста
      let glowColor = bgColor;
      if (!glowColor || glowColor === 'rgba(0, 0, 0, 0)' || glowColor === 'transparent') {
        glowColor = (borderColor && borderColor !== 'rgba(0, 0, 0, 0)') ? borderColor : textColor;
      }

      if (glowColor && glowColor !== 'rgba(0, 0, 0, 0)') {
        banner.style.boxShadow = `0 0 8px ${glowColor}, 0 0 14px ${glowColor}`;
        banner.style.textShadow = `0 0 6px ${textColor}`;
        banner.dataset.brRoleGlowApplied = 'true';
      }
    });
  }

  glowUsersAndRoles();
  const observer = new MutationObserver(glowUsersAndRoles);
  observer.observe(document.body, { childList: true, subtree: true });
})();
