/* ============================================================
   SETTINGS — the only part to edit when launching
   network: 'arbitrum' for the real sale, 'sepolia' for the testnet.
   token:   the EP contract address after you deploy it.
   deployBlock: the block of the deployment (makes the founders' wall load fast).
   (Shared by index.html in English and fa.html in Persian.)
   ============================================================ */
const CONFIG = {
  network: 'arbitrum',
  // Purchase transactions whose dedication must not appear on the memorial wall (for example offensive text).
  hiddenDedications: [],
  networks: {
    arbitrum: {
      chainId: 42161, name: 'Arbitrum One',
      rpc: 'https://arb1.arbitrum.io/rpc', scan: 'https://arbiscan.io',
      token: '0x2D881cf7f4c5583d676cF280E0C5f430C03691Ee',   // v7 contract on Arbitrum One
      usdt: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',   // USDT on Arbitrum One (USDT0, 6 decimals)
      deployBlock: 524508670,
      testDollars: false
    },
    sepolia: {
      chainId: 421614, name: 'Arbitrum Sepolia',
      rpc: 'https://sepolia-rollup.arbitrum.io/rpc', scan: 'https://sepolia.arbiscan.io',
      token: '', usdt: '', deployBlock: 0,
      testDollars: true
    }
  }
};
// Only when the page is opened from this computer (localhost): ?net=sepolia&token=0x..&usd=0x.. tests a testnet deployment.
(function () {
  if (!['localhost', '127.0.0.1'].includes(location.hostname)) return;
  const q = new URLSearchParams(location.search);
  if (q.get('net') === 'sepolia') CONFIG.network = 'sepolia';
  const t = q.get('token'), u = q.get('usd');
  if (/^0x[0-9a-fA-F]{40}$/.test(t || '')) CONFIG.networks[CONFIG.network].token = t;
  if (/^0x[0-9a-fA-F]{40}$/.test(u || '')) CONFIG.networks[CONFIG.network].usdt = u;
})();
const NET = CONFIG.networks[CONFIG.network];

/* ---------- words (English and Persian) ---------- */
const LANG = document.documentElement.lang === 'fa' ? 'fa' : 'en';
const WORDS = {
  en: {
    usd: 'USDT',
    net: { arbitrum: 'Arbitrum One', sepolia: 'Arbitrum Sepolia testnet' },
    viewTx: 'View the transaction',
    wallEmpty: 'No founders yet. Be the first.',
    giftYes: (g) => 'You qualify for a free extra souvenir and a place on the Founders\' wall if you are among the first 25 buyers of 5 or more (' + g + ' gifts left).',
    giftMore: (g) => 'Buy 5 or more in one purchase for a free extra souvenir and a place on the Founders\' wall (' + g + ' gifts left).',
    giftNone: 'All 25 founder gifts have been given.',
    giftCreator: 'This is the creator\'s wallet. Purchases from it never receive gifts, so every gift stays for buyers.',
    goldenYes: 'Your purchase includes the golden number #2585! With 10 or more you get 3 extra souvenirs free.',
    soon: 'Sale opens soon',
    waitFoundation: 'The sale is not ready yet',
    connectToBuy: 'Connect your wallet to buy',
    buyFor: (q, a) => 'Buy ' + q + ' for ' + a,
    allowThenBuy: (a) => 'Allow ' + a + ', then buy',
    noWallet: 'No wallet found. Install the Trust Wallet extension for Chrome from the Chrome Web Store, or open this page inside the Trust Wallet app\'s browser, then reload this page.',
    declined: 'You declined the connection in your wallet.',
    notConnected: 'Your wallet did not connect. Unlock it and try again.',
    notConnectedMsg: (m) => 'Your wallet did not connect: ' + m,
    unlock: 'Unlock your wallet, then press Connect again.',
    wrongNet: (n) => 'Your wallet is on a different network. Switch it to ' + n + ' and press Connect again.',
    connected: (a) => 'Connected: ' + a,
    rPrice: 'The price changed before your purchase went through. Nothing was charged. Check the new price and try again.',
    rSoldOut: 'This batch does not have that many souvenirs left. Choose a smaller number.',
    rNotOpen: 'The sale has not opened yet. Nothing was charged.',
    rNoUsd: 'Your wallet does not have enough USDT for this purchase.',
    rNoEth: 'Your wallet does not have enough ETH for the network fee. Add a little ETH on Arbitrum and try again.',
    rOther: (r) => 'The network did not accept the transaction (' + r + ').',
    notConfirmed: 'The network has not confirmed yet. Check the transaction before trying again.',
    cantPrepare: 'Could not prepare the transaction. Nothing was charged. Please try again.',
    rejected: (r) => 'The network did not accept the transaction (' + r + '). Nothing was charged.',
    cancelled: 'You cancelled in your wallet. Nothing was charged.',
    priceJust: (p) => 'The price just changed to ' + p + '. Check the total and press the button again.',
    onlyLeft: (n) => 'Only ' + n + ' souvenirs are left in this batch.',
    needs: (a, b) => 'This purchase needs ' + a + '. Your wallet has ' + b + '.',
    lowEth: 'Your wallet has very little ETH. The network fee is only a few cents, but you need a little ETH on Arbitrum to pay it.',
    resetting: 'Resetting the old allowance…',
    confirmReset: 'Confirm in your wallet: reset the previous allowance first.',
    waiting: 'Waiting for your wallet…',
    confirmAllow: (a) => 'Confirm in your wallet: allow the souvenir contract to take ' + a + '.',
    confirmSign: (a) => 'Sign in your wallet: permission to spend ' + a + '. Signing costs no fee.',
    allowing: 'Allowing…',
    confirmBuy: (q, a) => 'Confirm in your wallet: buy ' + q + ' for ' + a + '.',
    buying: 'Buying…',
    done: 'Done. ',
    nSouvenirs: (q) => q + ' souvenir' + (q > 1 ? 's' : ''),
    giftN: (n) => 'Plus ' + n + ' free gift souvenir' + (n === '1' ? '' : 's') + ' in your wallet.',
    confirmFaucet: 'Confirm in your wallet to receive 100 test dollars.',
    faucetDone: '100 test dollars added. ',
    capBack: 'Back of the coin. Tap to turn it over',
    capFront: 'Front of the coin. Tap to turn it over',
    copied: 'Copied',
    selected: 'Selected, press Ctrl+C',
    copy: 'Copy address',
    walletChanged: 'Wallet changed. Connect again',
    netChanged: 'Network changed. Connect again',
    refBad: 'A referral code has exactly 6 English letters or digits. Correct it, or leave the box empty.',
    refSet: (c) => 'Code ' + c + ' will be recorded with your purchase.',
    dedLong: 'The dedication is too long. Please shorten it.',
    copyLink: 'Copy link',
    cardTitle: 'Iran Shahan',
    cardNum: (n) => 'Souvenir #' + n,
    cardRef: (c) => 'Referral code: ' + c,
    cardFail: 'The card could not be made in this browser. Please try another browser.'
  },
  fa: {
    usd: 'تتر',
    net: { arbitrum: 'شبکه‌ی Arbitrum One', sepolia: 'شبکه‌ی آزمایشی Arbitrum Sepolia' },
    viewTx: 'دیدن تراکنش',
    wallEmpty: 'هنوز بنیان‌گذاری نیست. اولین نفر باشید.',
    giftYes: (g) => 'اگر جزو ۲۵ نفر اولی باشید که ۵ یادبود یا بیشتر می‌خرند، یک یادبود اضافه هدیه و جایی روی دیوار بنیان‌گذاران می‌گیرید (' + g + ' هدیه مانده).',
    giftMore: (g) => 'با خرید ۵ یادبود یا بیشتر در یک خرید، یک یادبود اضافه هدیه و جایی روی دیوار بنیان‌گذاران بگیرید (' + g + ' هدیه مانده).',
    giftNone: 'هر ۲۵ هدیه‌ی بنیان‌گذاران داده شده است.',
    giftCreator: 'این کیف پول سازنده است. خرید از این کیف پول هدیه نمی‌گیرد تا همه‌ی هدیه‌ها برای خریداران بماند.',
    goldenYes: 'خرید شما شماره‌ی طلایی #۲۵۸۵ را دربرمی‌گیرد! با ۱۰ یادبود یا بیشتر، ۳ یادبود اضافه رایگان می‌گیرید.',
    soon: 'فروش به‌زودی آغاز می‌شود',
    waitFoundation: 'فروش هنوز آماده نیست',
    connectToBuy: 'برای خرید، کیف پولتان را وصل کنید',
    buyFor: (q, a) => 'خرید ' + q + ' یادبود به بهای ' + a,
    allowThenBuy: (a) => 'اجازه‌ی ' + a + '، سپس خرید',
    noWallet: 'کیف پول پیدا نشد. افزونه‌ی Trust Wallet را از فروشگاه کروم نصب کنید، یا این صفحه را در مرورگر داخل اپ Trust Wallet باز کنید و صفحه را دوباره بارگذاری کنید.',
    declined: 'اتصال را در کیف پول رد کردید.',
    notConnected: 'کیف پول وصل نشد. قفلش را باز کنید و دوباره امتحان کنید.',
    notConnectedMsg: (m) => 'کیف پول وصل نشد: ' + m,
    unlock: 'قفل کیف پول را باز کنید و دوباره دکمه‌ی اتصال را بزنید.',
    wrongNet: (n) => 'کیف پول روی شبکه‌ی دیگری است. آن را روی ' + n + ' بگذارید و دوباره دکمه‌ی اتصال را بزنید.',
    connected: (a) => 'وصل شد: ' + a,
    rPrice: 'قیمت پیش از انجام خرید تغییر کرد. هیچ پولی کم نشد. قیمت تازه را ببینید و دوباره امتحان کنید.',
    rSoldOut: 'در این دسته به این تعداد یادبود باقی نمانده است. تعداد کمتری انتخاب کنید.',
    rNotOpen: 'فروش هنوز آغاز نشده است. هیچ پولی کم نشد.',
    rNoUsd: 'کیف پولتان برای این خرید تتر کافی ندارد.',
    rNoEth: 'کیف پولتان برای کارمزد شبکه ETH کافی ندارد. کمی ETH روی شبکه‌ی Arbitrum اضافه کنید و دوباره امتحان کنید.',
    rOther: (r) => 'شبکه تراکنش را نپذیرفت (' + r + ').',
    notConfirmed: 'شبکه هنوز تأیید نکرده است. پیش از تلاش دوباره، تراکنش را بررسی کنید.',
    cantPrepare: 'آماده‌کردن تراکنش ممکن نشد. هیچ پولی کم نشد. دوباره امتحان کنید.',
    rejected: (r) => 'شبکه تراکنش را نپذیرفت (' + r + '). هیچ پولی کم نشد.',
    cancelled: 'در کیف پول لغو کردید. هیچ پولی کم نشد.',
    priceJust: (p) => 'قیمت همین حالا به ' + p + ' تغییر کرد. جمع را ببینید و دوباره دکمه را بزنید.',
    onlyLeft: (n) => 'در این دسته فقط ' + n + ' یادبود باقی مانده است.',
    needs: (a, b) => 'این خرید ' + a + ' لازم دارد. در کیف پول شما ' + b + ' هست.',
    lowEth: 'کیف پولتان ETH خیلی کمی دارد. کارمزد شبکه فقط چند سنت است، ولی برای پرداخت آن کمی ETH روی شبکه‌ی Arbitrum لازم است.',
    resetting: 'در حال صفر کردن اجازه‌ی قبلی…',
    confirmReset: 'در کیف پول تأیید کنید: اول اجازه‌ی قبلی صفر می‌شود.',
    waiting: 'منتظر تأیید در کیف پول…',
    confirmAllow: (a) => 'در کیف پول تأیید کنید: قرارداد یادبود اجازه می‌گیرد ' + a + ' بردارد.',
    confirmSign: (a) => 'در کیف پول امضا کنید: اجازه‌ی خرج کردن ' + a + '. امضا کارمزد ندارد.',
    allowing: 'در حال ثبت اجازه…',
    confirmBuy: (q, a) => 'در کیف پول تأیید کنید: خرید ' + q + ' یادبود به بهای ' + a + '.',
    buying: 'در حال خرید…',
    done: 'انجام شد. ',
    nSouvenirs: (q) => q + ' یادبود',
    giftN: (n) => n + ' یادبود هدیه‌ی رایگان هم در کیف پولتان است.',
    confirmFaucet: 'برای دریافت ۱۰۰ دلار آزمایشی، در کیف پول تأیید کنید.',
    faucetDone: '۱۰۰ دلار آزمایشی اضافه شد. ',
    capBack: 'پشت سکه. برای برگرداندن، روی آن بزنید',
    capFront: 'روی سکه. برای برگرداندن، روی آن بزنید',
    copied: 'کپی شد',
    selected: 'انتخاب شد؛ Ctrl+C را بزنید',
    copy: 'کپی آدرس',
    walletChanged: 'کیف پول عوض شد. دوباره وصل کنید',
    netChanged: 'شبکه عوض شد. دوباره وصل کنید',
    refBad: 'کد معرف دقیقاً ۶ حرف یا رقم انگلیسی است. آن را درست کنید یا خالی بگذارید.',
    refSet: (c) => 'کد ⁨' + c + '⁩ همراه خرید شما ثبت می‌شود.',
    dedLong: 'تقدیم‌نامه خیلی بلند است. لطفاً کوتاه‌ترش کنید.',
    copyLink: 'کپی لینک',
    cardTitle: 'ایران شاهان',
    cardNum: (n) => 'یادبود شماره‌ی #' + n,
    cardRef: (c) => 'کد معرف: ⁨' + c + '⁩',
    cardFail: 'ساخت کارت در این مرورگر ممکن نشد. لطفاً با مرورگر دیگری امتحان کنید.'
  }
};
const T = WORDS[LANG];

/* ---------- copy guard ----------
   The official site lives only at these addresses. On any other address (a copy or a mirror),
   a red warning is shown and buying is switched off. A copier can remove this, but it protects
   people who land on a naive copy. Add your own domain here if you ever get one. */
const OFFICIAL_HOSTS = ['iranshahan.github.io', 'localhost', '127.0.0.1'];
const OFFICIAL = OFFICIAL_HOSTS.includes(location.hostname);
if (!OFFICIAL) {
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div');
    b.setAttribute('role', 'alert');
    b.style.cssText = 'position:sticky;top:0;z-index:99999;background:#b00020;color:#fff;padding:12px 16px;text-align:center;font-weight:700';
    b.textContent = LANG === 'fa'
      ? 'هشدار: این سایت جعلی است و سایت رسمی ایران شاهان نیست. مسئولیت هر خریدی از این‌جا با خود شماست. تنها سایت رسمی: iranshahan.github.io'
      : 'Warning: this site is FAKE and is not the official Iran Shahan site. Buying here is at your own risk. The only official site is iranshahan.github.io';
    document.body.prepend(b);
  });
}
/* Always open at the very top of the page, unless a link points straight to the buy section. */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash && location.hash !== '#buy') history.replaceState(null, '', location.pathname + location.search);
let visitorMoved = false;
['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((ev) => window.addEventListener(ev, () => { visitorMoved = true; }, { once: true, passive: true }));
function openAtTop() { if (!location.hash && !visitorMoved) window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
openAtTop();
window.addEventListener('load', openAtTop);
window.addEventListener('pageshow', (e) => { if (e.persisted) { visitorMoved = false; openAtTop(); } });

/* Visit counter: one plain image request to GoatCounter. No outside code runs on this page,
   and wallet addresses and purchase amounts are never sent. Copies on other hosts send nothing. */
function track(name) {
  if (location.hostname !== 'iranshahan.github.io') return;
  try {
    const q = new URLSearchParams({ rnd: String(Math.random()).slice(2) });
    if (name) {
      q.set('p', name + '-' + LANG); q.set('t', name + ' (' + LANG + ')'); q.set('e', 'true');
    } else {
      q.set('p', location.pathname); q.set('t', document.title);
      q.set('s', [screen.width, screen.height, window.devicePixelRatio || 1].join(','));
      let from = '';
      try { from = document.referrer ? new URL(document.referrer).origin : ''; } catch (e) { from = ''; }
      if (from && from !== location.origin) q.set('r', from);
    }
    new Image().src = 'https://iranshahanep.goatcounter.com/count?' + q.toString();
  } catch (e) { /* counting must never affect the page */ }
}
track();

/* Referral links: iranshahan.github.io/?ref=abc123
   The code is remembered in this browser for 30 days and added to the end of the purchase
   transaction, where the contract ignores it. It does not change the price or what the buyer receives. */
const REF_OK = /^[a-z0-9]{6}$/;
let REF = (function () {
  const valid = REF_OK;
  const fromUrl = (new URLSearchParams(location.search).get('ref') || '').toLowerCase();
  try {
    if (valid.test(fromUrl)) { localStorage.setItem('ep-ref', JSON.stringify({ c: fromUrl, t: Date.now() })); return fromUrl; }
    const saved = JSON.parse(localStorage.getItem('ep-ref') || 'null');
    if (saved && valid.test(saved.c) && Date.now() - saved.t < 30 * 86400000) return saved.c;
  } catch (e) { /* the code is simply not remembered */ }
  return valid.test(fromUrl) ? fromUrl : '';
})();
// The buyer can also type a code in the buy box. A typed code replaces the one from the link.
function cleanRef(text) {
  return String(text).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6F0)).replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[\s‌‎‏]/g, '').toLowerCase();
}
function setRef(text) {
  const c = cleanRef(text);
  REF = REF_OK.test(c) ? c : '';
  try {
    if (REF) localStorage.setItem('ep-ref', JSON.stringify({ c: REF, t: Date.now() })); else localStorage.removeItem('ep-ref');
  } catch (e) { /* the code is simply not remembered */ }
  // Drop the link's own code from the address, so a reload or a language change keeps the typed one.
  const q = new URLSearchParams(location.search);
  if (q.has('ref')) {
    q.delete('ref');
    const s = q.toString() ? '?' + q.toString() : '';
    history.replaceState(null, '', location.pathname + s + location.hash);
    document.querySelectorAll('a.lang').forEach((a) => { a.href = a.getAttribute('href').split('?')[0] + s; });
  }
  return !c || !!REF;   // false: something was typed, but it is not a valid code
}
function refSuffix() { return REF ? '45505246' + Array.from(REF, (ch) => ch.charCodeAt(0).toString(16).padStart(2, '0')).join('') : ''; }

/* Dedication: an optional short text the buyer writes. Like the referral code, it travels at the end
   of the purchase transaction (the contract ignores it) and is shown on the memorial wall of this site.
   Layout after the normal call data: "EPD1" + 1 byte length + UTF-8 text, then "EPRF" + 6-character code. */
const DED_MAX = 140;   // bytes of UTF-8
function cleanDedication(t) {
  return String(t || '').replace(/[\u0000-\u001f\u007f-\u009f‪-‮⁦-⁩]/g, ' ').replace(/\s+/g, ' ').trim();
}
function utf8(t) { return new TextEncoder().encode(t); }
function toHex(bytes) { return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join(''); }
function fromHex(h) { const b = new Uint8Array(h.length / 2); for (let i = 0; i < b.length; i++) b[i] = parseInt(h.substr(i * 2, 2), 16); return b; }
function dedicationNow() { const box = document.getElementById('dedText'); return cleanDedication(box ? box.value : ''); }
function buySuffix() {
  let s = '';
  const d = dedicationNow();
  if (d) { const b = utf8(d); if (b.length <= DED_MAX) s += '45504431' + b.length.toString(16).padStart(2, '0') + toHex(b); }
  return s + refSuffix();
}
async function sendBuy(ep, method, args) {
  const extra = buySuffix();
  if (!extra) return ep[method](...args);
  const req = await ep[method].populateTransaction(...args);
  return state.signer.sendTransaction({ to: req.to, data: req.data + extra });
}
// Reads the dedication and referral code back from a purchase transaction's data.
function readSuffix(data) {
  const out = { ref: '', ded: '' };
  try {
    const h = String(data || '').toLowerCase().replace(/^0x/, '');
    const sel = h.slice(0, 8);
    const base = sel === 'd6febde8' ? 8 + 128 : sel === selPermit() ? 8 + 384 : -1;
    if (base < 0) return out;
    let i = base;
    while (i + 8 <= h.length) {
      const tag = h.slice(i, i + 8);
      if (tag === '45505246' && i + 20 <= h.length) { out.ref = new TextDecoder().decode(fromHex(h.slice(i + 8, i + 20))); i += 20; }
      else if (tag === '45504431' && i + 10 <= h.length) {
        const end = i + 10 + 2 * parseInt(h.slice(i + 8, i + 10), 16);
        if (end > h.length) break;
        out.ded = cleanDedication(new TextDecoder().decode(fromHex(h.slice(i + 10, end))));
        i = end;
      } else break;
    }
  } catch (e) { /* show nothing rather than something wrong */ }
  if (!REF_OK.test(out.ref)) out.ref = '';
  return out;
}
let _selPermit = '';
function selPermit() { if (!_selPermit) _selPermit = new ethers.Interface(EP_ABI).getFunction('buyWithPermit').selector.slice(2); return _selPermit; }

/* Every buyer gets a referral code, made from their wallet address (the same way in the weekly report).
   Anyone who buys through that code earns its owner 20% of the purchase, paid weekly to that wallet. */
const COMMISSION_PERCENT = 20;
async function codeFor(addr) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', utf8(String(addr).toLowerCase())));
  const a = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let c = '';
  for (let i = 0; i < 6; i++) c += a[d[i] % 36];
  return c;
}
const NET_LABEL = T.net[CONFIG.network];
const $ = (id) => document.getElementById(id);
const fmt = new Intl.NumberFormat(LANG === 'fa' ? 'fa-IR' : 'en-US');
const fmtUsd = new Intl.NumberFormat(LANG === 'fa' ? 'fa-IR' : 'en-US', { maximumFractionDigits: 2 });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const USD_DEC = 1000000n;
const GOLDEN = 2585n;
const state = { price: 5n * USD_DEC, next: 1n, gifts: 25n, given: 0n, golden: false, batchLeft: 100000n, foundAddr: '', ownerAddr: '', treasuryAddr: '', bp: null, signer: null, me: null, usd: 0n, eth: 0n, ep: 0n, allowance: 0n, permit: undefined, busy: false, sales: [], buyers: new Set(), myCode: '', lastSale: null };

/* ---------- small helpers ---------- */
function usdNum(units) { return fmtUsd.format(Number(units) / 1e6); }
function usdText(units) { return usdNum(units) + ' ' + T.usd; }
function shortAddr(a) { return a ? a.slice(0, 6) + '…' + a.slice(-5) : ''; }
function setStatus(text, kind, html) {
  const s = $('status');
  if (!text) { s.className = 'status'; s.textContent = ''; return; }
  s.className = 'status show ' + (kind || 'info');
  if (html) s.innerHTML = text; else s.textContent = text;
}
function txLink(hash) { return '<a href="' + NET.scan + '/tx/' + hash + '" target="_blank" rel="noopener">' + T.viewTx + '</a>'; }
function lib() { return typeof ethers !== 'undefined'; }

const EP_ABI = [
  'function pricePerToken() view returns (uint256)', 'function nextNumber() view returns (uint256)',
  'function giftsRemaining() view returns (uint256)', 'function saleRemainingInBatch() view returns (uint256)',
  'function giftsGiven() view returns (uint256)', 'function goldenClaimed() view returns (bool)',
  'function owner() view returns (address)', 'function treasury() view returns (address)',
  'function balanceOf(address) view returns (uint256)',
  'function buy(uint256 amount, uint256 maxPricePerToken)',
  'function buyWithPermit(uint256 amount, uint256 maxPricePerToken, uint256 deadline, uint8 v, bytes32 r, bytes32 s)',
  'event Purchased(address indexed buyer, uint256 amount, uint256 cost, uint256 firstNumber, uint256 lastNumber, uint256 foundersGift, uint256 goldenGift, uint256 firstGiftNumber)'
];
const USD_ABI = [
  'function balanceOf(address) view returns (uint256)', 'function allowance(address,address) view returns (uint256)',
  'function approve(address,uint256) returns (bool)', 'function nonces(address) view returns (uint256)',
  'function name() view returns (string)', 'function DOMAIN_SEPARATOR() view returns (bytes32)',
  'function faucet(uint256)'
];
let _rp = null;
function reader() { if (!_rp) _rp = new ethers.JsonRpcProvider(NET.rpc, NET.chainId, { staticNetwork: true }); return _rp; }

/* ---------- public figures (no wallet needed) ---------- */
async function loadFigures() {
  if (!NET.token || !lib()) return render();
  try {
    const c = new ethers.Contract(NET.token, EP_ABI, reader());
    const [price, next, gifts, left, given, golden, owner, treasury] = await Promise.all([
      c.pricePerToken(), c.nextNumber(), c.giftsRemaining(), c.saleRemainingInBatch(),
      c.giftsGiven(), c.goldenClaimed(), c.owner(), c.treasury()
    ]);
    Object.assign(state, { price, next, gifts, batchLeft: left, given, golden, ownerAddr: owner.toLowerCase(), treasuryAddr: treasury.toLowerCase(), foundAddr: treasury });
  } catch (e) { /* keep the published defaults if the network is slow */ }
  render();
  loadWall();
}
// Founders' wall: the buyers who received the founders' gift, from the public Purchased events.
// The same events give the list of buyers (for referral codes) and the purchases for the memorial wall.
async function loadWall() {
  const box = $('foundersWall');
  if (!box || !NET.token || !lib()) return;
  try {
    const iface = new ethers.Interface(EP_ABI);
    const logs = await reader().getLogs({ address: NET.token, topics: [iface.getEvent('Purchased').topicHash], fromBlock: NET.deployBlock || 0, toBlock: 'latest' });
    const rows = [];
    const sales = [];
    for (const lg of logs) {
      const p = iface.parseLog(lg);
      if (!p) continue;
      sales.push({ buyer: p.args.buyer.toLowerCase(), first: p.args.firstNumber, last: p.args.lastNumber, tx: lg.transactionHash });
      if (p.args.foundersGift === 1n) rows.push({ addr: p.args.buyer, top: p.args.firstGiftNumber });
    }
    state.sales = sales;
    sales.forEach((s) => state.buyers.add(s.buyer));
    showMyRef();
    loadDedications();
    if (!rows.length) return;
    box.textContent = '';
    rows.forEach((w, i) => {
      const line = document.createElement('div');
      line.style.cssText = 'display:flex;gap:10px;align-items:baseline;font-size:13px';
      const n = document.createElement('b'); n.className = 'num'; n.textContent = (i + 1) + '.';
      const a = document.createElement('code'); a.dir = 'ltr'; a.textContent = shortAddr(w.addr);
      const g = document.createElement('span'); g.style.color = 'var(--ink-3)'; g.textContent = '#' + fmt.format(Number(w.top));
      line.appendChild(n); line.appendChild(a); line.appendChild(g);
      box.appendChild(line);
    });
  } catch (e) { /* keep what is shown */ }
}

/* ---------- memorial wall: dedications written by buyers ---------- */
const dedCache = new Map();   // transaction hash -> { ref, ded }
async function suffixOf(tx) {
  if (!dedCache.has(tx)) {
    const t = await reader().getTransaction(tx);
    dedCache.set(tx, readSuffix(t && t.data));
  }
  return dedCache.get(tx);
}
async function loadDedications() {
  const box = $('dedWall');
  if (!box) return;
  try {
    const hidden = new Set((CONFIG.hiddenDedications || []).map((h) => h.toLowerCase()));
    const recent = state.sales.filter((s) => !hidden.has(s.tx.toLowerCase())).slice(-60).reverse();
    const shown = [];
    for (const s of recent) {
      const x = await suffixOf(s.tx);
      if (x.ded) shown.push({ s, ded: x.ded });
      if (shown.length >= 30) break;
    }
    if (!shown.length) return;
    box.textContent = '';
    shown.forEach(({ s, ded }) => {
      const card = document.createElement('div'); card.className = 'dwall-card';
      const n = document.createElement('span'); n.className = 'n num';
      n.textContent = s.first === s.last ? '#' + fmt.format(Number(s.first)) : '#' + fmt.format(Number(s.first)) + ' – #' + fmt.format(Number(s.last));
      const p = document.createElement('p'); p.textContent = ded; p.dir = 'auto';
      card.appendChild(n); card.appendChild(p); box.appendChild(card);
    });
  } catch (e) { /* keep what is shown */ }
}

/* ---------- the buyer's own referral link and souvenir card ---------- */
function myLinkFor(code) { return 'https://iranshahan.github.io/' + (LANG === 'fa' ? 'fa.html' : '') + '?ref=' + code; }
async function showMyRef() {
  const panel = $('myRef');
  if (!panel) return;
  const me = state.me ? state.me.toLowerCase() : '';
  if (!me || isCreator() || !state.buyers.has(me)) { panel.hidden = true; return; }
  try {
    const code = await codeFor(me);
    state.myCode = code;
    $('myCode').textContent = code;
    $('myLink').value = myLinkFor(code);
    panel.hidden = false;
  } catch (e) { panel.hidden = true; }
}
function loadImage(src) { return new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = src; }); }
function wrapLines(x, text, width, max) {
  const words = text.split(' '); const lines = []; let line = '';
  for (const w of words) {
    const t = line ? line + ' ' + w : w;
    if (x.measureText(t).width > width && line) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  if (lines.length > max) { lines.length = max; lines[max - 1] += '…'; }
  return lines;
}
async function makeCard(number, ded, code) {
  const W = 1080, H = 1350;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  try { await document.fonts.ready; } catch (e) { /* default font */ }
  const font = getComputedStyle(document.body).fontFamily;
  x.fillStyle = '#0A1329'; x.fillRect(0, 0, W, H);
  x.strokeStyle = '#E2AE3E'; x.lineWidth = 6; x.strokeRect(40, 40, W - 80, H - 80);
  try {
    const img = await loadImage('coin-front.webp?v=3');
    x.save(); x.beginPath(); x.arc(W / 2, 420, 290, 0, Math.PI * 2); x.clip();
    x.drawImage(img, W / 2 - 290, 130, 580, 580); x.restore();
  } catch (e) { /* card without the coin picture */ }
  x.textAlign = 'center'; x.direction = LANG === 'fa' ? 'rtl' : 'ltr';
  x.fillStyle = '#F5D68C'; x.font = '800 78px ' + font; x.fillText(T.cardTitle, W / 2, 820);
  x.fillStyle = '#FFFFFF'; x.font = '700 50px ' + font; x.fillText(T.cardNum(fmt.format(Number(number))), W / 2, 900);
  if (ded) {
    x.fillStyle = '#E8E2D0'; x.font = '500 40px ' + font;
    wrapLines(x, ded, 860, 4).forEach((l, i) => x.fillText(l, W / 2, 990 + i * 58));
  }
  x.fillStyle = '#F5D68C'; x.font = '700 36px ' + font; x.fillText('iranshahan.github.io', W / 2, H - 120);
  if (code) { x.fillStyle = '#C9BFA6'; x.font = '500 30px ' + font; x.fillText(T.cardRef(code), W / 2, H - 72); }
  return c;
}
async function shareCard() {
  const me = state.me ? state.me.toLowerCase() : '';
  const mine = (state.sales || []).filter((s) => s.buyer === me);
  const sale = state.lastSale || mine[mine.length - 1];
  if (!sale) return;
  const btn = $('cardBtn'); btn.disabled = true;
  try {
    const ded = sale.ded !== undefined ? sale.ded : (await suffixOf(sale.tx)).ded;
    const canvas = await makeCard(sale.first, ded, state.myCode || '');
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
    const name = 'iran-shahan-' + String(sale.first) + '.png';
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text: myLinkFor(state.myCode || '') }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  } catch (e) { setStatus(T.cardFail, 'err'); }
  finally { btn.disabled = false; }
}

/* ---------- rendering ---------- */
function qty() { const q = parseInt($('qty').value, 10); return Number.isFinite(q) && q > 0 ? q : 1; }
function isCreator() { const m = state.me ? state.me.toLowerCase() : ''; return !!m && (m === state.ownerAddr || m === state.treasuryAddr); }
function render() {
  const p = usdText(state.price);
  $('heroPrice').textContent = p; $('sPrice').textContent = p; $('dPrice').textContent = p;
  $('sNext').textContent = '#' + fmt.format(Number(state.next));
  $('sGifts').textContent = fmt.format(Number(state.gifts));
  $('sFound').textContent = fmt.format(Number(state.given)) + ' / ' + fmt.format(25);
  const q = qty();
  const tot = state.price * BigInt(q);
  $('dTotal').textContent = usdText(tot);
  if (state.foundAddr && $('foundAddr')) $('foundAddr').textContent = state.foundAddr;
  const hint = $('giftHint');
  const g = fmt.format(Number(state.gifts));
  if (isCreator()) { hint.className = 'gift-hint off'; hint.textContent = T.giftCreator; }
  else if (state.gifts > 0n && q >= 5) { hint.className = 'gift-hint'; hint.textContent = T.giftYes(g); }
  else if (state.gifts > 0n) { hint.className = 'gift-hint off'; hint.textContent = T.giftMore(g); }
  else { hint.className = 'gift-hint off'; hint.textContent = T.giftNone; }
  if (!state.golden && q >= 10 && state.next <= GOLDEN && GOLDEN < state.next + BigInt(q) && !isCreator()) {
    hint.className = 'gift-hint'; hint.textContent += ' ' + T.goldenYes;
  }

  $('netName').textContent = NET_LABEL;
  if (NET.token) { $('tokenAddr').textContent = NET.token; $('scanLink').hidden = false; $('scanLink').href = NET.scan + '/token/' + NET.token; }

  const btn = $('buyBtn');
  if (!OFFICIAL) { btn.disabled = true; btn.textContent = LANG === 'fa' ? 'این سایت رسمی نیست' : 'Not the official site'; }
  else if (!NET.token) { btn.disabled = true; btn.textContent = T.soon; }
  else if (!state.foundAddr) { btn.disabled = true; btn.textContent = T.waitFoundation; }
  else if (!state.me) { btn.disabled = state.busy; btn.textContent = T.connectToBuy; }
  else if (state.busy) { btn.disabled = true; }
  else {
    btn.disabled = false;
    const need = state.price * BigInt(q);
    btn.textContent = T.buyFor(fmt.format(q), usdText(need));
  }
  $('faucetBtn').hidden = !(NET.testDollars && state.me && NET.token);
}

/* ---------- wallet ---------- */
// Wallets announce themselves (EIP-6963). Trust Wallet is preferred; TronLink is never used here.
const announced = [];
window.addEventListener('eip6963:announceProvider', (e) => { if (e && e.detail) announced.push(e.detail); });
window.dispatchEvent(new Event('eip6963:requestProvider'));
function pickProvider() {
  const trust = announced.find((a) => a.info && a.info.rdns === 'com.trustwallet.app');
  if (trust) return trust.provider;
  const eth = window.ethereum;
  if (eth) {
    if (Array.isArray(eth.providers)) { const t = eth.providers.find((x) => x.isTrust || x.isTrustWallet); if (t) return t; }
    return eth;
  }
  const other = announced.find((a) => a.info && a.info.rdns !== 'org.tronlink.www');
  return other ? other.provider : null;
}
async function ensureChain(p) {
  const want = '0x' + NET.chainId.toString(16);
  const cur = String(await p.request({ method: 'eth_chainId' })).toLowerCase();
  if (cur === want) return true;
  try { await p.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: want }] }); return true; }
  catch (e) {
    if (e && e.code === 4902) {
      try {
        await p.request({ method: 'wallet_addEthereumChain', params: [{ chainId: want, chainName: NET.name, nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 }, rpcUrls: [NET.rpc], blockExplorerUrls: [NET.scan] }] });
        return true;
      } catch (e2) { /* fall through */ }
    }
    setStatus(T.wrongNet(NET_LABEL), 'err');
    return false;
  }
}
let _prov = null;
async function connect() {
  track('connect-click');
  setStatus('');
  if (!lib()) { setStatus(T.cantPrepare, 'err'); return; }
  const p = pickProvider();
  if (!p) { setStatus(T.noWallet, 'err', true); return; }
  try { await p.request({ method: 'eth_requestAccounts' }); }
  catch (e) { setStatus(e && e.code === 4001 ? T.declined : T.notConnectedMsg((e && e.message) || e), 'err'); return; }
  if (!(await ensureChain(p))) return;
  try {
    state.bp = new ethers.BrowserProvider(p);
    state.signer = await state.bp.getSigner();
    state.me = await state.signer.getAddress();
  } catch (e) { setStatus(T.notConnectedMsg((e && e.message) || e), 'err'); return; }
  if (_prov && _prov.removeListener) { try { _prov.removeListener('accountsChanged', onAcc); _prov.removeListener('chainChanged', onChain); } catch (e) { /* ignore */ } }
  _prov = p;
  track('wallet-connected');
  if (p.on) { p.on('accountsChanged', onAcc); p.on('chainChanged', onChain); }
  $('walletLine').classList.add('on');
  $('walletText').textContent = T.connected(shortAddr(state.me));
  $('connectBtn').hidden = true;
  $('balances').hidden = false;
  await refreshWallet();
}
function onAcc() { walletReset(T.walletChanged); }
function onChain() { walletReset(T.netChanged); }
function walletReset(msg) { state.me = null; state.signer = null; $('connectBtn').hidden = false; $('balances').hidden = true; $('walletLine').classList.remove('on'); $('walletText').textContent = msg; render(); }

async function refreshWallet() {
  if (!state.me) return render();
  try {
    const u = new ethers.Contract(NET.usdt, USD_ABI, reader());
    const e = NET.token ? new ethers.Contract(NET.token, EP_ABI, reader()) : null;
    const [usd, eth, ep, al] = await Promise.all([
      u.balanceOf(state.me), reader().getBalance(state.me),
      e ? e.balanceOf(state.me) : 0n, e ? u.allowance(state.me, NET.token) : 0n
    ]);
    state.usd = usd; state.eth = eth; state.ep = ep; state.allowance = al;
  } catch (e) { /* balances will refresh on the next action */ }
  $('bUsd').textContent = usdNum(state.usd);
  $('bEth').textContent = Number(ethers.formatEther(state.eth)).toFixed(5);
  $('bEp').textContent = fmt.format(Number(state.ep));
  render();
  showMyRef();
}

/* ---------- transactions ---------- */
function friendly(reason) {
  if (/price changed/i.test(reason)) return T.rPrice;
  if (/batch sold out/i.test(reason)) return T.rSoldOut;
  if (/insufficient funds|gas required exceeds|intrinsic gas/i.test(reason)) return T.rNoEth;
  if (/transfer amount exceeds balance|ERC20InsufficientBalance|insufficient balance/i.test(reason)) return T.rNoUsd;
  return T.rOther(reason);
}
function sendErr(e) {
  if (!e) return T.rOther('unknown');
  if (e.code === 'ACTION_REJECTED' || e.code === 4001 || /user (rejected|denied)|rejected the request/i.test(String(e.message || ''))) return T.cancelled;
  const m = e.reason || (e.info && e.info.error && e.info.error.message) || e.shortMessage || e.message || String(e);
  return friendly(String(m));
}
// Does this USDT contract support signed permits? We check that the signing domain we compute matches the contract's own.
async function permitDomain() {
  if (state.permit !== undefined) return state.permit;
  state.permit = null;
  try {
    const u = new ethers.Contract(NET.usdt, USD_ABI, reader());
    const [name, sep] = await Promise.all([u.name(), u.DOMAIN_SEPARATOR()]);
    for (const version of ['1', '2']) {
      const dom = { name, version, chainId: NET.chainId, verifyingContract: NET.usdt };
      if (ethers.TypedDataEncoder.hashDomain(dom).toLowerCase() === String(sep).toLowerCase()) { state.permit = dom; break; }
    }
  } catch (e) { state.permit = null; }
  return state.permit;
}
const PERMIT_TYPES = { Permit: [{ name: 'owner', type: 'address' }, { name: 'spender', type: 'address' }, { name: 'value', type: 'uint256' }, { name: 'nonce', type: 'uint256' }, { name: 'deadline', type: 'uint256' }] };

async function buyFlow() {
  if (!OFFICIAL) return;
  if (!state.me) return connect();
  if (state.busy) return;
  const refBox = $('refCode');
  if (refBox && cleanRef(refBox.value) !== REF) { setStatus(T.refBad, 'err'); refBox.focus(); return; }
  if (utf8(dedicationNow()).length > DED_MAX) { setStatus(T.dedLong, 'err'); $('dedText').focus(); return; }
  track('buy-click');
  const q = qty();
  const priceSeen = state.price;
  const need = priceSeen * BigInt(q);
  $('result').classList.remove('show');
  await refreshWallet();
  if (state.price !== priceSeen) { setStatus(T.priceJust(usdText(state.price)), 'err'); return; }
  if (BigInt(q) > state.batchLeft) { setStatus(T.onlyLeft(fmt.format(Number(state.batchLeft))), 'err'); return; }
  if (state.usd < need) { setStatus(T.needs(usdText(need), usdText(state.usd)), 'err'); return; }
  if (state.eth < 50000000000000n) setStatus(T.lowEth, 'info');   // under 0.00005 ETH

  state.busy = true; render();
  const pg = $('progress'); pg.hidden = false;
  $('pg1').className = 'now'; $('pg2').className = '';
  try {
    const ep = new ethers.Contract(NET.token, EP_ABI, state.signer);
    const usd = new ethers.Contract(NET.usdt, USD_ABI, state.signer);
    let tx = null;
    if (state.allowance >= need) {
      $('pg1').className = 'done'; $('pg2').className = 'now';
      $('buyBtn').textContent = T.waiting; setStatus(T.confirmBuy(fmt.format(q), usdText(need)), 'info');
      tx = await sendBuy(ep, 'buy', [q, priceSeen]);
    } else {
      const dom = await permitDomain();
      let signed = null;
      if (dom) {
        try {
          const nonce = await new ethers.Contract(NET.usdt, USD_ABI, reader()).nonces(state.me);
          const deadline = BigInt(Math.floor(Date.now() / 1000) + 3600);
          $('buyBtn').textContent = T.waiting; setStatus(T.confirmSign(usdText(need)), 'info');
          const sig = ethers.Signature.from(await state.signer.signTypedData(dom, PERMIT_TYPES, { owner: state.me, spender: NET.token, value: priceSeen * BigInt(q), nonce, deadline }));
          signed = { deadline, sig };
        } catch (e) {
          if (e && (e.code === 'ACTION_REJECTED' || e.code === 4001)) throw e;
          signed = null;   // the wallet cannot sign this way: use the two-step way below
        }
      }
      if (signed) {
        $('pg1').className = 'done'; $('pg2').className = 'now';
        $('buyBtn').textContent = T.waiting; setStatus(T.confirmBuy(fmt.format(q), usdText(need)), 'info');
        tx = await sendBuy(ep, 'buyWithPermit', [q, priceSeen, signed.deadline, signed.sig.v, signed.sig.r, signed.sig.s]);
      } else {
        if (state.allowance > 0n) {
          $('buyBtn').textContent = T.resetting; setStatus(T.confirmReset, 'info');
          await (await usd.approve(NET.token, 0n)).wait();
        }
        $('buyBtn').textContent = T.waiting; setStatus(T.confirmAllow(usdText(need)), 'info');
        const t1 = await usd.approve(NET.token, need);
        $('buyBtn').textContent = T.allowing;
        await t1.wait();
        $('pg1').className = 'done'; $('pg2').className = 'now';
        $('buyBtn').textContent = T.waiting; setStatus(T.confirmBuy(fmt.format(q), usdText(need)), 'info');
        tx = await sendBuy(ep, 'buy', [q, priceSeen]);
      }
    }
    $('buyBtn').textContent = T.buying;
    const rc = await tx.wait();
    $('pg2').className = 'done';
    track('purchase-done');
    const nums = showNumbers(rc, q);
    if (nums) {
      state.lastSale = { buyer: state.me.toLowerCase(), first: nums.first, last: nums.last, tx: tx.hash, ded: dedicationNow() };
      state.buyers.add(state.me.toLowerCase());
      dedCache.delete(tx.hash);
      showMyRef();
    }
    setStatus(T.done + txLink(tx.hash), 'ok', true);
  } catch (e) {
    setStatus(sendErr(e), 'err');
  } finally {
    state.busy = false;
    await loadFigures();
    await refreshWallet();
  }
}
function showNumbers(rc, q) {
  let first = null, last = null, gift = 0n;
  try {
    const iface = new ethers.Interface(EP_ABI);
    for (const lg of (rc && rc.logs) || []) {
      if (String(lg.address).toLowerCase() !== NET.token.toLowerCase()) continue;
      let p = null; try { p = iface.parseLog(lg); } catch (e) { p = null; }
      if (p && p.name === 'Purchased') { first = p.args.firstNumber; last = p.args.lastNumber; gift = p.args.foundersGift + p.args.goldenGift; }
    }
  } catch (e) { /* show the plain count instead */ }
  const box = $('result');
  if (first !== null) {
    $('resultNums').textContent = first === last ? '#' + fmt.format(Number(first)) : '#' + fmt.format(Number(first)) + ' – #' + fmt.format(Number(last));
  } else {
    $('resultNums').textContent = T.nSouvenirs(fmt.format(q));
  }
  $('resultGift').textContent = gift > 0n ? T.giftN(fmt.format(Number(gift))) : '';
  box.classList.add('show');
  return first !== null ? { first, last } : null;
}
async function faucet() {
  if (!state.me || state.busy) return;
  state.busy = true; render();
  try {
    setStatus(T.confirmFaucet, 'info');
    const tx = await new ethers.Contract(NET.usdt, USD_ABI, state.signer).faucet(100);
    await tx.wait();
    setStatus(T.faucetDone + txLink(tx.hash), 'ok', true);
  } catch (e) {
    setStatus(sendErr(e), 'err');
  } finally { state.busy = false; await refreshWallet(); }
}

/* ---------- wiring ---------- */
document.querySelectorAll('a.lang').forEach((a) => {
  a.href = a.getAttribute('href') + location.search;
  a.addEventListener('click', () => { try { localStorage.setItem('ep-lang', a.dataset.lang); } catch (e) { /* choice is not remembered */ } });
});
document.querySelectorAll('.zoom').forEach((b) => b.addEventListener('click', () => {
  $('lightboxImg').src = b.dataset.full;
  $('lightboxImg').alt = b.querySelector('img').alt;
  $('lightbox').hidden = false;
  $('lightboxClose').focus();
}));
$('lightbox').addEventListener('click', () => { $('lightbox').hidden = true; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('lightbox').hidden = true; });
$('heroCoin').addEventListener('click', () => { const c = $('heroCoin'); c.classList.toggle('flipped'); $('coinCap').textContent = c.classList.contains('flipped') ? T.capBack : T.capFront; });
$('inc').addEventListener('click', () => { $('qty').value = qty() + 1; render(); });
$('dec').addEventListener('click', () => { $('qty').value = Math.max(1, qty() - 1); render(); });
$('qty').addEventListener('input', render);
if ($('refCode')) {
  const box = $('refCode'), note = $('refNote');
  const show = (ok) => { note.textContent = REF ? T.refSet(REF) : (ok ? '' : T.refBad); };
  box.value = REF;
  show(true);
  box.addEventListener('input', () => show(setRef(box.value)));
}
if ($('dedText')) {
  const d = $('dedText'), n = $('dedCount');
  const upd = () => { const b = utf8(cleanDedication(d.value)).length; n.textContent = b > DED_MAX ? T.dedLong : ''; };
  d.addEventListener('input', upd);
}
if ($('copyLink')) $('copyLink').addEventListener('click', async () => {
  const box = $('myLink');
  try { await navigator.clipboard.writeText(box.value); $('copyLink').textContent = T.copied; }
  catch (e) { box.select(); $('copyLink').textContent = T.selected; }
  setTimeout(() => { $('copyLink').textContent = T.copyLink; }, 2200);
});
if ($('cardBtn')) $('cardBtn').addEventListener('click', shareCard);
// The short how-to-buy guide: moves on by itself every few seconds, and can be stepped through by hand.
if ($('howto')) {
  const slides = [...document.querySelectorAll('#howto .howto-slide')];
  const dots = [...document.querySelectorAll('#howto .howto-dots i')];
  let at = 0, timer = null;
  const show = (i) => {
    at = (i + slides.length) % slides.length;
    slides.forEach((s, k) => { s.hidden = k !== at; });
    dots.forEach((d, k) => d.classList.toggle('on', k === at));
  };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const restart = () => { clearInterval(timer); if (!still) timer = setInterval(() => show(at + 1), 5000); };
  $('howtoNext').addEventListener('click', () => { show(at + 1); restart(); });
  $('howtoPrev').addEventListener('click', () => { show(at - 1); restart(); });
  $('howto').addEventListener('mouseenter', () => clearInterval(timer));
  $('howto').addEventListener('mouseleave', restart);
  show(0); restart();
}
$('connectBtn').addEventListener('click', connect);
$('buyBtn').addEventListener('click', buyFlow);
$('faucetBtn').addEventListener('click', faucet);
$('copyAddr').addEventListener('click', async () => {
  const a = NET.token; if (!a) return;
  try { await navigator.clipboard.writeText(a); $('copyAddr').textContent = T.copied; }
  catch (e) { const r = document.createRange(); r.selectNodeContents($('tokenAddr')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); $('copyAddr').textContent = T.selected; }
  setTimeout(() => { $('copyAddr').textContent = T.copy; }, 2200);
});
(function candles() { const row = $('candles'); for (let i = 0; i < 53; i++) { const d = document.createElement('i'); d.style.animationDelay = (i * 0.37 % 4).toFixed(2) + 's'; row.appendChild(d); } })();
if (CONFIG.network !== 'arbitrum') $('ribbon').hidden = false;
render();
loadFigures();
setInterval(loadFigures, 30000);
