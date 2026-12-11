(function () {
  'use strict';

  var appCatalog = {
    android: [
      { id: 'happ', name: 'Happ', recommended: true, note: 'Рекомендуем для подписки FastReality.', help: 'В Happ выберите добавление подписки и вставьте скопированную ссылку. Название пункта может зависеть от версии.', links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.happproxy'], ['Официальный APK', 'https://github.com/Happ-proxy/happ-android/releases/latest']] },
      { id: 'incy', name: 'INCY', note: 'Поддерживает подписки и ссылки VLESS.', help: 'В INCY добавьте источник по URL и вставьте ссылку подписки.', links: [['Google Play', 'https://play.google.com/store/apps/details?id=llc.itdev.incy']] },
      { id: 'v2raytun', name: 'v2RayTun', note: 'Альтернативный клиент.', help: 'В приложении добавьте профиль по ссылке или из буфера обмена.', links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.v2raytun.android']] },
      { id: 'hiddify', name: 'Hiddify', note: 'Поддерживает импорт профилей и подписок.', help: 'Откройте добавление профиля и вставьте ссылку FastReality из буфера обмена.', links: [['Google Play', 'https://play.google.com/store/apps/details?id=app.hiddify.com'], ['GitHub Releases', 'https://github.com/hiddify/hiddify-app/releases']] },
      { id: 'v2rayng', name: 'v2rayNG', note: 'Для пользователей, которым привычен этот клиент.', help: 'В Subscription settings добавьте ссылку из буфера обмена, затем обновите подписку.', links: [['GitHub Releases', 'https://github.com/2dust/v2rayNG/releases/latest']] }
    ],
    ios: [
      { id: 'incy', name: 'INCY', recommended: true, note: 'Есть в российском App Store; импорт подписки указан разработчиком.', help: 'В INCY добавьте подписку по URL и вставьте скопированную ссылку.', links: [['Российский App Store', 'https://apps.apple.com/ru/app/incy/id6756943388']] },
      { id: 'karing', name: 'Karing', note: 'Альтернатива из российского App Store.', help: 'В Karing выберите добавление подписки и вставьте ссылку из буфера обмена.', links: [['Российский App Store', 'https://apps.apple.com/ru/app/karing/id6472431552']] },
      { id: 'happ', name: 'Happ', note: 'Ссылка ведёт в витрину США; наличие в российской не подтверждено.', help: 'В Happ выберите добавление подписки и вставьте скопированную ссылку.', links: [['App Store (США)', 'https://apps.apple.com/us/app/happ-proxy-utility/id6504287215']] },
      { id: 'shadowrocket', name: 'Shadowrocket', note: 'Платное приложение; страница доступна в российском App Store.', help: 'Скопируйте подписку и добавьте её в приложении. Если формат не принимается, используйте отдельные ключи ниже.', links: [['Российский App Store', 'https://apps.apple.com/ru/app/shadowrocket/id932747118']] },
      { id: 'streisand', name: 'Streisand', note: 'Импортируйте отдельные ключи; доступность в российском App Store не подтверждена.', help: 'Откройте «Отдельные ключи» ниже. Скопируйте нужный сервер, в Streisand нажмите + → Из буфера обмена → Connect. Подписку FastReality Streisand не импортирует.', links: [['App Store', 'https://apps.apple.com/de/app/streisand/id6450534064']] }
    ],
    windows: [
      { id: 'happ', name: 'Happ', recommended: true, note: 'Рекомендуем; загрузка с официального GitHub Releases.', help: 'В Happ добавьте подписку из буфера обмена либо по URL.', links: [['GitHub Releases', 'https://github.com/Happ-proxy/happ-desktop/releases/latest']] },
      { id: 'hiddify', name: 'Hiddify', note: 'Альтернатива с официальными сборками.', help: 'В Hiddify нажмите добавление профиля и вставьте ссылку подписки.', links: [['GitHub Releases', 'https://github.com/hiddify/hiddify-app/releases']] },
      { id: 'v2rayn', name: 'v2rayN', note: 'Альтернатива для пользователей, которым нужен Xray-клиент.', help: 'Откройте Subscription Group Settings, вставьте ссылку и обновите список подписок.', links: [['GitHub Releases', 'https://github.com/2dust/v2rayN/releases/latest']] }
    ],
    macos: [
      { id: 'happ', name: 'Happ', recommended: true, note: 'Официальная сборка для macOS на GitHub Releases.', help: 'В Happ добавьте подписку из буфера обмена либо по URL.', links: [['GitHub Releases', 'https://github.com/Happ-proxy/happ-desktop/releases/latest']] },
      { id: 'karing', name: 'Karing', note: 'Доступен в App Store для Mac.', help: 'Добавьте подписку в Karing по URL или из буфера обмена.', links: [['App Store', 'https://apps.apple.com/ru/app/karing/id6472431552']] },
      { id: 'hiddify', name: 'Hiddify', note: 'Официальная сборка для macOS.', help: 'В Hiddify добавьте профиль и вставьте ссылку FastReality.', links: [['GitHub Releases', 'https://github.com/hiddify/hiddify-app/releases']] },
      { id: 'incy', name: 'INCY', note: 'Для Mac с Apple Silicon; есть сборка разработчика.', help: 'Добавьте подписку по URL в INCY.', links: [['GitHub Releases', 'https://github.com/INCY-DEV/incy-platforms/releases']] }
    ],
    tv: [
      { id: 'happ', name: 'Happ', recommended: true, note: 'Установите приложение из Google Play на телевизоре.', help: 'Откройте QR подписки телефоном с Happ либо добавьте ссылку в самом приложении.', links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.happproxy']] },
      { id: 'incy', name: 'INCY', note: 'Альтернатива из Google Play.', help: 'Добавьте подписку из URL в INCY.', links: [['Google Play', 'https://play.google.com/store/apps/details?id=llc.itdev.incy']] },
      { id: 'v2raytun', name: 'v2RayTun', note: 'Альтернатива из Google Play.', help: 'Добавьте ссылку из буфера обмена либо откройте QR в приложении.', links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.v2raytun.android']] }
    ]
  };

  var platformSelect = document.getElementById('platform');
  var appRoot = document.getElementById('apps');
  var help = document.getElementById('import-help');
  var chosenApp = {};
  var toastTimer;

  function detectPlatform() {
    var ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    if (/Windows/i.test(ua)) return 'windows';
    if (/Macintosh|Mac OS X/i.test(ua)) return 'macos';
    return 'windows';
  }

  function safeLink(href, label) {
    var a = document.createElement('a');
    a.className = 'app-link';
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.referrerPolicy = 'no-referrer';
    a.textContent = label;
    return a;
  }

  function renderApps() {
    var platform = platformSelect.value;
    var apps = appCatalog[platform] || [];
    appRoot.textContent = '';
    if (!apps.some(function (item) { return item.id === chosenApp[platform]; })) {
      chosenApp[platform] = (apps.filter(function (item) { return item.recommended; })[0] || apps[0] || {}).id;
    }
    apps.forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'app-option' + (chosenApp[platform] === item.id ? ' selected' : '');
      var titleRow = document.createElement('div');
      titleRow.className = 'app-title-row';
      var title = document.createElement('span');
      title.className = 'app-title';
      title.textContent = item.name;
      titleRow.appendChild(title);
      if (item.recommended) {
        var badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = 'Рекомендуем';
        titleRow.appendChild(badge);
      }
      var note = document.createElement('p');
      note.className = 'app-note';
      note.textContent = item.note;
      var actions = document.createElement('div');
      actions.className = 'app-actions';
      item.links.forEach(function (link) { actions.appendChild(safeLink(link[1], link[0])); });
      var pick = document.createElement('button');
      pick.type = 'button';
      pick.className = 'app-pick';
      pick.textContent = chosenApp[platform] === item.id ? 'Выбрано' : 'Выбрать приложение';
      pick.addEventListener('click', function () { chosenApp[platform] = item.id; renderApps(); });
      card.appendChild(titleRow);
      card.appendChild(note);
      card.appendChild(actions);
      card.appendChild(pick);
      appRoot.appendChild(card);
    });
    var selected = apps.filter(function (item) { return item.id === chosenApp[platform]; })[0];
    help.textContent = selected ? selected.help : 'Скопируйте ссылку и добавьте её в выбранное приложение.';
  }

  function showToast(message) {
    var node = document.getElementById('toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { node.classList.remove('show'); }, 1900);
  }

  function copyText(value, success) {
    if (!value) return;
    function fallback() {
      var field = document.createElement('textarea');
      field.value = value;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (_e) { ok = false; }
      field.remove();
      showToast(ok ? success : 'Копирование не удалось');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(function () { showToast(success); }, fallback);
    } else fallback();
  }

  function drawQr(text) {
    var canvas = document.getElementById('qr-canvas');
    var code = qrcodegen.QrCode.encodeText(text, qrcodegen.QrCode.Ecc.MEDIUM);
    var margin = 3;
    var size = code.size + margin * 2;
    var scale = Math.max(3, Math.floor(480 / size));
    canvas.width = size * scale;
    canvas.height = size * scale;
    var context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#000';
    for (var y = 0; y < code.size; y++) {
      for (var x = 0; x < code.size; x++) {
        if (code.getModule(x, y)) context.fillRect((x + margin) * scale, (y + margin) * scale, scale, scale);
      }
    }
  }

  function renderKeys(links) {
    var codes = ['sk', 'fi', 'nl'];
    var names = { sk: 'Словакия', fi: 'Финляндия', nl: 'Нидерланды' };
    var root = document.getElementById('keys');
    root.textContent = '';
    var count = 0;
    codes.forEach(function (code) {
      if (!links[code]) return;
      count++;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'key-copy';
      var label = document.createElement('span');
      label.textContent = names[code];
      var action = document.createElement('span');
      action.textContent = 'Скопировать';
      button.appendChild(label);
      button.appendChild(action);
      button.addEventListener('click', function () { copyText(links[code], 'Ключ скопирован'); });
      root.appendChild(button);
    });
    document.getElementById('separate-keys').hidden = count === 0;
  }

  function renderAnnouncements() {
    // The existing first-party feed is optional; it never receives subscription data.
    fetch('./announcements.json', { credentials: 'omit', cache: 'no-cache' }).then(function (response) {
      return response.ok ? response.json() : [];
    }).then(function (items) {
      if (!Array.isArray(items) || !items.length) return;
      var feed = document.createElement('section');
      feed.className = 'card announcement';
      var heading = document.createElement('h2');
      heading.textContent = 'Новости FastReality';
      feed.appendChild(heading);
      items.slice(0, 3).forEach(function (item) {
        var text = String(item.text || '');
        if (!text.trim()) return;
        var entry = document.createElement('article');
        entry.className = 'announcement-item';
        var dateText = window.FastRealityCompat.formatAnnouncementDate(item.time);
        if (dateText) {
          var date = document.createElement('time');
          date.className = 'announcement-date';
          date.textContent = dateText;
          entry.appendChild(date);
        }
        var p = document.createElement('p');
        p.textContent = text;
        entry.appendChild(p);
        feed.appendChild(entry);
      });
      var connectionCard = document.getElementById('connection-block');
      if (feed.children.length > 1 && connectionCard) connectionCard.before(feed);
    }).catch(function () {});
  }

  platformSelect.value = detectPlatform();
  platformSelect.addEventListener('change', renderApps);
  renderApps();
  renderAnnouncements();

  var parsed = window.FastRealityCompat.parse(location);
  var cabinetIdForLogin = parsed.cabinetId || '';
  var logoutLanding = new URLSearchParams(location.search || '').get('fr_logout') === '1';
  var pageTitle = document.getElementById('page-title');
  var hero = document.getElementById('hero');
  var heroEyebrow = document.getElementById('hero-eyebrow');
  var heroLead = document.getElementById('hero-lead');
  var headerLoginLabel = document.getElementById('header-login-label');
  var accountStatus = document.getElementById('account-status');
  var accountRemaining = document.getElementById('account-remaining');
  var accountName = document.getElementById('account-name');
  var accountActions = document.getElementById('account-actions');
  var accountBotLink = document.getElementById('account-bot-link');
  var accountOpenBotLink = document.getElementById('account-open-bot-link');
  var cabinetAuth = document.getElementById('cabinet-auth');
  var cabinetLogin = document.getElementById('cabinet-login');
  var cabinetTelegramLink = document.getElementById('cabinet-telegram-link');
  var cabinetAuthNote = document.getElementById('cabinet-auth-note');
  var cabinetRetry = document.getElementById('cabinet-retry');
  var cabinetLogout = document.getElementById('cabinet-logout');
  var check = { platform: platformSelect.value, hasSubscription: false, legacyKeyCount: Object.keys(parsed.links).length };

  function setCabinetHeader(isLoggedIn) {
    hero.classList.toggle('is-authenticated', isLoggedIn);
    pageTitle.textContent = isLoggedIn ? 'Личный кабинет' : 'Подключите наш сервис';
    heroEyebrow.hidden = isLoggedIn;
    heroLead.hidden = isLoggedIn;
    headerLoginLabel.hidden = isLoggedIn;
  }

  function dayWord(value) {
    var lastTwo = value % 100;
    var last = value % 10;
    if (lastTwo >= 11 && lastTwo <= 14) return 'дней';
    if (last === 1) return 'день';
    if (last >= 2 && last <= 4) return 'дня';
    return 'дней';
  }

  function showQr(value, title) {
    var error = document.getElementById('qr-error');
    var modal = document.getElementById('qr-modal');
    var canvas = document.getElementById('qr-canvas');
    error.hidden = true;
    modal.hidden = true;
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
    try {
      drawQr(value);
      document.getElementById('qr-title').textContent = title;
      document.getElementById('qr-description').textContent = 'Отсканируйте код VPN-приложением. QR создаётся локально на этом устройстве.';
      modal.hidden = false;
      modal.querySelector('.modal-close').focus();
    } catch (_e) {
      error.hidden = false;
      modal.hidden = false;
    }
  }

  function bindConnection(key, value, label) {
    var stateId = key === 'sub' ? 'subscription-state' : key + '-state';
    var copy = document.getElementById('copy-' + key);
    var qr = document.getElementById('qr-' + key);
    var state = document.getElementById(stateId);
    var available = typeof value === 'string' && value.length > 0;
    copy.disabled = !available;
    qr.disabled = !available;
    state.textContent = available ? 'Ссылка готова' : 'Ссылка пока недоступна';
    copy.onclick = available ? function () { copyText(value, 'Ссылка скопирована'); } : null;
    qr.onclick = available ? function () { showQr(value, label); } : null;
    if (key === 'sub') check.hasSubscription = available;
  }

  function renderConnections(profile) {
    profile = profile || {};
    var links = profile.directLinks || {};
    bindConnection('sub', profile.subscriptionUrl || '', 'Ссылка подписки');
    bindConnection('fi', links.fi || '', 'Прямая ссылка FI — Финляндия');
    bindConnection('sk', links.sk || '', 'Прямая ссылка SK — Братислава');
  }

  function renderCabinetProfile(profile) {
    setCabinetHeader(true);
    var status = String(profile.status || 'unavailable').toLowerCase();
    var expiration = profile.expiresAt ? new Date(profile.expiresAt) : null;
    var now = Date.now();
    var hasSubscription = typeof profile.subscriptionUrl === 'string' && profile.subscriptionUrl.length > 0;
    accountActions.hidden = false;
    accountOpenBotLink.href = 'https://t.me/FastRealityBot';
    accountRemaining.hidden = true;
    var login = typeof profile.login === 'string' ? profile.login.trim() : '';
    accountName.textContent = login ? 'Пользователь: ' + login : '';
    accountName.hidden = !login;
    if (status === 'active' && expiration && Number.isFinite(expiration.getTime()) && expiration.getTime() > now) {
      var dateText = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Moscow' }).format(expiration);
      var remaining = Math.max(1, Math.ceil((expiration.getTime() - now) / 86400000));
      accountStatus.textContent = 'Подписка активна до ' + dateText;
      accountRemaining.textContent = 'Осталось ' + remaining + ' ' + dayWord(remaining);
      accountRemaining.hidden = false;
      accountBotLink.href = 'https://t.me/FastRealityBot?start=tariffs';
      accountBotLink.textContent = 'Продлить подписку';
      accountBotLink.hidden = false;
    } else if (status === 'active') {
      accountStatus.textContent = 'Подписка активна';
      accountBotLink.href = 'https://t.me/FastRealityBot?start=tariffs';
      accountBotLink.textContent = 'Продлить подписку';
      accountBotLink.hidden = false;
    } else if (status === 'expired' || (expiration && Number.isFinite(expiration.getTime()) && expiration.getTime() <= now)) {
      accountStatus.textContent = 'Подписка истекла';
      accountBotLink.href = 'https://t.me/FastRealityBot?start=tariffs';
      accountBotLink.textContent = 'Продлить подписку';
      accountBotLink.hidden = false;
    } else if (status === 'disabled' || status === 'limited') {
      accountStatus.textContent = 'Подписка недоступна. Уточните статус в боте FastReality.';
      accountBotLink.hidden = true;
    } else if (!hasSubscription && status !== 'unavailable') {
      accountStatus.textContent = 'Подписки пока нет';
      accountBotLink.href = 'https://t.me/FastRealityBot';
      accountBotLink.textContent = 'Подключить VPN';
      accountBotLink.hidden = false;
    } else {
      accountStatus.textContent = status === 'unavailable' ? 'Не удалось проверить подписку' : 'Статус подписки: ' + status;
      accountBotLink.hidden = true;
    }
    cabinetAuth.hidden = true;
    cabinetRetry.hidden = true;
    cabinetLogout.hidden = false;
    renderConnections(profile);
    var note = document.getElementById('no-subscription');
    note.textContent = status === 'expired' ? 'Подписка истекла. Продлите её в боте FastReality.' :
      'Подписки пока нет. Нажмите «Подключить VPN» в боте FastReality.';
    note.hidden = hasSubscription;
  }

  function cabinetRequest(path, body) {
    var options = { method: body ? 'POST' : 'GET', credentials: 'include', cache: 'no-store', headers: { 'Accept': 'application/json' } };
    if (body) {
      options.headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(body);
    }
    return fetch('https://sub.fastreality.net/api/cabinet/' + path, options).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (payload) {
        return { ok: response.ok, status: response.status, payload: payload };
      });
    });
  }

  function showAuth() {
    setCabinetHeader(false);
    accountStatus.textContent = 'Информация о вашей подписке появится после авторизации.';
    accountRemaining.textContent = '';
    accountRemaining.hidden = true;
    accountName.textContent = '';
    accountName.hidden = true;
    accountActions.hidden = true;
    accountBotLink.hidden = true;
    cabinetAuth.hidden = false;
    cabinetAuthNote.textContent = '';
    cabinetLogin.hidden = false;
    cabinetRetry.hidden = true;
    cabinetLogout.hidden = true;
    document.getElementById('no-subscription').hidden = true;
  }

  function showUnavailable() {
    setCabinetHeader(true);
    accountStatus.textContent = 'Не удалось проверить подписку';
    accountRemaining.textContent = '';
    accountRemaining.hidden = true;
    accountActions.hidden = false;
    accountOpenBotLink.href = 'https://t.me/FastRealityBot';
    accountBotLink.hidden = true;
    cabinetAuth.hidden = false;
    cabinetAuthNote.textContent = 'Не удалось загрузить данные. Попробуйте запросить их ещё раз.';
    cabinetLogin.hidden = true;
    cabinetRetry.hidden = false;
    cabinetLogout.hidden = true;
    document.getElementById('no-subscription').hidden = true;
  }

  function loadCabinet() {
    cabinetRequest('profile').then(function (result) {
      if (result.status === 401) { showAuth(); return; }
      if (!result.ok || !result.payload || typeof result.payload.status !== 'string') { showUnavailable(); return; }
      renderCabinetProfile(result.payload);
    }).catch(showUnavailable);
  }

  function startCabinetLogin() {
    cabinetLogin.disabled = true;
    cabinetAuthNote.textContent = 'Открываем FastReality в Telegram…';
    cabinetTelegramLink.hidden = true;
    var telegramWindow = window.open('about:blank', '_blank');
    if (telegramWindow) telegramWindow.opener = null;
    var endpoint = cabinetIdForLogin ? 'challenge' : 'entry';
    var body = cabinetIdForLogin ? { cabinetId: cabinetIdForLogin } : {};
    cabinetRequest(endpoint, body).then(function (result) {
      var prefix = cabinetIdForLogin ? 'cab_' : 'web_';
      var expected = new RegExp('^https://t\\.me/[A-Za-z0-9_]{5,32}\\?start=' + prefix + '[0-9a-f]{32}$');
      if (!result.ok || !result.payload || typeof result.payload.telegramUrl !== 'string' || !expected.test(result.payload.telegramUrl)) {
        if (telegramWindow) telegramWindow.close();
        cabinetAuthNote.textContent = 'Не удалось начать вход. Попробуйте позже.';
        return;
      }
      if (telegramWindow) {
        telegramWindow.location.replace(result.payload.telegramUrl);
        cabinetAuthNote.textContent = 'Подтвердите вход в чате FastReality и вернитесь на сайт по кнопке из бота.';
      } else {
        cabinetTelegramLink.href = result.payload.telegramUrl;
        cabinetTelegramLink.hidden = false;
        cabinetAuthNote.textContent = 'Браузер заблокировал открытие Telegram. Нажмите ссылку ниже.';
      }
    }).catch(function () {
      if (telegramWindow) telegramWindow.close();
      cabinetAuthNote.textContent = 'Не удалось связаться с сервером. Попробуйте позже.';
    }).finally(function () { cabinetLogin.disabled = false; });
  }

  function finishSessionAndReturnHome() {
    cabinetLogin.disabled = true;
    cabinetRetry.disabled = true;
    cabinetLogout.disabled = true;
    cabinetAuth.hidden = false;
    cabinetAuthNote.textContent = 'Завершаем текущий сеанс…';
    cabinetLogin.hidden = true;
    cabinetRetry.hidden = true;
    cabinetLogout.hidden = true;
    accountActions.hidden = true;
    cabinetRequest('logout', {}).then(function (result) {
      if (!result.ok) throw new Error('logout_failed');
      cabinetIdForLogin = '';
      history.replaceState(null, '', '/');
      renderKeys({});
      renderConnections({});
      showAuth();
      cabinetRetryAction = loadCabinet;
    }).catch(function () {
      setCabinetHeader(false);
      accountStatus.textContent = 'Не удалось завершить сеанс';
      accountRemaining.textContent = '';
      accountRemaining.hidden = true;
      accountName.textContent = '';
      accountName.hidden = true;
      accountBotLink.hidden = true;
      cabinetAuth.hidden = false;
      cabinetAuthNote.textContent = 'Не удалось завершить сеанс. Нажмите «Повторить», чтобы попробовать ещё раз.';
      cabinetLogin.hidden = true;
      cabinetRetry.hidden = false;
      cabinetLogout.hidden = true;
      cabinetRetryAction = finishSessionAndReturnHome;
    }).finally(function () {
      cabinetLogin.disabled = false;
      cabinetRetry.disabled = false;
      cabinetLogout.disabled = false;
    });
  }

  var cabinetRetryAction = loadCabinet;

  if (logoutLanding) {
    renderKeys({});
    renderConnections({});
    showAuth();
    cabinetRetryAction = finishSessionAndReturnHome;
    finishSessionAndReturnHome();
  } else if (parsed.cabinetId) {
    renderKeys({});
    document.getElementById('no-subscription').hidden = true;
    renderConnections({});
    showAuth();
    if (parsed.cabinetTicket) {
      var oneTimeTicket = parsed.cabinetTicket;
      history.replaceState(null, '', String(location.pathname || '/') + '#cab=' + encodeURIComponent(parsed.cabinetId));
      cabinetRequest('exchange', { ticket: oneTimeTicket }).then(function (result) {
        oneTimeTicket = '';
        if (!result.ok) { showAuth(); return; }
        loadCabinet();
      }).catch(function () { oneTimeTicket = ''; showAuth(); });
    } else {
      loadCabinet();
    }
  } else {
    var legacy = !!parsed.subscription || !!parsed.hasUuid || Object.keys(parsed.links).length > 0;
    renderKeys({ nl: parsed.links.nl });
    if (legacy) {
      renderConnections({ subscriptionUrl: parsed.subscription, directLinks: parsed.links });
      accountStatus.textContent = 'Открыта ранее выданная ссылка. Войдите через Telegram, чтобы увидеть текущий статус подписки.';
      accountBotLink.hidden = true;
      cabinetAuth.hidden = false;
      cabinetAuthNote.textContent = 'Старые ключи и подписки доступны ниже. Вход откроет кабинет привязанного Telegram-аккаунта.';
      cabinetLogin.hidden = false;
      cabinetRetry.hidden = true;
      loadCabinet();
    } else {
      renderConnections({});
      loadCabinet();
    }
  }

  cabinetLogin.addEventListener('click', startCabinetLogin);
  cabinetRetry.addEventListener('click', function () { cabinetRetryAction(); });
  cabinetLogout.addEventListener('click', function () {
    cabinetRetryAction = finishSessionAndReturnHome;
    finishSessionAndReturnHome();
  });
  document.querySelectorAll('[data-close-qr]').forEach(function (element) {
    element.addEventListener('click', function () { document.getElementById('qr-modal').hidden = true; });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') document.getElementById('qr-modal').hidden = true;
  });

  // Only non-sensitive flags are exposed for local automated acceptance checks.
  window.FastRealityPageCheck = check;
})();
