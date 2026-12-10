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

  // Проверка, является ли цвет ярким и насыщенным (красный, зеленый, салатовый, желтый и т.д.)
  function isVividColor(rgbString) {
    const match = rgbString && rgbString.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return false;

    const r = Number(match[1]);
    const g = Number(match[2]);
    const b = Number(match[3]);

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = max - min; // Насыщенность (разница между самым ярким и самым тусклым каналом)

    // Яркий цвет: максимальный канал >= 140 и разница с остальными >= 70 (отсекает белый, серый и черный)
    return max >= 140 && diff >= 70;
  }

  // 3. Подсветка ников, ролей и ярких цветов (красный, зеленый, салатовый, желтый)
  function applyGlowEffects() {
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

    // Подсветка плашек / иконок ролей (.userBanner) и префиксов тем (.label)
    const badges = document.querySelectorAll('.userBanner, .label');
    badges.forEach(badge => {
      if (badge.dataset.brRoleGlowApplied) return;

      const styles = window.getComputedStyle(badge);
      const bgColor = styles.backgroundColor;
      const borderColor = styles.borderColor;
      const textColor = styles.color;

      let glowColor = bgColor;
      if (!glowColor || glowColor === 'rgba(0, 0, 0, 0)' || glowColor === 'transparent') {
        glowColor = (borderColor && borderColor !== 'rgba(0, 0, 0, 0)') ? borderColor : textColor;
      }

      if (glowColor && glowColor !== 'rgba(0, 0, 0, 0)') {
        badge.style.boxShadow = `0 0 8px ${glowColor}, 0 0 14px ${glowColor}`;
        badge.style.textShadow = `0 0 6px ${textColor}`;
        badge.dataset.brRoleGlowApplied = 'true';
      }
    });

    // Подсветка любого яркого цветного текста (красный, зеленый, салатовый, желтый в вердиктах и темах)
    const coloredTexts = document.querySelectorAll('.bbWrapper span[style*="color"], .bbWrapper font[color], .fr-view span[style*="color"]');
    coloredTexts.forEach(el => {
      if (el.dataset.brTextGlowApplied) return;

      const computedColor = window.getComputedStyle(el).color;
      if (isVividColor(computedColor)) {
        el.style.textShadow = `0 0 8px ${computedColor}, 0 0 15px ${computedColor}`;
        el.dataset.brTextGlowApplied = 'true';
      }
    });
  }

  applyGlowEffects();
  const observer = new MutationObserver(applyGlowEffects);
  observer.observe(document.body, { childList: true, subtree: true });
})();
