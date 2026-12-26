// ============================================
// KONFIGURASI: tukar GAS_URL jika deployment Apps Script berubah
// ============================================
const GAS_URL = 'https://script.google.com/macros/s/AKfycbyOWEL9lqHg3T76aSGAxmlPaLRVXl-ESEHWJrV04k6m4eSvMIdJ2DoTEjFCn9Aiedy4yw/exec';

// Alamat laman ini. Skrin projektor dibuka dengan ?view=screen
const PARAMS = new URLSearchParams(location.search);
const APP_URL = location.origin + location.pathname;
const VIEW = PARAMS.get('view') === 'screen' ? 'screen' : 'play';
const SCREEN_KEY = PARAMS.get('k') || '';

// Pautan dalam kod QR. Pautan lama (Apps Script / Google Sites) diabaikan
// supaya murid terus dibawa ke laman GitHub ini.
let JOIN_URL = APP_URL;
const isOldLink = u => /^https:\/\/(script\.google\.com\/|sites\.google\.com\/view\/bosstorm)/.test(u);
