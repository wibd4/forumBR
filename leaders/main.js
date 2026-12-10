if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
  chrome.storage.local.get(["br_profile"], (res) => {
    if (res.br_profile) {
      window.BR_PROFILE = { ...window.BR_PROFILE, ...res.br_profile };
    }
  });
}

function getDefaultDate() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yy = String(now.getFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
}

function bbCodeToVisualHtml(bbText) {
  const sizeMap = {
    '1': '9px',
    '2': '10px',
    '3': '12px',
    '4': '15px',
    '5': '18px',
    '6': '22px',
    '7': '26px'
  };

  const applyInlineTags = (str) => {
    let s = str;
    s = s.replace(/\[URL=['"]?([^'"\]]+)['"]?\]([\s\S]*?)\[\/URL\]/gi, '<a href="$1" target="_blank" rel="noopener noreferrer">$2</a>');
    s = s.replace(/\[FONT=([^\]]+)\]([\s\S]*?)\[\/FONT\]/gi, '<span style="font-family: $1;">$2</span>');
    s = s.replace(/\[SIZE=([^\]]+)\]([\s\S]*?)\[\/SIZE\]/gi, (_, sz, content) => {
      const px = sizeMap[sz.trim()] || '15px';
      return `<span style="font-size: ${px};">${content}</span>`;
    });
    s = s.replace(/\[COLOR=([^\]]+)\]([\s\S]*?)\[\/COLOR\]/gi, '<span style="color: $1;">$2</span>');
    s = s.replace(/\[B\]([\s\S]*?)\[\/B\]/gi, '<strong>$1</strong>');
    s = s.replace(/\[I\]([\s\S]*?)\[\/I\]/gi, '<em>$1</em>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return s;
  };

  const centerMatch = bbText.trim().match(/^\[CENTER\]([\s\S]*)\[\/CENTER\]$/i);
  if (centerMatch) {
    let inner = centerMatch[1].trim();
    let fontFamily = '';
    let fontSizePx = '';

    const outerFont = inner.match(/^\[FONT=([^\]]+)\]([\s\S]*)\[\/FONT\]$/i);
    if (outerFont) {
      fontFamily = outerFont[1].trim();
      inner = outerFont[2].trim();
    }

    const outerSize = inner.match(/^\[SIZE=([^\]]+)\]([\s\S]*)\[\/SIZE\]$/i);
    if (outerSize) {
      fontSizePx = sizeMap[outerSize[1].trim()] || '15px';
      inner = outerSize[2].trim();
    }

    return inner
      .split('\n')
      .map(line => {
        let processed = applyInlineTags(line.trim());
        if (processed) {
          let styles = [];
          if (fontFamily) styles.push(`font-family: ${fontFamily};`);
          if (fontSizePx) styles.push(`font-size: ${fontSizePx};`);
          if (styles.length > 0) {
            processed = `<span style="${styles.join(' ')}">${processed}</span>`;
          }
        }
        return `<p style="text-align: center;">${processed || '<br>'}</p>`;
      })
      .join('');
  }

  return bbText
    .split('\n')
    .map(line => `<p>${applyInlineTags(line) || '<br>'}</p>`)
    .join('');
}

function extractQuotedUser(form) {
  const froalaEditor = form.querySelector('.fr-element.fr-view');
  const textarea = form.querySelector('textarea[name="message"]');

  if (froalaEditor && froalaEditor.offsetParent !== null) {
    const quoteBlock = froalaEditor.querySelector('blockquote');
    if (quoteBlock) {
      let name = quoteBlock.getAttribute('data-quote') || '';
      if (!name) {
        const titleEl = quoteBlock.querySelector('.bbCodeBlock-title');
        if (titleEl) {
          name = titleEl.textContent.replace(/написал\(а\):|said:/gi, '').trim();
        }
      }

      let id = '';
      const dataAttrs = quoteBlock.getAttribute('data-attributes') || '';
      const attrMatch = dataAttrs.match(/member:\s*(\d+)/i);
      if (attrMatch) {
        id = attrMatch[1];
      } else {
        const sourceLink = quoteBlock.querySelector('a[href*="/members/"]');
        if (sourceLink) {
          const hrefMatch = sourceLink.getAttribute('href').match(/\/members\/(?:[^\/]+\.)?(\d+)/i);
          if (hrefMatch) id = hrefMatch[1];
        }
      }

      if (name) return { name: name.trim(), id };
    }

    const rawText = froalaEditor.innerText;
    const rawNameMatch = rawText.match(/\[QUOTE="?([^",\]]+)/i);
    const rawIdMatch = rawText.match(/\[QUOTE=[^\]]*member:\s*(\d+)/i);
    if (rawNameMatch) {
      return {
        name: rawNameMatch[1].trim(),
        id: rawIdMatch ? rawIdMatch[1] : ''
      };
    }
  }

  if (textarea) {
    const val = textarea.value;
    const nameMatch = val.match(/\[QUOTE="?([^",\]]+)/i);
    const idMatch = val.match(/\[QUOTE=[^\]]*member:\s*(\d+)/i);
    if (nameMatch) {
      return {
        name: nameMatch[1].trim(),
        id: idMatch ? idMatch[1] : ''
      };
    }
  }

  return null;
}

function insertTextToEditor(form, bbText, replaceAll = true) {
  const froalaEditor = form.querySelector('.fr-element.fr-view');
  const textarea = form.querySelector('textarea[name="message"]');

  if (froalaEditor && froalaEditor.offsetParent !== null) {
    froalaEditor.focus();
    const visualHtml = bbCodeToVisualHtml(bbText);

    if (replaceAll) {
      froalaEditor.innerHTML = visualHtml;
    } else {
      froalaEditor.insertAdjacentHTML('beforeend', visualHtml);
    }
    froalaEditor.dispatchEvent(new Event('input', { bubbles: true }));
    froalaEditor.dispatchEvent(new Event('keyup', { bubbles: true }));
  } else if (textarea) {
    textarea.focus();
    if (replaceAll) {
      textarea.value = bbText;
    } else {
      const current = textarea.value.trim();
      textarea.value = current ? `${current}\n${bbText}` : bbText;
    }
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
  } else {
    alert('Кликните сначала внутрь поля ввода, чтобы активировать редактор!');
  }
}

// Создаем модальное окно один раз в body
function ensureSettingsModal() {
  let overlay = document.getElementById('br-settings-modal');
  if (overlay) return overlay;

  overlay = document.createElement('div');
  overlay.id = 'br-settings-modal';
  overlay.className = 'br-modal-overlay';
  overlay.innerHTML = `
    <div class="br-modal-box">
      <h3>Настройки профиля лидера</h3>
      <div class="br-field">
        <label>Ваш Nick-Name:</label>
        <input type="text" id="br-set-nick" placeholder="Например: Vova_Tyner">
      </div>
      <div class="br-field">
        <label>Организация / Фракция:</label>
        <input type="text" id="br-set-org" placeholder="Например: МО">
      </div>
      <div class="br-field">
        <label>Название должности:</label>
        <input type="text" id="br-set-rank" placeholder="Например: Полковник">
      </div>
      <label class="br-checkbox-field">
        <input type="checkbox" id="br-set-power">
        <span>Силовая организация («Здравия желаю»)</span>
      </label>
      <div class="br-modal-actions">
        <button type="button" class="br-btn-cancel" id="br-set-cancel">Отмена</button>
        <button type="button" class="br-btn-save" id="br-set-save">Сохранить</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  return overlay;
}

function openSettingsModal() {
  const overlay = ensureSettingsModal();
  const profile = window.BR_PROFILE || { nick: "Vova_Tyner", org: "МО", rank: "Полковник", isPowerOrg: true };

  overlay.querySelector('#br-set-nick').value = profile.nick || '';
  overlay.querySelector('#br-set-org').value = profile.org || '';
  overlay.querySelector('#br-set-rank').value = profile.rank || '';
  overlay.querySelector('#br-set-power').checked = Boolean(profile.isPowerOrg);
  overlay.classList.add('show');
}

function initSettingsUI() {
  ensureSettingsModal();

  if (document.querySelector('.br-settings-trigger')) return;

  const navContainer =
    document.querySelector('.p-nav-opposite') ||
    document.querySelector('.p-navgroup--member') ||
    document.querySelector('.p-nav-inner');

  if (!navContainer) return;

  const triggerBtn = document.createElement('button');
  triggerBtn.type = 'button';
  triggerBtn.className = 'br-settings-trigger';
  triggerBtn.innerHTML = '<span>⚙</span><span>Профиль лидера</span>';

  navContainer.prepend(triggerBtn);
}

// Единый надежный обработчик кликов по кнопкам настроек (работает всегда)
document.addEventListener('click', (e) => {
  // Клик по кнопке "Профиль лидера"
  if (e.target.closest('.br-settings-trigger')) {
    e.preventDefault();
    e.stopPropagation();
    openSettingsModal();
    return;
  }

  // Клик по кнопке "Отмена" или по темному фону вокруг окна
  const overlay = document.getElementById('br-settings-modal');
  if (overlay && overlay.classList.contains('show')) {
    if (e.target.closest('#br-set-cancel') || e.target === overlay) {
      overlay.classList.remove('show');
      return;
    }

    // Клик по кнопке "Сохранить"
    if (e.target.closest('#br-set-save')) {
      const nick = overlay.querySelector('#br-set-nick').value.trim() || "Vova_Tyner";
      const org = overlay.querySelector('#br-set-org').value.trim() || "МО";
      const rank = overlay.querySelector('#br-set-rank').value.trim() || "Полковник";
      const isPowerOrg = overlay.querySelector('#br-set-power').checked;

      window.BR_PROFILE = { nick, org, rank, isPowerOrg };

      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ br_profile: window.BR_PROFILE });
      }
      overlay.classList.remove('show');
      return;
    }
  }

  // Закрытие выпадающих меню при клике мимо
  document.querySelectorAll('.br-report-menu.show').forEach(m => m.classList.remove('show'));
});

function initAllButtons() {
  initSettingsUI();

  // 1. В СОЗДАНИИ ТЕМЫ: Еженедельный отчет
  const createTopicControls = document.querySelectorAll('.formSubmitRow-controls');
  createTopicControls.forEach(controls => {
    if (controls.querySelector('.br-weekly-flag')) return;
    const form = controls.closest('form');
    if (!form) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'br-report-wrapper br-weekly-flag';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'br-report-btn';
    btn.textContent = 'Еженедельный отчет';

btn.addEventListener('click', (e) => {
e.stopPropagation();
const finalText = window.buildWeeklyTemplate(window.BR_PROFILE);
insertTextToEditor(form, finalText, true);
});
wrapper.appendChild(btn);
controls.appendChild(wrapper);
});
// 2. В ОТВЕТАХ В ТЕМЕ: "Отчеты ▲" и "Заявки ▲"
const replyControls = document.querySelectorAll('.formButtonGroup-primary');
replyControls.forEach(controls => {
if (controls.querySelector('.br-reply-flag')) return;
const form = controls.closest('form');
if (!form) return;
// Кнопка "Отчеты ▲"
const repWrapper = document.createElement('div');
repWrapper.className = 'br-report-wrapper br-reply-flag';
const repBtn = document.createElement('button');
repBtn.type = 'button';
repBtn.className = 'br-report-btn';
repBtn.textContent = 'Отчеты ▲';
const repMenu = document.createElement('div');
repMenu.className = 'br-report-menu';
const dayNames = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];
dayNames.forEach(dayName => {
const item = document.createElement('div');
item.className = 'br-report-item';
item.textContent = dayName;
item.addEventListener('click', (e) => {
e.stopPropagation();
repMenu.classList.remove('show');
const userDate = prompt('Введите дату для отчета (' + dayName + '):', getDefaultDate());

if (userDate === null) return;
const dailyTemplates = window.buildDailyTemplates(window.BR_PROFILE);
const finalText = dailyTemplates[dayName].replace('{DATE}', userDate.trim());
insertTextToEditor(form, finalText, true);
});
repMenu.appendChild(item);
});
repBtn.addEventListener('click', (e) => {
e.stopPropagation();
document.querySelectorAll('.br-report-menu.show').forEach(m => {
if (m !== repMenu) m.classList.remove('show');
});
repMenu.classList.toggle('show');
});
repWrapper.appendChild(repBtn);
repWrapper.appendChild(repMenu);
// Кнопка "Заявки ▲"
const leadWrapper = document.createElement('div');
leadWrapper.className = 'br-report-wrapper';
const leadBtn = document.createElement('button');
leadBtn.type = 'button';
leadBtn.className = 'br-report-btn br-leader-btn';
leadBtn.textContent = 'Заявки ▲';
const leadMenu = document.createElement('div');
leadMenu.className = 'br-report-menu';
const sampleTemplates = window.buildLeaderTemplates({ name: "", id: "" }, window.BR_PROFILE);
Object.keys(sampleTemplates).forEach(title => {
const item = document.createElement('div');
item.className = 'br-report-item';
item.textContent = title;
item.addEventListener('click', (e) => {
e.stopPropagation();
leadMenu.classList.remove('show');
let targetUser = extractQuotedUser(form);
if (!targetUser) {
const manualName = prompt('Не найдена цитата. Введите ник форумного аккаунта:');
if (manualName === null) return;
targetUser = { name: manualName.trim(), id: '' };
}
const templates = window.buildLeaderTemplates(targetUser, window.BR_PROFILE);
let finalText = templates[title];
if (finalText.includes('{REASON}')) {
const reason = prompt('Введите причину отказа:');
if (reason === null) return;
finalText = finalText.replace('{REASON}', reason.trim());
}
insertTextToEditor(form, finalText, false);
});
leadMenu.appendChild(item);
});
leadBtn.addEventListener('click', (e) => {
e.stopPropagation();
document.querySelectorAll('.br-report-menu.show').forEach(m => {
if (m !== leadMenu) m.classList.remove('show');
});
leadMenu.classList.toggle('show');
});
leadWrapper.appendChild(leadBtn);
leadWrapper.appendChild(leadMenu);
controls.appendChild(repWrapper);
controls.appendChild(leadWrapper);
});
}
initAllButtons();
const observer = new MutationObserver(initAllButtons);
observer.observe(document.body, { childList: true, subtree: true });