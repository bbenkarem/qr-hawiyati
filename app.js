(() => {
  'use strict';

  /* =========================================================
     Storage Keys & Defaults
     ========================================================= */
  const STORAGE_COLLECTION_KEY = 'qr_hawiyati_collection_v1';
  const STORAGE_THEME_KEY = 'qr_hawiyati_theme_v1';
  const STORAGE_DRAFT_KEY = 'qr_hawiyati_draft_v1';

  const COLOR_PALETTES = [
    { name: 'كلاسيكي', fg: '#0f172a', bg: '#ffffff' },
    { name: 'زمردي', fg: '#0f766e', bg: '#ffffff' },
    { name: 'كحلي', fg: '#1e3a8a', bg: '#ffffff' },
    { name: 'بنفسجي', fg: '#5b21b6', bg: '#ffffff' },
    { name: 'عنابي', fg: '#9f1239', bg: '#ffffff' },
    { name: 'داكن دافئ', fg: '#292524', bg: '#faf7f2' }
  ];

  /* =========================================================
     SVG Icons (clean minimalist stroke & brand glyphs)
     ========================================================= */
  const HUB_THEMES = [
    { name: 'زمردي', color: '#0f766e' },
    { name: 'أزرق ملكي', color: '#1d4ed8' },
    { name: 'بنفسجي', color: '#6d28d9' },
    { name: 'عنابي', color: '#be123c' },
    { name: 'أسود أنيق', color: '#0f172a' },
    { name: 'نحاسي', color: '#b45309' }
  ];

  const ICONS = {
    hub: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    vcard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 17a3.5 3.5 0 0 1 7 0"/><path d="M15 9h4M15 13h4M15 17h2"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733-16z"/><path d="M4 20l6.768-6.768m2.46-2.46L20 4"/></svg>`,
    social: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    website: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    sms: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    wifi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
    location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    text: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>`
  };

  /* Logo badge colors + white inner SVG paths (viewBox 0 0 24 24) */
  const BADGE_META = {
    hub: { color: '#0f766e', label: 'روابطي' },
    vcard: { color: '#0f766e', label: 'بطاقة' },
    email: { color: '#dc2626', label: 'بريد' },
    phone: { color: '#0284c7', label: 'هاتف' },
    whatsapp: { color: '#16a34a', label: 'واتساب' },
    facebook: { color: '#1877f2', label: 'فيسبوك' },
    twitter: { color: '#0f172a', label: 'X' },
    social: { color: '#7c3aed', label: 'تواصل' },
    instagram: { color: '#e1306c', label: 'إنستغرام' },
    linkedin: { color: '#0a66c2', label: 'لينكدإن' },
    youtube: { color: '#ff0000', label: 'يوتيوب' },
    tiktok: { color: '#111827', label: 'تيك توك' },
    telegram: { color: '#0088cc', label: 'تيليجرام' },
    snapchat: { color: '#eab308', label: 'سناب شات' },
    github: { color: '#24292f', label: 'GitHub' },
    website: { color: '#0f766e', label: 'موقع' },
    sms: { color: '#0d9488', label: 'SMS' },
    wifi: { color: '#2563eb', label: 'Wi-Fi' },
    location: { color: '#ea580c', label: 'خريطة' },
    text: { color: '#475569', label: 'نص' }
  };

  const SOCIAL_PLATFORMS = [
    { id: 'instagram', name: 'إنستغرام', base: 'https://instagram.com/', placeholder: '@username' },
    { id: 'linkedin', name: 'لينكدإن', base: 'https://linkedin.com/in/', placeholder: 'username' },
    { id: 'youtube', name: 'يوتيوب', base: 'https://youtube.com/@', placeholder: '@channel' },
    { id: 'tiktok', name: 'تيك توك', base: 'https://tiktok.com/@', placeholder: '@username' },
    { id: 'telegram', name: 'تيليجرام', base: 'https://t.me/', placeholder: '@username' },
    { id: 'snapchat', name: 'سناب شات', base: 'https://snapchat.com/add/', placeholder: 'username' },
    { id: 'github', name: 'GitHub', base: 'https://github.com/', placeholder: 'username' }
  ];

  const QR_TYPES = [
    {
      id: 'hub',
      label: 'كود واحد لكل المنصات',
      featured: true,
      defaultCaption: 'امسح للوصول لكل حساباتي',
      desc: 'رمز QR واحد يفتح صفحة أنيقة تحتوي على أزرار مباشرة لبريدك وهاتفك وواتساب وفيسبوك وتويتر وجميع منصاتك.'
    },
    {
      id: 'vcard',
      label: 'بطاقة اتصال (بدون استضافة)',
      defaultCaption: 'امسح لحفظ بياناتي',
      desc: 'يحفظ جميع بياناتك وحساباتك مباشرة داخل جهات اتصال الهاتف بدون إنترنت أو استضافة.'
    },
    {
      id: 'email',
      label: 'بريد إلكتروني',
      defaultCaption: 'امسح لمراسلتي',
      desc: 'يفتح تطبيق البريد الإلكتروني مباشرة بعنوانك مع إمكانية إضافة موضوع ونص جاهز.'
    },
    {
      id: 'phone',
      label: 'رقم هاتف',
      defaultCaption: 'امسح للاتصال بي',
      desc: 'يتيح الاتصال برقمك بلمسة واحدة من كاميرا الهاتف.'
    },
    {
      id: 'whatsapp',
      label: 'واتساب',
      defaultCaption: 'تواصل عبر واتساب',
      desc: 'يفتح محادثة واتساب مباشرة مع رقمك مع رسالة ترحيبية اختيارية.'
    },
    {
      id: 'facebook',
      label: 'فيسبوك',
      defaultCaption: 'تابعني على فيسبوك',
      desc: 'أدخل رابط صفحتك أو اسم المستخدم فقط وسيُحوَّل تلقائياً إلى رابط فيسبوك صحيح.'
    },
    {
      id: 'twitter',
      label: 'تويتر / X',
      defaultCaption: 'تابعني على X',
      desc: 'أدخل اسم المستخدم مثل @username أو رابط الحساب على X / Twitter.'
    },
    {
      id: 'social',
      label: 'منصات أخرى',
      defaultCaption: 'تابع حسابي',
      desc: 'إنستغرام، لينكدإن، يوتيوب، تيك توك، تيليجرام، سناب شات، وGitHub.'
    },
    {
      id: 'website',
      label: 'موقع إلكتروني',
      defaultCaption: 'امسح لزيارة الموقع',
      desc: 'حوّل أي رابط موقع أو متجر أو معرض أعمال إلى رمز QR.'
    },
    {
      id: 'sms',
      label: 'رسالة SMS',
      defaultCaption: 'امسح لإرسال رسالة',
      desc: 'يفتح تطبيق الرسائل النصية مع رقم المستلم ونص الرسالة.'
    },
    {
      id: 'wifi',
      label: 'واي فاي',
      defaultCaption: 'امسح للاتصال بالواي فاي',
      desc: 'يتيح لضيوفك الاتصال بشبكة الواي فاي فوراً بدون كتابة كلمة المرور.'
    },
    {
      id: 'location',
      label: 'موقع جغرافي',
      defaultCaption: 'امسح لعرض الموقع',
      desc: 'شارك موقع منزلك أو متجرك عبر رابط خرائط جوجل أو الإحداثيات.'
    },
    {
      id: 'text',
      label: 'نص حر',
      defaultCaption: 'امسح لقراءة النص',
      desc: 'اكتب أي نص عربي أو إنجليزي أو ملاحظة لتحويلها إلى رمز QR.'
    }
  ];

  /* =========================================================
     App State
     ========================================================= */
  const state = {
    activeType: 'hub',
    hub: {
      hostedUrl: '',
      accent: '#0f766e'
    },
    data: {
      vcard: {
        fullName: '',
        jobTitle: '',
        org: '',
        phone: '',
        whatsapp: '',
        email: '',
        website: '',
        address: '',
        facebook: '',
        twitter: '',
        instagram: '',
        linkedin: '',
        youtube: '',
        tiktok: '',
        telegram: '',
        snapchat: '',
        note: '',
        includeSocialInNote: true
      },
      email: { address: '', subject: '', body: '' },
      phone: { number: '' },
      whatsapp: { number: '', message: '' },
      facebook: { input: '' },
      twitter: { input: '' },
      social: { platform: 'instagram', input: '' },
      website: { url: '' },
      sms: { number: '', message: '' },
      wifi: { ssid: '', password: '', encryption: 'WPA', hidden: false },
      location: { mapsUrl: '', lat: '', lng: '' },
      text: { content: '' }
    },
    options: {
      fgColor: '#0f172a',
      bgColor: '#ffffff',
      dotStyle: 'rounded',
      frameStyle: 'bottom',
      frameText: 'امسح للوصول لكل حساباتي',
      logoMode: 'auto', // 'auto' | 'none' | 'custom'
      customLogoDataUrl: null,
      customLogoImg: null,
      ecLevel: 'Q',
      margin: 4,
      exportSize: 1024
    },
    currentPayload: '',
    currentQr: null,
    currentCaptionTouched: false,
    collection: []
  };

  /* =========================================================
     Helpers & Normalizers
     ========================================================= */
  const utf8Encoder = new TextEncoder();

  function setupQrUtf8() {
    if (typeof window.qrcode !== 'function') return false;
    window.qrcode.stringToBytes = function (str) {
      return Array.from(utf8Encoder.encode(String(str)));
    };
    return true;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeXml(str) {
    return escapeHtml(str);
  }

  function ensureUrl(raw, fallbackBase) {
    const val = String(raw || '').trim();
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(val)) return 'https://' + val;
    if (fallbackBase) {
      const cleaned = val.replace(/^@+/, '').replace(/^\/+/, '');
      return fallbackBase + cleaned;
    }
    return 'https://' + val;
  }

  function normalizePhone(raw) {
    const val = String(raw || '').trim();
    if (!val) return '';
    const hasPlus = val.startsWith('+');
    const digits = val.replace(/[^\d]/g, '');
    return digits ? (hasPlus ? '+' + digits : digits) : '';
  }

  function normalizeWhatsAppDigits(raw) {
    let digits = String(raw || '').replace(/[^\d]/g, '');
    if (digits.startsWith('00')) digits = digits.slice(2);
    return digits;
  }

  function normalizeFacebook(raw) {
    const val = String(raw || '').trim();
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    if (/^(www\.)?(facebook\.com|fb\.com|fb\.me)\//i.test(val)) return 'https://' + val.replace(/^www\./i, 'www.');
    return 'https://www.facebook.com/' + val.replace(/^@+/, '').replace(/^\/+/, '');
  }

  function normalizeTwitter(raw) {
    const val = String(raw || '').trim();
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    if (/^(www\.)?(x\.com|twitter\.com)\//i.test(val)) return 'https://' + val;
    return 'https://x.com/' + val.replace(/^@+/, '').replace(/^\/+/, '');
  }

  function normalizeSocial(platformId, raw) {
    const val = String(raw || '').trim();
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    const plat = SOCIAL_PLATFORMS.find(p => p.id === platformId) || SOCIAL_PLATFORMS[0];
    return ensureUrl(val, plat.base);
  }

  function escapeVCard(val) {
    return String(val || '')
      .replace(/\\/g, '\\\\')
      .replace(/\r?\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  function escapeWifi(val) {
    return String(val || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/:/g, '\\:')
      .replace(/"/g, '\\"');
  }

  function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 0, g: 0, b: 0 };
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }

  function luminance({ r, g, b }) {
    const s = [r, g, b].map(v => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
  }

  function contrastRatio(hex1, hex2) {
    const l1 = luminance(hexToRgb(hex1));
    const l2 = luminance(hexToRgb(hex2));
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function sanitizeFilename(name) {
    return String(name || 'qr-code')
      .trim()
      .replace(/[\\/:*?"<>|]+/g, '-')
      .replace(/\s+/g, '-')
      .slice(0, 60) || 'qr-code';
  }

  /* =========================================================
     Payload Builder
     ========================================================= */
  function encodeProfileHash(profile) {
    const json = JSON.stringify(profile);
    const bytes = utf8Encoder.encode(json);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function buildCompactProfile(d = state.data.vcard) {
    const p = {};
    if (d.fullName?.trim()) p.n = d.fullName.trim();
    const role = [d.jobTitle?.trim(), d.org?.trim()].filter(Boolean).join(' • ');
    if (role) p.j = role;
    if (d.note?.trim()) p.b = d.note.trim();
    if (d.email?.trim()) p.e = d.email.trim();
    if (d.phone?.trim()) p.p = d.phone.trim();
    if (d.whatsapp?.trim()) p.w = d.whatsapp.trim();
    if (d.facebook?.trim()) p.f = normalizeFacebook(d.facebook);
    if (d.twitter?.trim()) p.x = normalizeTwitter(d.twitter);
    if (d.instagram?.trim()) p.i = normalizeSocial('instagram', d.instagram);
    if (d.linkedin?.trim()) p.l = normalizeSocial('linkedin', d.linkedin);
    if (d.youtube?.trim()) p.y = normalizeSocial('youtube', d.youtube);
    if (d.tiktok?.trim()) p.t = normalizeSocial('tiktok', d.tiktok);
    if (d.telegram?.trim()) p.g = normalizeSocial('telegram', d.telegram);
    if (d.snapchat?.trim()) p.s = normalizeSocial('snapchat', d.snapchat);
    if (d.website?.trim()) p.u = ensureUrl(d.website);
    if (state.hub.accent) p.c = state.hub.accent;
    return p;
  }

  function hasProfileLinks(profile) {
    return Boolean(
      profile.n || profile.e || profile.p || profile.w || profile.f ||
      profile.x || profile.i || profile.l || profile.y || profile.t ||
      profile.g || profile.s || profile.u || profile.b
    );
  }

  const PUBLIC_DEFAULT_CARD_URL = 'https://bbenkarem.github.io/qr-hawiyati/card.html';

  function getLocalCardUrl(profile) {
    const hash = encodeProfileHash(profile);
    try {
      const cur = window.location.href;
      if (!isLocalOrFileUrl(cur)) {
        return new URL('card.html#d=' + hash, cur).href;
      }
      return PUBLIC_DEFAULT_CARD_URL + '#d=' + hash;
    } catch {
      return PUBLIC_DEFAULT_CARD_URL + '#d=' + hash;
    }
  }

  function buildHubUrl(d = state.data.vcard) {
    const profile = buildCompactProfile(d);
    if (!hasProfileLinks(profile) && !state.hub.hostedUrl.trim()) return '';
    const custom = state.hub.hostedUrl.trim();
    if (custom) {
      const normalized = ensureUrl(custom);
      if (/(^|\/)card\.html(\?.*)?$/i.test(normalized) || normalized.endsWith('/')) {
        const cleanBase = normalized.split('#')[0];
        const isCardHtml = /(^|\/)card\.html(\?.*)?$/i.test(cleanBase);
        return hasProfileLinks(profile)
          ? cleanBase + (isCardHtml ? '' : 'card.html') + '#d=' + encodeProfileHash(profile)
          : cleanBase;
      }
      // Standalone hosted page (e.g. my-card.html) -> ultra-short permanent QR!
      return normalized;
    }
    return getLocalCardUrl(profile);
  }

  function isLocalOrFileUrl(url) {
    if (!url) return false;
    return /^file:/i.test(url) || /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:|\/|$)/i.test(url);
  }

  function buildPayload(type, dataObj) {
    const d = dataObj || state.data[type === 'hub' ? 'vcard' : type];

    switch (type) {
      case 'hub':
        return buildHubUrl(d);

      case 'vcard': {
        const lines = ['BEGIN:VCARD', 'VERSION:3.0'];
        const name = (d.fullName || '').trim();
        const hasAny =
          name || d.jobTitle || d.org || d.phone || d.whatsapp || d.email ||
          d.website || d.address || d.facebook || d.twitter || d.instagram ||
          d.linkedin || d.youtube || d.tiktok || d.telegram || d.snapchat || d.note;
        if (!hasAny) return '';

        const fnValue = name || (d.org || '').trim() || 'بطاقة تواصل';
        lines.push(`FN:${escapeVCard(fnValue)}`);
        lines.push(`N:${escapeVCard(fnValue)};;;;`);
        if (d.org?.trim()) lines.push(`ORG:${escapeVCard(d.org.trim())}`);
        if (d.jobTitle?.trim()) lines.push(`TITLE:${escapeVCard(d.jobTitle.trim())}`);
        if (d.phone?.trim()) lines.push(`TEL;TYPE=CELL,VOICE:${normalizePhone(d.phone) || d.phone.trim()}`);
        if (d.whatsapp?.trim()) {
          const waDigits = normalizeWhatsAppDigits(d.whatsapp);
          if (waDigits) {
            lines.push(`TEL;TYPE=MSG:${normalizePhone(d.whatsapp)}`);
            lines.push(`URL;TYPE=WhatsApp:https://wa.me/${waDigits}`);
          }
        }
        if (d.email?.trim()) lines.push(`EMAIL;TYPE=INTERNET:${d.email.trim()}`);
        if (d.website?.trim()) lines.push(`URL:${ensureUrl(d.website)}`);
        if (d.address?.trim()) lines.push(`ADR;TYPE=WORK:;;${escapeVCard(d.address.trim())};;;;`);

        const socials = [];
        const addSocial = (label, profileType, url) => {
          if (!url) return;
          lines.push(`X-SOCIALPROFILE;TYPE=${profileType}:${url}`);
          socials.push(`${label}: ${url}`);
        };
        addSocial('Facebook', 'facebook', normalizeFacebook(d.facebook));
        addSocial('X', 'twitter', normalizeTwitter(d.twitter));
        addSocial('Instagram', 'instagram', normalizeSocial('instagram', d.instagram));
        addSocial('LinkedIn', 'linkedin', normalizeSocial('linkedin', d.linkedin));
        addSocial('YouTube', 'youtube', normalizeSocial('youtube', d.youtube));
        addSocial('TikTok', 'tiktok', normalizeSocial('tiktok', d.tiktok));
        addSocial('Telegram', 'telegram', normalizeSocial('telegram', d.telegram));
        addSocial('Snapchat', 'snapchat', normalizeSocial('snapchat', d.snapchat));

        const noteParts = [];
        if (d.note?.trim()) noteParts.push(d.note.trim());
        if (d.includeSocialInNote && socials.length) {
          noteParts.push(socials.join('\n'));
        }
        if (noteParts.length) {
          lines.push(`NOTE:${escapeVCard(noteParts.join('\n\n'))}`);
        }

        lines.push('END:VCARD');
        return lines.join('\n');
      }

      case 'email': {
        const addr = (d.address || '').trim();
        if (!addr) return '';
        const params = [];
        if (d.subject?.trim()) params.push(`subject=${encodeURIComponent(d.subject.trim())}`);
        if (d.body?.trim()) params.push(`body=${encodeURIComponent(d.body.trim())}`);
        return `mailto:${addr}${params.length ? '?' + params.join('&') : ''}`;
      }

      case 'phone': {
        const num = normalizePhone(d.number);
        return num ? `tel:${num}` : '';
      }

      case 'whatsapp': {
        const digits = normalizeWhatsAppDigits(d.number);
        if (!digits) return '';
        const msg = d.message?.trim() ? `?text=${encodeURIComponent(d.message.trim())}` : '';
        return `https://wa.me/${digits}${msg}`;
      }

      case 'facebook':
        return normalizeFacebook(d.input);

      case 'twitter':
        return normalizeTwitter(d.input);

      case 'social':
        return normalizeSocial(d.platform || 'instagram', d.input);

      case 'website':
        return ensureUrl(d.url);

      case 'sms': {
        const num = normalizePhone(d.number);
        if (!num) return '';
        const msg = d.message?.trim() ? `?body=${encodeURIComponent(d.message.trim())}` : '';
        return `sms:${num}${msg}`;
      }

      case 'wifi': {
        const ssid = (d.ssid || '').trim();
        if (!ssid) return '';
        const enc = d.encryption || 'WPA';
        const pass = enc === 'nopass' ? '' : (d.password || '');
        const hidden = d.hidden ? 'true' : 'false';
        return `WIFI:T:${enc};S:${escapeWifi(ssid)};P:${escapeWifi(pass)};H:${hidden};;`;
      }

      case 'location': {
        const mapsUrl = (d.mapsUrl || '').trim();
        if (mapsUrl) return ensureUrl(mapsUrl);
        const lat = (d.lat || '').trim();
        const lng = (d.lng || '').trim();
        if (lat && lng) return `geo:${lat},${lng}?q=${lat},${lng}`;
        return '';
      }

      case 'text':
        return (d.content || '').trim();

      default:
        return '';
    }
  }

  function getActiveIconKey(type = state.activeType) {
    if (type === 'social') return state.data.social.platform || 'social';
    return type;
  }

  function getEffectiveEcLevel(opts = state.options) {
    const wantsLogo = opts.logoMode === 'custom' ? Boolean(opts.customLogoImg || opts.customLogoDataUrl) : opts.logoMode === 'auto';
    if (wantsLogo && (opts.ecLevel === 'L' || opts.ecLevel === 'M')) {
      return 'Q';
    }
    return opts.ecLevel || 'Q';
  }

  /* =========================================================
     QR Matrix Generation & Rendering (Canvas + SVG)
     ========================================================= */
  function createQrMatrix(payload, ecLevel) {
    if (!payload) return null;
    const qr = window.qrcode(0, ecLevel);
    qr.addData(payload, 'Byte');
    qr.make();
    return qr;
  }

  function isFinderModule(row, col, count) {
    const inTopLeft = row < 7 && col < 7;
    const inTopRight = row < 7 && col >= count - 7;
    const inBottomLeft = row >= count - 7 && col < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawFinderEyeCanvas(ctx, x, y, cellSize, fg, bg, rounded) {
    const outer = cellSize * 7;
    const mid = cellSize * 5;
    const inner = cellSize * 3;
    ctx.fillStyle = fg;
    drawRoundedRect(ctx, x, y, outer, outer, rounded ? cellSize * 1.4 : 0);
    ctx.fill();
    ctx.fillStyle = bg;
    drawRoundedRect(ctx, x + cellSize, y + cellSize, mid, mid, rounded ? cellSize * 0.9 : 0);
    ctx.fill();
    ctx.fillStyle = fg;
    drawRoundedRect(ctx, x + cellSize * 2, y + cellSize * 2, inner, inner, rounded ? cellSize * 0.55 : 0);
    ctx.fill();
  }

  function getBadgeSvgDataUrl(iconKey, bgColor) {
    const iconSvg = ICONS[iconKey] || ICONS.vcard;
    const inner = iconSvg
      .replace(/<svg[^>]*>/i, '')
      .replace(/<\/svg>/i, '')
      .replace(/currentColor/g, '#ffffff');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect x="4" y="4" width="56" height="56" rx="16" fill="${escapeXml(bgColor)}"/>
      <g transform="translate(16 16) scale(1.3333)" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${inner}</g>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const badgeImageCache = new Map();

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  async function getBadgeImage(iconKey, color) {
    const key = `${iconKey}|${color}`;
    if (badgeImageCache.has(key)) return badgeImageCache.get(key);
    const dataUrl = getBadgeSvgDataUrl(iconKey, color);
    try {
      const img = await loadImage(dataUrl);
      badgeImageCache.set(key, img);
      return img;
    } catch {
      return null;
    }
  }

  async function renderQrToCanvas(canvas, qr, opts, iconKey) {
    const size = opts.size || 640;
    const marginModules = Number(opts.margin ?? 4);
    const fg = opts.fgColor || '#0f172a';
    const bg = opts.bgColor || '#ffffff';
    const dotStyle = opts.dotStyle || 'rounded';
    const frameStyle = opts.frameStyle || 'bottom';
    const frameText = String(opts.frameText || '').trim();
    const showCaption = frameStyle !== 'none' && frameText.length > 0;

    const padOuter = frameStyle === 'full' ? Math.round(size * 0.045) : 0;
    const captionH = showCaption ? Math.round(size * 0.135) : 0;
    const qrAreaSize = size;
    const canvasW = qrAreaSize + padOuter * 2;
    const canvasH = qrAreaSize + padOuter * 2 + captionH;

    canvas.width = canvasW;
    canvas.height = canvasH;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvasW, canvasH);

    // Outer frame background
    ctx.fillStyle = frameStyle === 'full' ? fg : bg;
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Inner QR surface
    const qrX = padOuter;
    const qrY = padOuter;
    if (frameStyle === 'full') {
      ctx.fillStyle = bg;
      drawRoundedRect(ctx, qrX, qrY, qrAreaSize, qrAreaSize, Math.round(size * 0.04));
      ctx.fill();
    } else {
      ctx.fillStyle = bg;
      ctx.fillRect(qrX, qrY, qrAreaSize, qrAreaSize);
    }

    const moduleCount = qr.getModuleCount();
    const totalModules = moduleCount + marginModules * 2;
    const cellSize = qrAreaSize / totalModules;
    const offsetX = qrX + marginModules * cellSize;
    const offsetY = qrY + marginModules * cellSize;

    // Draw data modules
    ctx.fillStyle = fg;
    for (let r = 0; r < moduleCount; r++) {
      for (let c = 0; c < moduleCount; c++) {
        if (isFinderModule(r, c, moduleCount)) continue;
        if (!qr.isDark(r, c)) continue;
        const x = offsetX + c * cellSize;
        const y = offsetY + r * cellSize;
        if (dotStyle === 'dots') {
          ctx.beginPath();
          ctx.arc(x + cellSize / 2, y + cellSize / 2, cellSize * 0.44, 0, Math.PI * 2);
          ctx.fill();
        } else if (dotStyle === 'rounded') {
          const inset = cellSize * 0.04;
          drawRoundedRect(ctx, x + inset, y + inset, cellSize - inset * 2, cellSize - inset * 2, cellSize * 0.28);
          ctx.fill();
        } else {
          // Slight overlap avoids hairline gaps on canvas scaling
          ctx.fillRect(x, y, cellSize + 0.35, cellSize + 0.35);
        }
      }
    }

    // Crisp finder patterns
    const roundedEyes = dotStyle !== 'square';
    drawFinderEyeCanvas(ctx, offsetX, offsetY, cellSize, fg, bg, roundedEyes);
    drawFinderEyeCanvas(ctx, offsetX + (moduleCount - 7) * cellSize, offsetY, cellSize, fg, bg, roundedEyes);
    drawFinderEyeCanvas(ctx, offsetX, offsetY + (moduleCount - 7) * cellSize, cellSize, fg, bg, roundedEyes);

    // Optional Center Logo / Auto Icon (safe size ~17.5% of QR matrix)
    const logoMode = opts.logoMode || 'auto';
    let logoImg = null;
    if (logoMode === 'custom' && opts.customLogoImg) {
      logoImg = opts.customLogoImg;
    } else if (logoMode === 'auto' && iconKey) {
      const meta = BADGE_META[iconKey] || BADGE_META.vcard;
      logoImg = await getBadgeImage(iconKey, meta.color);
    }

    if (logoImg) {
      const matrixPx = moduleCount * cellSize;
      const boxSize = Math.round(matrixPx * 0.19);
      const pad = Math.max(4, Math.round(boxSize * 0.11));
      const bx = offsetX + (matrixPx - boxSize) / 2;
      const by = offsetY + (matrixPx - boxSize) / 2;

      ctx.fillStyle = bg;
      drawRoundedRect(ctx, bx - pad, by - pad, boxSize + pad * 2, boxSize + pad * 2, Math.round(boxSize * 0.26));
      ctx.fill();

      ctx.save();
      drawRoundedRect(ctx, bx, by, boxSize, boxSize, Math.round(boxSize * 0.22));
      ctx.clip();
      ctx.drawImage(logoImg, bx, by, boxSize, boxSize);
      ctx.restore();
    }

    // Frame Caption Text
    if (showCaption) {
      const barY = qrY + qrAreaSize;
      if (frameStyle === 'bottom') {
        ctx.fillStyle = fg;
        ctx.fillRect(0, barY, canvasW, captionH);
      }
      ctx.fillStyle = bg;
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const fontSize = Math.max(18, Math.round(size * 0.056));
      ctx.font = `700 ${fontSize}px Cairo, system-ui, Segoe UI, Tahoma, sans-serif`;
      ctx.fillText(frameText, canvasW / 2, barY + captionH / 2 + (frameStyle === 'full' ? padOuter * 0.35 : 0), canvasW - 36);
    }
  }

  function buildQrSvg(qr, opts, iconKey) {
    const size = opts.size || 1024;
    const marginModules = Number(opts.margin ?? 4);
    const fg = opts.fgColor || '#0f172a';
    const bg = opts.bgColor || '#ffffff';
    const dotStyle = opts.dotStyle || 'rounded';
    const frameStyle = opts.frameStyle || 'bottom';
    const frameText = String(opts.frameText || '').trim();
    const showCaption = frameStyle !== 'none' && frameText.length > 0;

    const padOuter = frameStyle === 'full' ? Math.round(size * 0.045) : 0;
    const captionH = showCaption ? Math.round(size * 0.135) : 0;
    const canvasW = size + padOuter * 2;
    const canvasH = size + padOuter * 2 + captionH;

    const moduleCount = qr.getModuleCount();
    const totalModules = moduleCount + marginModules * 2;
    const cellSize = size / totalModules;
    const offsetX = padOuter + marginModules * cellSize;
    const offsetY = padOuter + marginModules * cellSize;

    const parts = [];
    parts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${canvasW}" height="${canvasH}" viewBox="0 0 ${canvasW} ${canvasH}">`);
    parts.push(`<rect width="${canvasW}" height="${canvasH}" fill="${escapeXml(frameStyle === 'full' ? fg : bg)}"/>`);

    if (frameStyle === 'full') {
      const r = Math.round(size * 0.04);
      parts.push(`<rect x="${padOuter}" y="${padOuter}" width="${size}" height="${size}" rx="${r}" fill="${escapeXml(bg)}"/>`);
    }

    // Data modules
    const dataShapes = [];
    for (let r = 0; r < moduleCount; r++) {
      for (let c = 0; c < moduleCount; c++) {
        if (isFinderModule(r, c, moduleCount)) continue;
        if (!qr.isDark(r, c)) continue;
        const x = +(offsetX + c * cellSize).toFixed(2);
        const y = +(offsetY + r * cellSize).toFixed(2);
        if (dotStyle === 'dots') {
          const cx = +(x + cellSize / 2).toFixed(2);
          const cy = +(y + cellSize / 2).toFixed(2);
          const rad = +(cellSize * 0.44).toFixed(2);
          dataShapes.push(`<circle cx="${cx}" cy="${cy}" r="${rad}"/>`);
        } else if (dotStyle === 'rounded') {
          const inset = cellSize * 0.04;
          const w = +(cellSize - inset * 2).toFixed(2);
          const rx = +(cellSize * 0.28).toFixed(2);
          dataShapes.push(`<rect x="${+(x + inset).toFixed(2)}" y="${+(y + inset).toFixed(2)}" width="${w}" height="${w}" rx="${rx}"/>`);
        } else {
          const w = +(cellSize + 0.15).toFixed(2);
          dataShapes.push(`<rect x="${x}" y="${y}" width="${w}" height="${w}"/>`);
        }
      }
    }
    parts.push(`<g fill="${escapeXml(fg)}">${dataShapes.join('')}</g>`);

    // Finder patterns
    const roundedEyes = dotStyle !== 'square';
    const eyeCoords = [
      [offsetX, offsetY],
      [offsetX + (moduleCount - 7) * cellSize, offsetY],
      [offsetX, offsetY + (moduleCount - 7) * cellSize]
    ];
    for (const [ex, ey] of eyeCoords) {
      const o = +(cellSize * 7).toFixed(2);
      const m = +(cellSize * 5).toFixed(2);
      const i = +(cellSize * 3).toFixed(2);
      const r1 = roundedEyes ? +(cellSize * 1.4).toFixed(2) : 0;
      const r2 = roundedEyes ? +(cellSize * 0.9).toFixed(2) : 0;
      const r3 = roundedEyes ? +(cellSize * 0.55).toFixed(2) : 0;
      parts.push(`<rect x="${+ex.toFixed(2)}" y="${+ey.toFixed(2)}" width="${o}" height="${o}" rx="${r1}" fill="${escapeXml(fg)}"/>`);
      parts.push(`<rect x="${+(ex + cellSize).toFixed(2)}" y="${+(ey + cellSize).toFixed(2)}" width="${m}" height="${m}" rx="${r2}" fill="${escapeXml(bg)}"/>`);
      parts.push(`<rect x="${+(ex + cellSize * 2).toFixed(2)}" y="${+(ey + cellSize * 2).toFixed(2)}" width="${i}" height="${i}" rx="${r3}" fill="${escapeXml(fg)}"/>`);
    }

    // Center logo
    const logoMode = opts.logoMode || 'auto';
    if (logoMode === 'custom' && opts.customLogoDataUrl) {
      const matrixPx = moduleCount * cellSize;
      const boxSize = Math.round(matrixPx * 0.19);
      const pad = Math.max(4, Math.round(boxSize * 0.11));
      const bx = +(offsetX + (matrixPx - boxSize) / 2).toFixed(2);
      const by = +(offsetY + (matrixPx - boxSize) / 2).toFixed(2);
      parts.push(`<rect x="${bx - pad}" y="${by - pad}" width="${boxSize + pad * 2}" height="${boxSize + pad * 2}" rx="${Math.round(boxSize * 0.26)}" fill="${escapeXml(bg)}"/>`);
      parts.push(`<image href="${escapeXml(opts.customLogoDataUrl)}" x="${bx}" y="${by}" width="${boxSize}" height="${boxSize}" preserveAspectRatio="xMidYMid slice"/>`);
    } else if (logoMode === 'auto' && iconKey) {
      const meta = BADGE_META[iconKey] || BADGE_META.vcard;
      const matrixPx = moduleCount * cellSize;
      const boxSize = Math.round(matrixPx * 0.19);
      const pad = Math.max(4, Math.round(boxSize * 0.11));
      const bx = +(offsetX + (matrixPx - boxSize) / 2).toFixed(2);
      const by = +(offsetY + (matrixPx - boxSize) / 2).toFixed(2);
      const iconSvg = (ICONS[iconKey] || ICONS.vcard)
        .replace(/<svg[^>]*>/i, '')
        .replace(/<\/svg>/i, '')
        .replace(/currentColor/g, '#ffffff');
      const innerScale = (boxSize * 0.56) / 24;
      const tx = bx + boxSize * 0.22;
      const ty = by + boxSize * 0.22;
      parts.push(`<rect x="${bx - pad}" y="${by - pad}" width="${boxSize + pad * 2}" height="${boxSize + pad * 2}" rx="${Math.round(boxSize * 0.26)}" fill="${escapeXml(bg)}"/>`);
      parts.push(`<rect x="${bx}" y="${by}" width="${boxSize}" height="${boxSize}" rx="${Math.round(boxSize * 0.22)}" fill="${escapeXml(meta.color)}"/>`);
      parts.push(`<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${innerScale.toFixed(3)})" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${iconSvg}</g>`);
    }

    if (showCaption) {
      const barY = padOuter + size;
      if (frameStyle === 'bottom') {
        parts.push(`<rect x="0" y="${barY}" width="${canvasW}" height="${captionH}" fill="${escapeXml(fg)}"/>`);
      }
      const fontSize = Math.max(18, Math.round(size * 0.056));
      const textY = +(barY + captionH / 2 + (frameStyle === 'full' ? padOuter * 0.35 : 0)).toFixed(2);
      parts.push(`<text x="${canvasW / 2}" y="${textY}" text-anchor="middle" dominant-baseline="central" direction="rtl" fill="${escapeXml(bg)}" font-family="Cairo, system-ui, Segoe UI, Tahoma, sans-serif" font-weight="700" font-size="${fontSize}">${escapeXml(frameText)}</text>`);
    }

    parts.push('</svg>');
    return parts.join('');
  }

  /* =========================================================
     DOM Elements
     ========================================================= */
  const els = {
    typeTabs: document.getElementById('typeTabs'),
    activeTypeTitle: document.getElementById('activeTypeTitle'),
    activeTypeDesc: document.getElementById('activeTypeDesc'),
    resetFormBtn: document.getElementById('resetFormBtn'),
    qrForm: document.getElementById('qrForm'),
    batchCallout: document.getElementById('batchCallout'),
    hubCallout: document.getElementById('hubCallout'),
    exportHubHtmlBtn: document.getElementById('exportHubHtmlBtn'),
    openHubPreviewBtn: document.getElementById('openHubPreviewBtn'),
    copyHubUrlBtn: document.getElementById('copyHubUrlBtn'),
    hubLocalNotice: document.getElementById('hubLocalNotice'),
    generateAllBtn: document.getElementById('generateAllBtn'),
    paletteRow: document.getElementById('paletteRow'),
    fgColor: document.getElementById('fgColor'),
    fgColorHex: document.getElementById('fgColorHex'),
    bgColor: document.getElementById('bgColor'),
    bgColorHex: document.getElementById('bgColorHex'),
    contrastWarning: document.getElementById('contrastWarning'),
    dotStyle: document.getElementById('dotStyle'),
    frameStyle: document.getElementById('frameStyle'),
    frameText: document.getElementById('frameText'),
    logoUploadRow: document.getElementById('logoUploadRow'),
    logoFileInput: document.getElementById('logoFileInput'),
    clearLogoBtn: document.getElementById('clearLogoBtn'),
    ecLevel: document.getElementById('ecLevel'),
    qrMargin: document.getElementById('qrMargin'),
    exportSize: document.getElementById('exportSize'),
    previewTypeBadge: document.getElementById('previewTypeBadge'),
    qualityIndicator: document.getElementById('qualityIndicator'),
    qrCanvas: document.getElementById('qrCanvas'),
    qrEmptyState: document.getElementById('qrEmptyState'),
    metaBytes: document.getElementById('metaBytes'),
    metaVersion: document.getElementById('metaVersion'),
    metaEC: document.getElementById('metaEC'),
    downloadPngBtn: document.getElementById('downloadPngBtn'),
    downloadSvgBtn: document.getElementById('downloadSvgBtn'),
    copyImageBtn: document.getElementById('copyImageBtn'),
    saveToCollectionBtn: document.getElementById('saveToCollectionBtn'),
    printSingleBtn: document.getElementById('printSingleBtn'),
    downloadVcfBtn: document.getElementById('downloadVcfBtn'),
    vcardPreview: document.getElementById('vcardPreview'),
    payloadText: document.getElementById('payloadText'),
    copyPayloadBtn: document.getElementById('copyPayloadBtn'),
    collectionSection: document.getElementById('collectionSection'),
    collectionCount: document.getElementById('collectionCount'),
    collectionGrid: document.getElementById('collectionGrid'),
    collectionEmpty: document.getElementById('collectionEmpty'),
    openCollectionBtn: document.getElementById('openCollectionBtn'),
    printCollectionBtn: document.getElementById('printCollectionBtn'),
    clearCollectionBtn: document.getElementById('clearCollectionBtn'),
    themeToggle: document.getElementById('themeToggle'),
    printArea: document.getElementById('printArea'),
    toastContainer: document.getElementById('toastContainer')
  };

  /* =========================================================
     Toast Notifications
     ========================================================= */
  function showToast(message, kind = 'default') {
    const t = document.createElement('div');
    t.className = `toast ${kind}`;
    t.textContent = message;
    els.toastContainer.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transition = 'opacity 0.25s ease';
      setTimeout(() => t.remove(), 260);
    }, 2600);
  }

  /* =========================================================
     Render Type Tabs & Form Fields
     ========================================================= */
  function renderTypeTabs() {
    els.typeTabs.innerHTML = QR_TYPES.map(t => `
      <button type="button" role="tab" aria-selected="${t.id === state.activeType}"
        class="type-tab ${t.id === state.activeType ? 'active' : ''} ${t.featured ? 'featured' : ''}"
        data-type="${t.id}">
        ${ICONS[t.id] || ''}
        <span>${t.label}</span>
      </button>
    `).join('');

    els.typeTabs.querySelectorAll('.type-tab').forEach(btn => {
      btn.addEventListener('click', () => switchType(btn.dataset.type));
    });
  }

  function renderPalettes() {
    els.paletteRow.innerHTML = COLOR_PALETTES.map(p => `
      <button type="button" class="palette-swatch" data-fg="${p.fg}" data-bg="${p.bg}">
        <span class="swatch-dot" style="background:${p.fg}"></span>
        <span>${p.name}</span>
      </button>
    `).join('');

    els.paletteRow.querySelectorAll('.palette-swatch').forEach(btn => {
      btn.addEventListener('click', () => {
        state.options.fgColor = btn.dataset.fg;
        state.options.bgColor = btn.dataset.bg;
        syncColorInputs();
        updateContrastWarning();
        updatePreview();
      });
    });
  }

  function syncColorInputs() {
    els.fgColor.value = state.options.fgColor;
    els.fgColorHex.value = state.options.fgColor;
    els.bgColor.value = state.options.bgColor;
    els.bgColorHex.value = state.options.bgColor;
  }

  function fieldHtml({ id, label, value = '', placeholder = '', type = 'text', dir = 'rtl', hint = '' }) {
    const isTextarea = type === 'textarea';
    const inputEl = isTextarea
      ? `<textarea class="input" data-field="${id}" placeholder="${escapeHtml(placeholder)}" dir="${dir}">${escapeHtml(value)}</textarea>`
      : `<input class="input" type="${type}" data-field="${id}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" dir="${dir}" />`;
    return `
      <div class="field-group">
        <label class="field-label">${escapeHtml(label)}${hint ? ` <span class="hint">${escapeHtml(hint)}</span>` : ''}</label>
        ${inputEl}
      </div>
    `;
  }

  function buildProfileFormSections(d) {
    return `
      <div class="form-section">
        <h3 class="form-section-title">${ICONS.vcard} المعلومات الأساسية</h3>
        <div class="form-grid-2">
          ${fieldHtml({ id: 'fullName', label: 'الاسم الكامل أو اسم النشاط', value: d.fullName, placeholder: 'مثال: أحمد محمد' })}
          ${fieldHtml({ id: 'jobTitle', label: 'المسمى أو الوصف المختصر', value: d.jobTitle, placeholder: 'مثال: مصمم / صانع محتوى / متجر' })}
          ${fieldHtml({ id: 'org', label: 'الشركة أو الجهة', value: d.org, placeholder: 'اختياري' })}
          ${fieldHtml({ id: 'address', label: 'العنوان / المدينة', value: d.address, placeholder: 'مثال: الرياض، السعودية' })}
        </div>
      </div>

      <div class="form-section">
        <h3 class="form-section-title">${ICONS.phone} التواصل المباشر</h3>
        <div class="form-grid-2">
          ${fieldHtml({ id: 'phone', label: 'رقم الهاتف', value: d.phone, placeholder: '+966500000000', type: 'tel', dir: 'ltr' })}
          ${fieldHtml({ id: 'whatsapp', label: 'رقم واتساب', value: d.whatsapp, placeholder: '+966500000000', type: 'tel', dir: 'ltr' })}
          ${fieldHtml({ id: 'email', label: 'البريد الإلكتروني', value: d.email, placeholder: 'name@example.com', type: 'email', dir: 'ltr' })}
          ${fieldHtml({ id: 'website', label: 'الموقع الإلكتروني', value: d.website, placeholder: 'https://example.com', type: 'url', dir: 'ltr' })}
        </div>
      </div>

      <div class="form-section">
        <h3 class="form-section-title">${ICONS.social} حسابات التواصل الاجتماعي</h3>
        <div class="form-grid-2">
          ${fieldHtml({ id: 'facebook', label: 'فيسبوك (Facebook)', value: d.facebook, placeholder: 'facebook.com/yourpage', dir: 'ltr' })}
          ${fieldHtml({ id: 'twitter', label: 'تويتر / X', value: d.twitter, placeholder: '@username', dir: 'ltr' })}
          ${fieldHtml({ id: 'instagram', label: 'إنستغرام (Instagram)', value: d.instagram, placeholder: '@username', dir: 'ltr' })}
          ${fieldHtml({ id: 'linkedin', label: 'لينكدإن (LinkedIn)', value: d.linkedin, placeholder: 'username', dir: 'ltr' })}
          ${fieldHtml({ id: 'youtube', label: 'يوتيوب (YouTube)', value: d.youtube, placeholder: '@channel', dir: 'ltr' })}
          ${fieldHtml({ id: 'tiktok', label: 'تيك توك (TikTok)', value: d.tiktok, placeholder: '@username', dir: 'ltr' })}
          ${fieldHtml({ id: 'telegram', label: 'تيليجرام (Telegram)', value: d.telegram, placeholder: '@username', dir: 'ltr' })}
          ${fieldHtml({ id: 'snapchat', label: 'سناب شات (Snapchat)', value: d.snapchat, placeholder: 'username', dir: 'ltr' })}
        </div>
        <div style="margin-top:12px;">
          ${fieldHtml({ id: 'note', label: 'نبذة قصيرة', value: d.note, placeholder: 'أي ملاحظة أو تعريف قصير يظهر داخل صفحتك', type: 'textarea' })}
        </div>
      </div>
    `;
  }

  function renderActiveForm() {
    const typeInfo = QR_TYPES.find(t => t.id === state.activeType);
    els.activeTypeTitle.textContent = typeInfo.label;
    els.activeTypeDesc.textContent = typeInfo.desc;
    els.previewTypeBadge.textContent = typeInfo.label;
    els.hubCallout.classList.toggle('hidden', state.activeType !== 'hub');
    els.batchCallout.classList.toggle('hidden', state.activeType !== 'vcard');
    els.downloadVcfBtn.classList.toggle('hidden', state.activeType !== 'vcard' && state.activeType !== 'hub');
    els.copyHubUrlBtn.classList.toggle('hidden', state.activeType !== 'hub');

    const dataKey = state.activeType === 'hub' ? 'vcard' : state.activeType;
    const d = state.data[dataKey];
    let html = '';

    switch (state.activeType) {
      case 'hub':
        html = `
          <div class="form-section">
            <h3 class="form-section-title">${ICONS.hub} إعداد رابط الصفحة الموحدة</h3>
            <div class="field-group">
              <label class="field-label">رابط الاستضافة العام <span class="hint">(مفعّل تلقائياً — يعمل من أي هاتف)</span></label>
              <input class="input" type="url" id="hubHostedUrlInput" value="${escapeHtml(state.hub.hostedUrl)}" placeholder="https://bbenkarem.github.io/qr-hawiyati/card.html" dir="ltr" />
            </div>
            <div class="field-group" style="margin-top:12px;">
              <label class="field-label">لون صفحة الروابط</label>
              <div class="hub-theme-row" id="hubThemeRow">
                ${HUB_THEMES.map(t => `
                  <button type="button" class="hub-theme-chip ${state.hub.accent === t.color ? 'active' : ''}"
                    data-hub-color="${t.color}" title="${t.name}" style="background:${t.color}" aria-label="${t.name}"></button>
                `).join('')}
              </div>
            </div>
          </div>
          ${buildProfileFormSections(d)}
        `;
        break;

      case 'vcard':
        html = `
          ${buildProfileFormSections(d)}
          <div class="form-section">
            <label class="checkbox-row">
              <input type="checkbox" data-field="includeSocialInNote" ${d.includeSocialInNote ? 'checked' : ''} />
              <span>تضمين روابط حسابات التواصل داخل ملاحظات البطاقة لتظهر بوضوح على جميع الهواتف</span>
            </label>
          </div>
        `;
        break;

      case 'email':
        html = `
          ${fieldHtml({ id: 'address', label: 'عنوان البريد الإلكتروني', value: d.address, placeholder: 'name@example.com', type: 'email', dir: 'ltr' })}
          ${fieldHtml({ id: 'subject', label: 'موضوع الرسالة', hint: '(اختياري)', value: d.subject, placeholder: 'مثال: استفسار' })}
          ${fieldHtml({ id: 'body', label: 'نص الرسالة الافتراضي', hint: '(اختياري)', value: d.body, placeholder: 'مرحباً، أود التواصل معك بخصوص...', type: 'textarea' })}
        `;
        break;

      case 'phone':
        html = `
          ${fieldHtml({ id: 'number', label: 'رقم الهاتف (مع رمز الدولة يُفضّل)', value: d.number, placeholder: '+966500000000', type: 'tel', dir: 'ltr' })}
        `;
        break;

      case 'whatsapp':
        html = `
          ${fieldHtml({ id: 'number', label: 'رقم واتساب مع رمز الدولة', value: d.number, placeholder: '+966500000000', type: 'tel', dir: 'ltr' })}
          ${fieldHtml({ id: 'message', label: 'رسالة ترحيبية جاهزة', hint: '(اختياري)', value: d.message, placeholder: 'السلام عليكم، تواصلت معك عبر رمز QR', type: 'textarea' })}
        `;
        break;

      case 'facebook':
        html = `
          ${fieldHtml({ id: 'input', label: 'رابط صفحة فيسبوك أو اسم المستخدم', value: d.input, placeholder: 'https://facebook.com/yourpage', dir: 'ltr' })}
        `;
        break;

      case 'twitter':
        html = `
          ${fieldHtml({ id: 'input', label: 'رابط حساب X / Twitter أو اسم المستخدم', value: d.input, placeholder: '@username', dir: 'ltr' })}
        `;
        break;

      case 'social': {
        const curPlat = SOCIAL_PLATFORMS.find(p => p.id === d.platform) || SOCIAL_PLATFORMS[0];
        html = `
          <div class="field-group">
            <label class="field-label">اختر المنصة</label>
            <div class="platform-pills" id="platformPills">
              ${SOCIAL_PLATFORMS.map(p => `
                <button type="button" class="platform-pill ${p.id === curPlat.id ? 'active' : ''}" data-platform="${p.id}">${p.name}</button>
              `).join('')}
            </div>
          </div>
          ${fieldHtml({ id: 'input', label: `رابط أو اسم مستخدم ${curPlat.name}`, value: d.input, placeholder: curPlat.placeholder, dir: 'ltr' })}
        `;
        break;
      }

      case 'website':
        html = `
          ${fieldHtml({ id: 'url', label: 'رابط الموقع الإلكتروني', value: d.url, placeholder: 'https://example.com', type: 'url', dir: 'ltr' })}
        `;
        break;

      case 'sms':
        html = `
          ${fieldHtml({ id: 'number', label: 'رقم الهاتف', value: d.number, placeholder: '+966500000000', type: 'tel', dir: 'ltr' })}
          ${fieldHtml({ id: 'message', label: 'نص الرسالة', hint: '(اختياري)', value: d.message, placeholder: 'اكتب الرسالة هنا...', type: 'textarea' })}
        `;
        break;

      case 'wifi':
        html = `
          <div class="form-grid-2">
            ${fieldHtml({ id: 'ssid', label: 'اسم الشبكة (SSID)', value: d.ssid, placeholder: 'MyHomeWiFi', dir: 'ltr' })}
            <div class="field-group">
              <label class="field-label">نوع الحماية</label>
              <select class="input" data-field="encryption">
                <option value="WPA" ${d.encryption === 'WPA' ? 'selected' : ''}>WPA / WPA2 / WPA3</option>
                <option value="WEP" ${d.encryption === 'WEP' ? 'selected' : ''}>WEP</option>
                <option value="nopass" ${d.encryption === 'nopass' ? 'selected' : ''}>بدون كلمة مرور</option>
              </select>
            </div>
          </div>
          ${d.encryption !== 'nopass' ? fieldHtml({ id: 'password', label: 'كلمة مرور الشبكة', value: d.password, placeholder: '••••••••', dir: 'ltr' }) : ''}
          <label class="checkbox-row">
            <input type="checkbox" data-field="hidden" ${d.hidden ? 'checked' : ''} />
            <span>شبكة مخفية (Hidden Network)</span>
          </label>
        `;
        break;

      case 'location':
        html = `
          ${fieldHtml({ id: 'mapsUrl', label: 'رابط خرائط جوجل (الأسهل)', value: d.mapsUrl, placeholder: 'https://maps.google.com/?q=...', type: 'url', dir: 'ltr' })}
          <div class="form-grid-2">
            ${fieldHtml({ id: 'lat', label: 'خط العرض (Latitude)', hint: '(بديل)', value: d.lat, placeholder: '24.7136', dir: 'ltr' })}
            ${fieldHtml({ id: 'lng', label: 'خط الطول (Longitude)', hint: '(بديل)', value: d.lng, placeholder: '46.6753', dir: 'ltr' })}
          </div>
        `;
        break;

      case 'text':
        html = `
          ${fieldHtml({ id: 'content', label: 'النص المراد تحويله', value: d.content, placeholder: 'اكتب أي نص عربي أو إنجليزي هنا...', type: 'textarea' })}
        `;
        break;
    }

    els.qrForm.innerHTML = html;

    // Bind form inputs
    els.qrForm.querySelectorAll('[data-field]').forEach(input => {
      const field = input.dataset.field;
      const targetKey = state.activeType === 'hub' ? 'vcard' : state.activeType;
      const handler = () => {
        if (input.type === 'checkbox') {
          state.data[targetKey][field] = input.checked;
        } else {
          state.data[targetKey][field] = input.value;
        }
        if (state.activeType === 'wifi' && field === 'encryption') {
          renderActiveForm();
        }
        saveDraft();
        updatePreview();
      };
      input.addEventListener('input', handler);
      input.addEventListener('change', handler);
    });

    // Bind Hub hosted URL & accent theme chips
    const hubUrlInput = els.qrForm.querySelector('#hubHostedUrlInput');
    if (hubUrlInput) {
      hubUrlInput.addEventListener('input', () => {
        state.hub.hostedUrl = hubUrlInput.value;
        saveDraft();
        updatePreview();
      });
    }
    const hubThemeRow = els.qrForm.querySelector('#hubThemeRow');
    if (hubThemeRow) {
      hubThemeRow.querySelectorAll('.hub-theme-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          state.hub.accent = chip.dataset.hubColor;
          hubThemeRow.querySelectorAll('.hub-theme-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          saveDraft();
          updatePreview();
        });
      });
    }

    // Platform pills handler for "social" tab
    const pillsWrap = els.qrForm.querySelector('#platformPills');
    if (pillsWrap) {
      pillsWrap.querySelectorAll('.platform-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          state.data.social.platform = pill.dataset.platform;
          const plat = SOCIAL_PLATFORMS.find(p => p.id === pill.dataset.platform);
          if (!state.currentCaptionTouched && plat) {
            state.options.frameText = `تابعني على ${plat.name}`;
            els.frameText.value = state.options.frameText;
          }
          renderActiveForm();
          saveDraft();
          updatePreview();
        });
      });
    }
  }

  function switchType(typeId) {
    state.activeType = typeId;
    const typeInfo = QR_TYPES.find(t => t.id === typeId);
    if (!state.currentCaptionTouched && typeInfo) {
      if (typeId === 'social') {
        const plat = SOCIAL_PLATFORMS.find(p => p.id === state.data.social.platform) || SOCIAL_PLATFORMS[0];
        state.options.frameText = `تابعني على ${plat.name}`;
      } else {
        state.options.frameText = typeInfo.defaultCaption;
      }
      els.frameText.value = state.options.frameText;
    }
    renderTypeTabs();
    renderActiveForm();
    updatePreview();
  }

  /* =========================================================
     Live Preview Update
     ========================================================= */
  function updateContrastWarning() {
    const ratio = contrastRatio(state.options.fgColor, state.options.bgColor);
    els.contrastWarning.classList.toggle('hidden', ratio >= 3.0);
  }

  function renderVCardMiniPreview() {
    if (state.activeType !== 'vcard' && state.activeType !== 'hub') {
      els.vcardPreview.classList.add('hidden');
      return;
    }
    const d = state.data.vcard;
    const links = [];
    if (d.email?.trim()) links.push({ label: 'البريد الإلكتروني', color: '#dc2626', icon: ICONS.email, href: `mailto:${d.email.trim()}` });
    if (d.phone?.trim()) links.push({ label: 'رقم الهاتف', color: '#0284c7', icon: ICONS.phone, href: `tel:${normalizePhone(d.phone)}` });
    if (d.whatsapp?.trim()) links.push({ label: 'واتساب', color: '#16a34a', icon: ICONS.whatsapp, href: `https://wa.me/${normalizeWhatsAppDigits(d.whatsapp)}` });
    if (d.facebook?.trim()) links.push({ label: 'فيسبوك', color: '#1877f2', icon: ICONS.facebook, href: normalizeFacebook(d.facebook) });
    if (d.twitter?.trim()) links.push({ label: 'تويتر / X', color: '#0f172a', icon: ICONS.twitter, href: normalizeTwitter(d.twitter) });
    if (d.instagram?.trim()) links.push({ label: 'إنستغرام', color: '#e1306c', icon: ICONS.social, href: normalizeSocial('instagram', d.instagram) });
    if (d.linkedin?.trim()) links.push({ label: 'لينكدإن', color: '#0a66c2', icon: ICONS.social, href: normalizeSocial('linkedin', d.linkedin) });
    if (d.youtube?.trim()) links.push({ label: 'يوتيوب', color: '#ef4444', icon: ICONS.social, href: normalizeSocial('youtube', d.youtube) });
    if (d.tiktok?.trim()) links.push({ label: 'تيك توك', color: '#111827', icon: ICONS.social, href: normalizeSocial('tiktok', d.tiktok) });
    if (d.telegram?.trim()) links.push({ label: 'تيليجرام', color: '#0088cc', icon: ICONS.social, href: normalizeSocial('telegram', d.telegram) });
    if (d.snapchat?.trim()) links.push({ label: 'سناب شات', color: '#ca8a04', icon: ICONS.social, href: normalizeSocial('snapchat', d.snapchat) });
    if (d.website?.trim()) links.push({ label: 'الموقع الإلكتروني', color: '#0f766e', icon: ICONS.website, href: ensureUrl(d.website) });

    const name = (d.fullName || '').trim();
    if (!name && !links.length) {
      els.vcardPreview.classList.add('hidden');
      return;
    }
    const initial = (name || d.org || 'QR').trim().charAt(0).toUpperCase();
    const role = [d.jobTitle, d.org].filter(Boolean).join(' • ');

    if (state.activeType === 'hub') {
      const shown = links.slice(0, 6);
      const extra = links.length - shown.length;
      els.vcardPreview.className = 'hub-phone-preview';
      els.vcardPreview.style.setProperty('--hub-accent', state.hub.accent || '#0f766e');
      els.vcardPreview.innerHTML = `
        <div class="hub-phone-hero">
          <div class="hub-phone-avatar">${escapeHtml(initial)}</div>
          <div class="hub-phone-name">${escapeHtml(name || 'صفحة التواصل الموحدة')}</div>
          ${role ? `<div class="hub-phone-role">${escapeHtml(role)}</div>` : ''}
        </div>
        ${shown.length ? `
          <div class="hub-phone-links">
            ${shown.map(l => `
              <a class="hub-phone-link" href="${escapeHtml(l.href)}" target="${l.href.startsWith('http') ? '_blank' : '_self'}" rel="noopener noreferrer">
                <span class="hub-phone-dot" style="background:${l.color}">${l.icon}</span>
                <span>${escapeHtml(l.label)}</span>
              </a>
            `).join('')}
            ${extra > 0 ? `<div style="text-align:center;font-size:0.75rem;color:var(--text-muted);padding-top:2px;">+ ${extra} منصات أخرى</div>` : ''}
          </div>
        ` : ''}
      `;
      els.vcardPreview.classList.remove('hidden');
      return;
    }

    els.vcardPreview.className = 'vcard-preview';
    els.vcardPreview.innerHTML = `
      <div class="vcard-preview-head">
        <div class="vcard-avatar">${escapeHtml(initial)}</div>
        <div>
          <div class="vcard-name">${escapeHtml(name || 'بطاقتك الرقمية')}</div>
          ${role ? `<div class="vcard-role">${escapeHtml(role)}</div>` : ''}
        </div>
      </div>
      ${links.length ? `<div class="vcard-chips">${links.map(l => `<span class="vcard-chip">${escapeHtml(l.label)}</span>`).join('')}</div>` : ''}
    `;
    els.vcardPreview.classList.remove('hidden');
  }

  let renderSeq = 0;

  async function updatePreview() {
    const seq = ++renderSeq;
    const payload = buildPayload(state.activeType);
    state.currentPayload = payload;
    els.payloadText.textContent = payload || '— لا توجد بيانات بعد —';
    renderVCardMiniPreview();

    const hasPayload = Boolean(payload);
    els.downloadPngBtn.disabled = !hasPayload;
    els.downloadSvgBtn.disabled = !hasPayload;
    els.copyImageBtn.disabled = !hasPayload;
    els.saveToCollectionBtn.disabled = !hasPayload;
    els.printSingleBtn.disabled = !hasPayload;
    els.copyHubUrlBtn.disabled = !hasPayload || state.activeType !== 'hub';
    els.openHubPreviewBtn.disabled = state.activeType !== 'hub' || !hasProfileLinks(buildCompactProfile());
    els.exportHubHtmlBtn.disabled = state.activeType !== 'hub' || !hasProfileLinks(buildCompactProfile());
    els.downloadVcfBtn.disabled = !hasProfileLinks(buildCompactProfile()) || (state.activeType !== 'vcard' && state.activeType !== 'hub');
    els.hubLocalNotice.classList.toggle('hidden', !(state.activeType === 'hub' && hasPayload && isLocalOrFileUrl(payload)));

    if (!hasPayload) {
      state.currentQr = null;
      els.qrCanvas.classList.add('hidden');
      els.qrEmptyState.classList.remove('hidden');
      els.metaBytes.textContent = '0 بايت';
      els.metaVersion.textContent = 'إصدار -';
      els.metaEC.textContent = `تصحيح ${state.options.ecLevel}`;
      els.qualityIndicator.textContent = 'بانتظار البيانات';
      els.qualityIndicator.className = 'status-dot warn';
      return;
    }

    const byteLength = utf8Encoder.encode(payload).length;
    const effectiveEc = getEffectiveEcLevel();

    try {
      const qr = createQrMatrix(payload, effectiveEc);
      state.currentQr = qr;
      const moduleCount = qr.getModuleCount();
      const version = (moduleCount - 17) / 4;

      els.metaBytes.textContent = `${byteLength} بايت`;
      els.metaVersion.textContent = `إصدار ${version}`;
      els.metaEC.textContent = `تصحيح ${effectiveEc}`;

      if (version <= 14) {
        els.qualityIndicator.textContent = 'ممتاز للمسح';
        els.qualityIndicator.className = 'status-dot';
      } else if (version <= 22) {
        els.qualityIndicator.textContent = 'كثافة متوسطة — كبّر عند الطباعة';
        els.qualityIndicator.className = 'status-dot warn';
      } else {
        els.qualityIndicator.textContent = 'بيانات طويلة — قلّل التفاصيل إن أمكن';
        els.qualityIndicator.className = 'status-dot warn';
      }

      els.qrEmptyState.classList.add('hidden');
      els.qrCanvas.classList.remove('hidden');

      await renderQrToCanvas(
        els.qrCanvas,
        qr,
        { ...state.options, size: 640 },
        getActiveIconKey()
      );
      if (seq !== renderSeq) return;
    } catch (err) {
      state.currentQr = null;
      els.qrCanvas.classList.add('hidden');
      els.qrEmptyState.classList.remove('hidden');
      els.qualityIndicator.textContent = 'حجم البيانات تجاوز الحد الأقصى لرمز QR';
      els.qualityIndicator.className = 'status-dot error';
      console.error(err);
    }
  }

  /* =========================================================
     Exports: PNG, SVG, Copy Image, VCF, Print
     ========================================================= */
  function getExportFilename(ext) {
    const typeInfo = QR_TYPES.find(t => t.id === state.activeType);
    let hint = typeInfo ? typeInfo.id : 'qr';
    if (state.activeType === 'vcard' && state.data.vcard.fullName) {
      hint = `card-${state.data.vcard.fullName}`;
    } else if (state.activeType === 'social') {
      hint = state.data.social.platform;
    }
    return `${sanitizeFilename(hint)}-qr.${ext}`;
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function downloadCurrentPng() {
    if (!state.currentQr) return;
    const offscreen = document.createElement('canvas');
    await renderQrToCanvas(
      offscreen,
      state.currentQr,
      { ...state.options, size: Number(state.options.exportSize) || 1024 },
      getActiveIconKey()
    );
    offscreen.toBlob(blob => {
      if (!blob) return;
      triggerDownload(blob, getExportFilename('png'));
      showToast('تم تحميل صورة PNG بدقة عالية', 'success');
    }, 'image/png');
  }

  function downloadCurrentSvg() {
    if (!state.currentQr) return;
    const svgStr = buildQrSvg(
      state.currentQr,
      { ...state.options, size: Number(state.options.exportSize) || 1024 },
      getActiveIconKey()
    );
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    triggerDownload(blob, getExportFilename('svg'));
    showToast('تم تحميل ملف SVG', 'success');
  }

  async function copyCurrentImage() {
    if (!state.currentQr) return;
    if (!navigator.clipboard || typeof window.ClipboardItem === 'undefined') {
      showToast('متصفحك لا يدعم النسخ المباشر — استخدم تحميل PNG', 'error');
      return;
    }
    try {
      const offscreen = document.createElement('canvas');
      await renderQrToCanvas(
        offscreen,
        state.currentQr,
        { ...state.options, size: 800 },
        getActiveIconKey()
      );
      const blob = await new Promise(resolve => offscreen.toBlob(resolve, 'image/png'));
      await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
      showToast('تم نسخ صورة رمز QR إلى الحافظة', 'success');
    } catch {
      showToast('تعذّر النسخ المباشر — استخدم زر تحميل PNG', 'error');
    }
  }

  function downloadCurrentVcf() {
    const vcfPayload = buildPayload('vcard', state.data.vcard);
    if (!vcfPayload) return;
    const blob = new Blob([vcfPayload], { type: 'text/vcard;charset=utf-8' });
    triggerDownload(blob, `${sanitizeFilename(state.data.vcard.fullName || 'contact')}.vcf`);
    showToast('تم تحميل ملف جهة الاتصال VCF', 'success');
  }

  function safeJsonForScript(obj) {
    return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
  }

  function buildFallbackCardHtml(profile) {
    const name = escapeHtml(profile.n || 'صفحة التواصل');
    const accent = /^#[0-9a-fA-F]{6}$/.test(profile.c || '') ? profile.c : '#0f766e';
    const items = [];
    if (profile.e) items.push({ t: 'البريد الإلكتروني', s: profile.e, h: 'mailto:' + profile.e, c: '#dc2626' });
    if (profile.p) items.push({ t: 'رقم الهاتف', s: profile.p, h: 'tel:' + normalizePhone(profile.p), c: '#0284c7' });
    if (profile.w) items.push({ t: 'واتساب', s: profile.w, h: 'https://wa.me/' + normalizeWhatsAppDigits(profile.w), c: '#16a34a' });
    const map = [
      ['f', 'فيسبوك', '#1877f2'], ['x', 'تويتر / X', '#0f172a'], ['i', 'إنستغرام', '#e1306c'],
      ['l', 'لينكدإن', '#0a66c2'], ['y', 'يوتيوب', '#ef4444'], ['t', 'تيك توك', '#111827'],
      ['g', 'تيليجرام', '#0088cc'], ['s', 'سناب شات', '#ca8a04'], ['u', 'الموقع الإلكتروني', '#0f766e']
    ];
    for (const [k, label, col] of map) {
      if (profile[k]) items.push({ t: label, s: profile[k].replace(/^https?:\/\/(www\.)?/i, ''), h: profile[k], c: col });
    }
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${name}</title><style>body{margin:0;min-height:100vh;font-family:system-ui,Tahoma,sans-serif;background:#f1f5f9;display:flex;justify-content:center;padding:24px 16px}.card{width:100%;max-width:440px;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 18px 40px -18px rgba(0,0,0,.2)}.hero{background:${accent};color:#fff;padding:30px 22px;text-align:center}.hero h1{margin:0;font-size:1.5rem}.hero p{margin:6px 0 0;opacity:.92}.list{padding:18px;display:flex;flex-direction:column;gap:10px}a{display:flex;align-items:center;justify-content:space-between;padding:13px 15px;border-radius:14px;background:#f8fafc;border:1px solid #e2e8f0;color:#0f172a;text-decoration:none;font-weight:700}small{display:block;color:#64748b;font-weight:400;direction:ltr;text-align:right}.dot{width:12px;height:12px;border-radius:50%}</style></head><body><main class="card"><div class="hero"><h1>${name}</h1>${profile.j ? `<p>${escapeHtml(profile.j)}</p>` : ''}${profile.b ? `<p>${escapeHtml(profile.b)}</p>` : ''}</div><div class="list">${items.map(i => `<a href="${escapeHtml(i.h)}" target="${i.h.startsWith('http') ? '_blank' : '_self'}" rel="noopener"><span>${escapeHtml(i.t)}<small>${escapeHtml(i.s)}</small></span><span class="dot" style="background:${i.c}"></span></a>`).join('')}</div></main></body></html>`;
  }

  async function exportStandaloneHubHtml() {
    const profile = buildCompactProfile();
    if (!hasProfileLinks(profile)) {
      showToast('أدخل بياناتك أولاً قبل تحميل الصفحة', 'error');
      return;
    }
    let htmlOut = '';
    try {
      const res = await fetch('./card.html');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const template = await res.text();
      htmlOut = template.replace(
        '/*__EMBEDDED_PROFILE__*/',
        `window.__QR_PROFILE__ = ${safeJsonForScript(profile)};`
      );
    } catch {
      htmlOut = buildFallbackCardHtml(profile);
    }
    const blob = new Blob([htmlOut], { type: 'text/html;charset=utf-8' });
    triggerDownload(blob, 'my-card.html');
    showToast('تم تحميل my-card.html — ارفعها على استضافة مجانية والصق رابطها', 'success');
  }

  function openHubPreview() {
    const profile = buildCompactProfile();
    if (!hasProfileLinks(profile)) {
      showToast('أدخل بياناتك أولاً لمعاينة الصفحة', 'error');
      return;
    }
    const hash = encodeProfileHash(profile);
    let url = PUBLIC_DEFAULT_CARD_URL + '#d=' + hash;
    try {
      url = new URL('card.html#d=' + hash, window.location.href).href;
    } catch { /* fallback to public */ }
    window.open(url, '_blank', 'noopener');
  }

  async function printSingle() {
    if (!state.currentQr) return;
    const offscreen = document.createElement('canvas');
    await renderQrToCanvas(
      offscreen,
      state.currentQr,
      { ...state.options, size: 900 },
      getActiveIconKey()
    );
    const dataUrl = offscreen.toDataURL('image/png');
    const title = state.activeType === 'vcard'
      ? (state.data.vcard.fullName || 'البطاقة الرقمية')
      : (QR_TYPES.find(t => t.id === state.activeType)?.label || 'رمز QR');
    const subtitle = state.activeType === 'vcard'
      ? [state.data.vcard.jobTitle, state.data.vcard.org].filter(Boolean).join(' — ')
      : state.currentPayload;

    els.printArea.innerHTML = `
      <div class="print-single">
        <div class="print-header">
          <h1>${escapeHtml(title)}</h1>
          ${subtitle ? `<p dir="auto">${escapeHtml(subtitle)}</p>` : ''}
        </div>
        <img src="${dataUrl}" alt="${escapeHtml(title)}" />
      </div>
    `;
    window.print();
  }

  /* =========================================================
     Saved Collection & Batch Generator
     ========================================================= */
  function loadCollection() {
    try {
      const raw = localStorage.getItem(STORAGE_COLLECTION_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      state.collection = Array.isArray(parsed) ? parsed : [];
    } catch {
      state.collection = [];
    }
  }

  function saveCollection() {
    try {
      localStorage.setItem(STORAGE_COLLECTION_KEY, JSON.stringify(state.collection));
    } catch {
      showToast('ذاكرة المتصفح ممتلئة — احذف بعض الرموز القديمة', 'error');
    }
  }

  function makeItemSummary(type, payload) {
    if (type === 'vcard') {
      return state.data.vcard.fullName || state.data.vcard.org || 'بطاقة شاملة';
    }
    if (type === 'wifi') return state.data.wifi.ssid || 'شبكة Wi-Fi';
    return payload.length > 52 ? payload.slice(0, 52) + '…' : payload;
  }

  async function buildSavedThumb(payload, opts, iconKey) {
    const qr = createQrMatrix(payload, getEffectiveEcLevel(opts));
    const c = document.createElement('canvas');
    await renderQrToCanvas(c, qr, { ...opts, size: 360 }, iconKey);
    return c.toDataURL('image/png');
  }

  async function saveCurrentToCollection() {
    if (!state.currentPayload || !state.currentQr) return;
    const typeInfo = QR_TYPES.find(t => t.id === state.activeType);
    const title = state.activeType === 'vcard'
      ? (state.data.vcard.fullName?.trim() || 'بطاقتي الرقمية')
      : state.activeType === 'social'
        ? (SOCIAL_PLATFORMS.find(p => p.id === state.data.social.platform)?.name || 'تواصل')
        : (typeInfo?.label || 'رمز QR');

    const snapshotOpts = {
      fgColor: state.options.fgColor,
      bgColor: state.options.bgColor,
      dotStyle: state.options.dotStyle,
      frameStyle: state.options.frameStyle,
      frameText: state.options.frameText,
      logoMode: state.options.logoMode === 'custom' ? 'none' : state.options.logoMode,
      ecLevel: state.options.ecLevel,
      margin: state.options.margin
    };
    const iconKey = getActiveIconKey();
    const thumb = await buildSavedThumb(state.currentPayload, snapshotOpts, iconKey);

    state.collection.unshift({
      id: 'qr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      type: state.activeType,
      iconKey,
      title,
      subtitle: makeItemSummary(state.activeType, state.currentPayload),
      payload: state.currentPayload,
      options: snapshotOpts,
      thumb,
      createdAt: new Date().toISOString()
    });

    saveCollection();
    renderCollection();
    showToast('تم حفظ الرمز في مجموعتك', 'success');
  }

  async function generateAllFromVCard() {
    const d = state.data.vcard;
    const tasks = [];
    const baseOpts = {
      fgColor: state.options.fgColor,
      bgColor: state.options.bgColor,
      dotStyle: state.options.dotStyle,
      frameStyle: 'bottom',
      logoMode: state.options.logoMode === 'custom' ? 'auto' : state.options.logoMode,
      ecLevel: 'Q',
      margin: 4
    };

    const cardPayload = buildPayload('vcard', d);
    if (cardPayload) {
      tasks.push({
        type: 'vcard',
        iconKey: 'vcard',
        title: d.fullName?.trim() || 'البطاقة الشاملة',
        subtitle: [d.phone, d.email].filter(Boolean).join(' • ') || 'بطاقة vCard',
        payload: cardPayload,
        caption: 'امسح لحفظ بياناتي'
      });
    }
    if (d.email?.trim()) {
      tasks.push({
        type: 'email',
        iconKey: 'email',
        title: 'البريد الإلكتروني',
        subtitle: d.email.trim(),
        payload: buildPayload('email', { address: d.email, subject: '', body: '' }),
        caption: 'امسح لمراسلتي'
      });
    }
    if (d.phone?.trim()) {
      const p = buildPayload('phone', { number: d.phone });
      if (p) tasks.push({ type: 'phone', iconKey: 'phone', title: 'رقم الهاتف', subtitle: d.phone.trim(), payload: p, caption: 'امسح للاتصال بي' });
    }
    if (d.whatsapp?.trim()) {
      const p = buildPayload('whatsapp', { number: d.whatsapp, message: '' });
      if (p) tasks.push({ type: 'whatsapp', iconKey: 'whatsapp', title: 'واتساب', subtitle: d.whatsapp.trim(), payload: p, caption: 'تواصل عبر واتساب' });
    }
    if (d.facebook?.trim()) {
      const p = normalizeFacebook(d.facebook);
      tasks.push({ type: 'facebook', iconKey: 'facebook', title: 'فيسبوك', subtitle: p, payload: p, caption: 'تابعني على فيسبوك' });
    }
    if (d.twitter?.trim()) {
      const p = normalizeTwitter(d.twitter);
      tasks.push({ type: 'twitter', iconKey: 'twitter', title: 'تويتر / X', subtitle: p, payload: p, caption: 'تابعني على X' });
    }
    for (const plat of SOCIAL_PLATFORMS) {
      const val = d[plat.id];
      if (val && val.trim()) {
        const p = normalizeSocial(plat.id, val);
        tasks.push({
          type: 'social',
          iconKey: plat.id,
          title: plat.name,
          subtitle: p,
          payload: p,
          caption: `تابعني على ${plat.name}`
        });
      }
    }
    if (d.website?.trim()) {
      const p = ensureUrl(d.website);
      tasks.push({ type: 'website', iconKey: 'website', title: 'الموقع الإلكتروني', subtitle: p, payload: p, caption: 'امسح لزيارة الموقع' });
    }

    if (!tasks.length) {
      showToast('أدخل بياناتك أولاً (بريد، هاتف، فيسبوك، تويتر...)', 'error');
      return;
    }

    els.generateAllBtn.disabled = true;
    try {
      for (const task of tasks) {
        const opts = { ...baseOpts, frameText: task.caption };
        const thumb = await buildSavedThumb(task.payload, opts, task.iconKey);
        state.collection.unshift({
          id: 'qr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          type: task.type,
          iconKey: task.iconKey,
          title: task.title,
          subtitle: task.subtitle,
          payload: task.payload,
          options: opts,
          thumb,
          createdAt: new Date().toISOString()
        });
      }
      saveCollection();
      renderCollection();
      showToast(`تم توليد وحفظ ${tasks.length} رموز QR بنجاح!`, 'success');
      els.collectionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      console.error(err);
      showToast('حدث خطأ أثناء توليد بعض الرموز', 'error');
    } finally {
      els.generateAllBtn.disabled = false;
    }
  }

  function renderCollection() {
    els.collectionCount.textContent = String(state.collection.length);
    const hasItems = state.collection.length > 0;
    els.collectionEmpty.classList.toggle('hidden', hasItems);
    els.collectionGrid.classList.toggle('hidden', !hasItems);
    els.printCollectionBtn.disabled = !hasItems;
    els.clearCollectionBtn.disabled = !hasItems;

    els.collectionGrid.innerHTML = state.collection.map(item => `
      <article class="saved-card" data-id="${escapeHtml(item.id)}">
        <div class="saved-thumb">
          <img src="${item.thumb}" alt="${escapeHtml(item.title)}" loading="lazy" />
        </div>
        <div class="saved-info">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.subtitle)}</p>
        </div>
        <div class="saved-card-actions">
          <button type="button" class="btn btn-primary btn-sm" data-action="dl-png">PNG</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="dl-svg">SVG</button>
          <button type="button" class="btn btn-ghost btn-sm danger-text" data-action="delete" title="حذف">✕</button>
        </div>
      </article>
    `).join('');

    els.collectionGrid.querySelectorAll('.saved-card').forEach(card => {
      const id = card.dataset.id;
      card.querySelector('[data-action="dl-png"]').addEventListener('click', async () => {
        const item = state.collection.find(i => i.id === id);
        if (!item) return;
        const qr = createQrMatrix(item.payload, getEffectiveEcLevel(item.options));
        const off = document.createElement('canvas');
        await renderQrToCanvas(off, qr, { ...item.options, size: 1024 }, item.iconKey);
        off.toBlob(blob => {
          if (blob) triggerDownload(blob, `${sanitizeFilename(item.title)}-qr.png`);
        }, 'image/png');
      });
      card.querySelector('[data-action="dl-svg"]').addEventListener('click', () => {
        const item = state.collection.find(i => i.id === id);
        if (!item) return;
        const qr = createQrMatrix(item.payload, getEffectiveEcLevel(item.options));
        const svgStr = buildQrSvg(qr, { ...item.options, size: 1024 }, item.iconKey);
        triggerDownload(new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' }), `${sanitizeFilename(item.title)}-qr.svg`);
      });
      card.querySelector('[data-action="delete"]').addEventListener('click', () => {
        state.collection = state.collection.filter(i => i.id !== id);
        saveCollection();
        renderCollection();
      });
    });
  }

  async function printCollection() {
    if (!state.collection.length) return;
    const cardsHtml = [];
    for (const item of state.collection) {
      const qr = createQrMatrix(item.payload, getEffectiveEcLevel(item.options));
      const off = document.createElement('canvas');
      await renderQrToCanvas(off, qr, { ...item.options, size: 520 }, item.iconKey);
      cardsHtml.push(`
        <div class="print-card">
          <img src="${off.toDataURL('image/png')}" alt="${escapeHtml(item.title)}" />
          <h3>${escapeHtml(item.title)}</h3>
          <p dir="auto">${escapeHtml(item.subtitle)}</p>
        </div>
      `);
    }
    const owner = state.data.vcard.fullName?.trim();
    els.printArea.innerHTML = `
      <div class="print-header">
        <h1>${owner ? escapeHtml(owner) : 'مجموعة رموز QR'}</h1>
        <p>امسح أي رمز بالكاميرا للتواصل أو الحفظ المباشر</p>
      </div>
      <div class="print-grid">${cardsHtml.join('')}</div>
    `;
    window.print();
  }

  /* =========================================================
     Draft Persistence & Theme
     ========================================================= */
  function saveDraft() {
    try {
      localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify({ ...state.data, __hub: state.hub }));
    } catch { /* ignore */ }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_DRAFT_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.__hub && typeof parsed.__hub === 'object') {
        Object.assign(state.hub, parsed.__hub);
      }
      for (const key of Object.keys(state.data)) {
        if (parsed[key] && typeof parsed[key] === 'object') {
          Object.assign(state.data[key], parsed[key]);
        }
      }
    } catch { /* ignore */ }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch { /* ignore */ }
  }

  function initTheme() {
    let saved = 'light';
    try {
      saved = localStorage.getItem(STORAGE_THEME_KEY) ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    } catch { /* ignore */ }
    applyTheme(saved);
  }

  /* =========================================================
     Bind Controls & Boot
     ========================================================= */
  function bindEvents() {
    els.themeToggle.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });

    els.openCollectionBtn.addEventListener('click', () => {
      els.collectionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    els.resetFormBtn.addEventListener('click', () => {
      const targetKey = state.activeType === 'hub' ? 'vcard' : state.activeType;
      const cur = state.data[targetKey];
      for (const k of Object.keys(cur)) {
        if (k === 'includeSocialInNote') cur[k] = true;
        else if (k === 'encryption') cur[k] = 'WPA';
        else if (k === 'platform') cur[k] = 'instagram';
        else if (k === 'hidden') cur[k] = false;
        else cur[k] = '';
      }
      if (state.activeType === 'hub') {
        state.hub.hostedUrl = '';
      }
      saveDraft();
      renderActiveForm();
      updatePreview();
      showToast('تم مسح الحقول');
    });

    // Color pickers & hex inputs
    const onHexInput = (key, colorEl, hexEl) => {
      colorEl.addEventListener('input', () => {
        state.options[key] = colorEl.value;
        hexEl.value = colorEl.value;
        updateContrastWarning();
        updatePreview();
      });
      hexEl.addEventListener('input', () => {
        const v = hexEl.value.trim();
        if (/^#[0-9a-fA-F]{6}$/.test(v)) {
          state.options[key] = v;
          colorEl.value = v;
          updateContrastWarning();
          updatePreview();
        }
      });
    };
    onHexInput('fgColor', els.fgColor, els.fgColorHex);
    onHexInput('bgColor', els.bgColor, els.bgColorHex);

    els.dotStyle.addEventListener('change', () => {
      state.options.dotStyle = els.dotStyle.value;
      updatePreview();
    });
    els.frameStyle.addEventListener('change', () => {
      state.options.frameStyle = els.frameStyle.value;
      updatePreview();
    });
    els.frameText.addEventListener('input', () => {
      state.options.frameText = els.frameText.value;
      state.currentCaptionTouched = true;
      updatePreview();
    });
    els.ecLevel.addEventListener('change', () => {
      state.options.ecLevel = els.ecLevel.value;
      updatePreview();
    });
    els.qrMargin.addEventListener('change', () => {
      state.options.margin = Number(els.qrMargin.value);
      updatePreview();
    });
    els.exportSize.addEventListener('change', () => {
      state.options.exportSize = Number(els.exportSize.value);
    });

    // Logo mode buttons
    document.querySelectorAll('.seg-btn[data-logo-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.seg-btn[data-logo-mode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.options.logoMode = btn.dataset.logoMode;
        els.logoUploadRow.classList.toggle('hidden', state.options.logoMode !== 'custom');
        updatePreview();
      });
    });

    els.logoFileInput.addEventListener('change', () => {
      const file = els.logoFileInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        state.options.customLogoDataUrl = reader.result;
        try {
          state.options.customLogoImg = await loadImage(reader.result);
          updatePreview();
          showToast('تم إضافة الشعار بنجاح', 'success');
        } catch {
          showToast('تعذّر قراءة الصورة', 'error');
        }
      };
      reader.readAsDataURL(file);
    });

    els.clearLogoBtn.addEventListener('click', () => {
      els.logoFileInput.value = '';
      state.options.customLogoDataUrl = null;
      state.options.customLogoImg = null;
      updatePreview();
    });

    // Actions
    els.downloadPngBtn.addEventListener('click', downloadCurrentPng);
    els.downloadSvgBtn.addEventListener('click', downloadCurrentSvg);
    els.copyImageBtn.addEventListener('click', copyCurrentImage);
    els.saveToCollectionBtn.addEventListener('click', saveCurrentToCollection);
    els.printSingleBtn.addEventListener('click', printSingle);
    els.downloadVcfBtn.addEventListener('click', downloadCurrentVcf);
    els.generateAllBtn.addEventListener('click', generateAllFromVCard);
    els.exportHubHtmlBtn.addEventListener('click', exportStandaloneHubHtml);
    els.openHubPreviewBtn.addEventListener('click', openHubPreview);
    els.copyHubUrlBtn.addEventListener('click', async () => {
      if (state.activeType !== 'hub' || !state.currentPayload) return;
      try {
        await navigator.clipboard.writeText(state.currentPayload);
        showToast('تم نسخ رابط صفحتك الموحدة', 'success');
      } catch {
        showToast('تعذّر النسخ', 'error');
      }
    });

    els.copyPayloadBtn.addEventListener('click', async () => {
      if (!state.currentPayload) return;
      try {
        await navigator.clipboard.writeText(state.currentPayload);
        showToast('تم نسخ البيانات المشفّرة', 'success');
      } catch {
        showToast('تعذّر النسخ', 'error');
      }
    });

    els.printCollectionBtn.addEventListener('click', printCollection);
    els.clearCollectionBtn.addEventListener('click', () => {
      if (!state.collection.length) return;
      if (!window.confirm('هل أنت متأكد من حذف جميع الرموز المحفوظة؟')) return;
      state.collection = [];
      saveCollection();
      renderCollection();
      showToast('تم حذف المجموعة');
    });
  }

  function init() {
    initTheme();
    if (!setupQrUtf8()) {
      showToast('تعذّر تحميل محرك QR (vendor/qrcode.js)', 'error');
      return;
    }
    loadDraft();
    loadCollection();
    els.frameText.value = state.options.frameText;
    renderTypeTabs();
    renderPalettes();
    syncColorInputs();
    updateContrastWarning();
    renderActiveForm();
    renderCollection();
    bindEvents();
    updatePreview();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
