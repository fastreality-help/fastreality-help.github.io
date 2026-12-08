(function (root) {
  'use strict';
  function decodeBase64Url(value) {
    var normalized = String(value).replace(/-/g, '+').replace(/_/g, '/');
    while (normalized.length % 4) normalized += '=';
    var binary = atob(normalized);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  }
  function parse(locationLike) {
    var fromHash = String(locationLike.hash || '').length > 1;
    var params = new URLSearchParams(fromHash ? String(locationLike.hash).slice(1) : String(locationLike.search || ''));
    var links = {};
    ['sk', 'fi', 'nl'].forEach(function (code) {
      var encoded = params.get('l_' + code);
      if (encoded) {
        try {
          var decoded = decodeBase64Url(encoded);
          if (/^vless:\/\//i.test(decoded)) links[code] = decoded;
        } catch (_e) { /* Ignore malformed legacy links without exposing their values. */ }
      }
      if (!links[code]) {
        var plain = params.get(code);
        if (plain && /^vless:\/\//i.test(plain)) links[code] = plain;
      }
    });
    var nl = params.get('nl');
    if (nl && /^vless:\/\//i.test(nl)) links.nl = nl;
    var uuid = params.get('uuid');
    var sub = params.get('sub');
    var subscription = '';
    if (sub) {
      try {
        var decodedSub = decodeBase64Url(sub);
        if (/^https?:\/\//i.test(decodedSub)) subscription = decodedSub;
      } catch (_e) {
        if (/^https?:\/\//i.test(sub)) subscription = sub;
      }
    }
    var configId = params.get('c');
    var cabinetId = params.get('cab') || '';
    var cabinetTicket = params.get('ticket') || '';
    if (uuid && /^[0-9a-f-]{36}$/i.test(uuid)) {
      var endpoints = configId === 'ru1'
        ? { sk: ['109.248.59.180', 8443], fi: ['109.248.59.180', 443] }
        : { sk: ['89.46.42.92', 443], fi: ['195.133.26.43', 443] };
      var reality = { sni: 'www.raiffeisen.at', fp: 'qq', pbk: 'V8rq74ZgIaIZrRAjXAq1d6tqin7sma5FhWtUCunZZkI', sid: '05e202202fdf954a', flow: 'xtls-rprx-vision' };
      ['sk', 'fi'].forEach(function (code) {
        if (links[code]) return;
        var ep = endpoints[code];
        var query = new URLSearchParams({ encryption: 'none', flow: reality.flow, type: 'tcp', security: 'reality', sni: reality.sni, fp: reality.fp, pbk: reality.pbk, sid: reality.sid });
        var uid = params.get('uid');
        var remark = (code === 'sk' ? '🇸🇰 SK' : '🇫🇮 FI') + (uid ? ' - ' + uid : '');
        links[code] = 'vless://' + encodeURIComponent(uuid) + '@' + ep[0] + ':' + ep[1] + '?' + query.toString() + '#' + encodeURIComponent(remark);
      });
    }
    return {
      links: links,
      subscription: subscription,
      hasUuid: !!uuid,
      uid: params.get('uid') || '',
      shouldMigrateQuery: !fromHash && !!locationLike.search,
      migratedUrl: !fromHash && locationLike.search ? String(locationLike.pathname || '/') + '#' + params.toString() : '',
      cabinetId: /^[0-9a-f]{32}$/.test(cabinetId) ? cabinetId : '',
      cabinetTicket: /^[A-Za-z0-9_-]{30,128}$/.test(cabinetTicket) ? cabinetTicket : ''
    };
  }
  function formatAnnouncementDate(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    var match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(value.trim());
    if (!match) return '';
    var year = Number(match[1]);
    var month = Number(match[2]);
    var day = Number(match[3]);
    var calendar = new Date(Date.UTC(year, month - 1, day));
    if (calendar.getUTCFullYear() !== year || calendar.getUTCMonth() !== month - 1 || calendar.getUTCDate() !== day) return '';
    var date = new Date(value);
    if (!Number.isFinite(date.getTime())) return '';
    var parts = new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
    }).formatToParts(date);
    var selected = {};
    parts.forEach(function (part) {
      if (part.type === 'day' || part.type === 'month' || part.type === 'year') selected[part.type] = part.value;
    });
    return selected.day && selected.month && selected.year
      ? selected.day + ' ' + selected.month + ' ' + selected.year
      : '';
  }
  root.FastRealityCompat = { parse: parse, formatAnnouncementDate: formatAnnouncementDate };
})(typeof window !== 'undefined' ? window : globalThis);
