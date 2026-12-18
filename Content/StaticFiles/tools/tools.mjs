/* The free tools under /tools/: the NFC tag size calculator, the "Does my
   phone have NFC?" check, the NDEF decoder, the QR code generator, the barcode
   generator, the business card QR code generator, the Wi-Fi QR code generator,
   the paper vs digital business card cost calculator and the email signature
   generator. One module for all of them; each wires itself up only when its
   element is on the page. The arithmetic lives in ndef.mjs, qr.mjs, barcode.mjs,
   bizcard.mjs, wifi.mjs and costs.mjs (tested in Scripts/tools/tests); the QR and
   barcode tools load those and the vendored qrcode.mjs only on their own pages.

   Strings: English defaults below; a page can override any key with
   <script type="application/json" id="tool-i18n">{...}</script>, the same
   scheme the online reader uses, so a translation needs no JS edit. */
import {
  fitReport, recommend, encodeMessage, uriRecord, textRecord, vcardRecord, wifiRecord, type2Tlv,
  toHex, decodeHex, TNF_NAMES,
} from './ndef.mjs';

const DEFAULTS = {
  bytes: 'bytes',
  fits: 'Fits, {n} bytes free',
  fitsExact: 'Fits exactly',
  tooBig: 'Too big by {n} bytes',
  smallest: 'Get an {chip}: the smallest of the common tags that holds it.',
  smallestRare: 'Too big for the common NTAG213, 215 and 216. The smallest chip that holds it is the {chip}.',
  noneFits: 'This is too big for every tag here. Put the content on a web page and write its link instead.',
  empty: 'Type something to see its size.',
  common: 'common',
  'decode.source.message': 'Read as a bare NDEF message.',
  'decode.source.tlv': 'Found the NDEF message inside a TLV block (03 ...).',
  'decode.source.type2Dump': 'Read as a Type 2 memory dump (NTAG, Ultralight) from page 0.',
  'decode.source.type5Dump': 'Read as a Type 5 memory dump (ICODE, ST25DV) from the capability container.',
  'decode.source.type4File': 'Read as a Type 4 NDEF file with its two-byte length.',
  'decode.err.empty': 'Paste the bytes from your tag as hex.',
  'decode.err.notHex': 'That is not hex. Use only 0-9 and A-F; spaces, colons and 0x are fine.',
  'decode.err.odd': 'One digit is missing: hex comes in pairs.',
  'decode.err.noNdef': 'I could not find an NDEF message in these bytes.',
  'decode.err.truncated': 'The message stops early: its header promises more bytes than you pasted.',
  'decode.err.invalid': 'These bytes do not form a valid NDEF message.',
  'decode.empty': 'The tag is formatted for NDEF but holds no records.',
  'decode.records': '{n} records, {b} bytes in total.',
  'decode.record1': '1 record, {b} bytes in total.',
  'decode.fit': 'This message fits on an {chip}, the smallest of the common tags that holds it.',
  'decode.fitRare': 'This message is too big for the common tags; the smallest chip that holds it is the {chip}.',
  'decode.record': 'Record {n}',
  'kind.uri': 'Link', 'kind.phone': 'Phone', 'kind.email': 'Email', 'kind.sms': 'SMS', 'kind.location': 'Location',
  'kind.text': 'Text', 'kind.vcard': 'Contact card', 'kind.wifi': 'Wi-Fi network', 'kind.smartPoster': 'Smart Poster',
  'kind.androidApp': 'Android app', 'kind.mime': 'MIME data', 'kind.external': 'External type', 'kind.empty': 'Empty record',
  'kind.chunk': 'Chunked record', 'kind.unknown': 'Unknown record',
  'field.tnf': 'Type name format', 'field.type': 'Type', 'field.id': 'Record ID', 'field.payload': 'Payload',
  'field.flags': 'Flags', 'field.lang': 'Language', 'field.encoding': 'Encoding', 'field.prefix': 'URI prefix',
  'field.ssid': 'Network', 'field.auth': 'Security', 'field.key': 'Password', 'field.name': 'Name', 'field.raw': 'Raw bytes',
  'field.offset': 'Offset',
  'value.binary': '(binary data, see the raw bytes)',
  'value.none': '(none)',
  'qr.empty': 'Add at least a first or last name.',
  'qr.size': '{b} bytes of data, a {m} x {m} QR code.',
  'qr.dense': 'This code is dense. Print it at least 3 cm (1.2 in) wide, or leave out the address and note.',
  'qr.label': 'QR code that saves {name} as a contact',
  'qr.tooLong': 'That is too much for one QR code. Shorten it, or put it on a web page and make a code for its link.',
  'qrgen.empty': 'Type a link or some text.',
  'qrgen.link': 'Opens {url} when scanned.',
  'qrgen.text': 'Shows this text when scanned.',
  'qrgen.dense': 'This code is dense. Print it at least 3 cm (1.2 in) wide, or use a shorter link.',
  'qrgen.low': 'These two colours are too close: some cameras will not read the code. Make the code darker or the background lighter.',
  'qrgen.inverted': 'A light code on a dark background does not scan on many phones. Swap the two colours.',
  'qrgen.label': 'QR code: {text}',
  'bc.empty': 'Type the number or text for your barcode, for example {example}',
  'bc.ok': 'Scan it once with your phone before you print a batch.',
  'bc.err.check': 'The check digit does not match. Leave the last digit off and the right one is added for you.',
  'bc.err.tooLong': 'That is too long for {format}. Shorten it, or pick a type that holds more.',
  'bc.err.gs1': '{format} takes GS1 data with each application identifier in brackets, for example {example}',
  'bc.err.format': '{format} does not take this. It looks like this: {example}',
  'bc.label': '{format}: {value}',
  'wifi.empty': 'Type the name of your Wi-Fi network.',
  'wifi.label': 'QR code that joins the Wi-Fi network {ssid}',
  'cost.paperHow': '{n} boxes at {p}',
  'cost.paperHow1': '1 box at {p}',
  'cost.digitalYear': '{n} people at {p} a year',
  'cost.digitalMonth': '{n} people at {p} a month',
  'cost.digitalSaves': 'Digital saves',
  'cost.paperSaves': 'Paper saves',
  'cost.same': 'Difference',
  'cost.ownPrice': 'Your own price.',
  'cost.breakeven': 'A seat costs as much as {n} boxes of paper cards per person a year.',
  'sig.card': 'Save my contact',
  'sig.copied': 'Copied. Paste it into your mail app\'s signature settings.',
  'sig.copiedHtml': 'HTML copied.',
  'sig.copyFailed': 'Your browser blocked copying. Select the preview and copy it by hand.',
};

function strings() {
  let over = {};
  try {
    const el = document.getElementById('tool-i18n');
    if (el) over = JSON.parse(el.textContent) || {};
  } catch { over = {}; }
  return (key, vars = {}) => {
    let s = over[key] ?? DEFAULTS[key] ?? key;
    for (const [k, v] of Object.entries(vars)) s = s.replaceAll('{' + k + '}', v);
    return s;
  };
}

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
const docLang = () => (document.documentElement.getAttribute('lang') || 'en').slice(0, 2);
const number = (n) => n.toLocaleString(document.documentElement.getAttribute('lang') || 'en');

// --- Downloads: shared by every tool that makes a picture ---------------------------
/** A file name from what the picture shows: "nfc-cool-qr.svg", never empty. */
const fileName = (name, kind, ext) =>
  (String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || kind) + '-' + kind + '.' + ext;
function save(blob, file) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = file;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
/** Draws an SVG at width x height pixels, without smoothing, and saves it as a PNG. */
function savePng(svg, width, height, file) {
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, 0, width, height);
    canvas.toBlob((b) => b && save(b, file), 'image/png');
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// --- NFC tag size calculator ------------------------------------------------
function tagSize(root, t) {
  const typeSel = root.querySelector('[data-ts-type]');
  const groups = root.querySelectorAll('[data-ts-fields]');
  const bytesEl = root.querySelector('[data-ts-bytes]');
  const summaryEl = root.querySelector('[data-ts-summary]');
  const chipsEl = root.querySelector('[data-ts-chips]');
  const hexEl = root.querySelector('[data-ts-hex]');
  const decodeLink = root.querySelector('[data-ts-decode]');

  const val = (k) => {
    const g = root.querySelector(`[data-ts-fields="${typeSel.value}"]`);
    const input = g && g.querySelector(`[data-k="${k}"]`);
    return input ? input.value.trim() : '';
  };

  function records() {
    switch (typeSel.value) {
      case 'link': {
        let url = val('url');
        if (!url) return null;
        if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) url = 'https://' + url;
        return [uriRecord(url)];
      }
      case 'text': return val('text') ? [textRecord(val('text'), docLang())] : null;
      case 'phone': return val('tel') ? [uriRecord('tel:' + val('tel').replace(/\s+/g, ''))] : null;
      case 'email': {
        if (!val('email')) return null;
        const subject = val('subject');
        return [uriRecord('mailto:' + val('email') + (subject ? '?subject=' + encodeURIComponent(subject) : ''))];
      }
      case 'contact':
        return val('name') ? [vcardRecord({ name: val('name'), tel: val('tel'), email: val('email'), org: val('org'), url: val('url') })] : null;
      case 'wifi': {
        const sec = root.querySelector('[data-ts-fields="wifi"] [data-k="security"]').value;
        return val('ssid') ? [wifiRecord(val('ssid'), val('password'), sec)] : null;
      }
    }
    return null;
  }

  function render() {
    groups.forEach((g) => { g.hidden = g.getAttribute('data-ts-fields') !== typeSel.value; });
    const recs = records();
    chipsEl.textContent = '';
    if (!recs) {
      bytesEl.textContent = '0';
      summaryEl.textContent = t('empty');
      hexEl.textContent = '';
      decodeLink.hidden = true;
      return;
    }
    const message = encodeMessage(recs);
    bytesEl.textContent = number(message.length);
    const report = fitReport(message.length);
    const pick = recommend(message.length);
    summaryEl.textContent = !pick ? t('noneFits') : t(pick.chip.popular ? 'smallest' : 'smallestRare', { chip: pick.chip.name });
    for (const r of report) {
      const li = el('li', 'tool-chip' + (r.fits ? ' is-fit' : ' is-over') + (r.chip.popular ? ' is-popular' : ''));
      const name = el('span', 'tool-chip-name', r.chip.name);
      if (r.chip.popular) name.append(' ', el('span', 'tool-chip-tag', t('common')));
      const bar = el('span', 'tool-chip-bar');
      bar.setAttribute('aria-hidden', 'true');
      const fill = el('span', 'tool-chip-fill');
      fill.style.width = Math.min(100, (r.need / r.area) * 100).toFixed(1) + '%';
      bar.append(fill);
      const status = el('span', 'tool-chip-status',
        r.fits ? (r.free === 0 ? t('fitsExact') : t('fits', { n: number(r.free) })) : t('tooBig', { n: number(-r.free) }));
      name.append(el('span', 'tool-chip-size', `${number(r.need)} / ${number(r.area)} ${t('bytes')}`));
      li.append(name, bar, status);
      chipsEl.append(li);
    }
    const tlv = type2Tlv(message);
    hexEl.textContent = toHex(tlv);
    decodeLink.hidden = false;
    // Keep the page's own (localized) decoder path from the markup, swap only the hash.
    decodeLink.href = decodeLink.getAttribute('href').split('#')[0] + '#hex=' + toHex(tlv, '');
  }

  root.addEventListener('input', render);
  root.addEventListener('change', render);
  render();
}

// --- Does my phone have NFC? ------------------------------------------------
function phoneCheck(root) {
  const ua = navigator.userAgent || '';
  const iPad = /iPad/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const iPhone = /iPhone|iPod/.test(ua);
  const android = /Android/.test(ua);
  const set = (s) => root.setAttribute('data-state', s);

  if ('NDEFReader' in window) set('android-chrome');
  else if (iPhone) set('iphone');
  else if (iPad) set('ipad');
  else if (android) set('android-other');
  else set('desktop');

  let abort = null;
  root.querySelectorAll('[data-pc-test]').forEach((button) => button.addEventListener('click', async () => {
    set('testing');
    abort = new AbortController();
    try {
      const reader = new NDEFReader();
      await reader.scan({ signal: abort.signal });
      // scan() resolving means the phone has an NFC chip and it is switched on.
      abort.abort();
      set('yes');
    } catch (e) {
      const name = e && e.name;
      if (name === 'NotAllowedError') set('blocked');
      else if (name === 'NotSupportedError') set('none');
      else if (name === 'NotReadableError') set('off');
      else set('off');
    }
  }));
  root.querySelectorAll('[data-pc-cancel]').forEach((b) => b.addEventListener('click', () => {
    if (abort) abort.abort();
    set('android-chrome');
  }));
}

// --- NDEF decoder -----------------------------------------------------------
function decoder(root, t) {
  const input = root.querySelector('[data-nd-input]');
  const errorEl = root.querySelector('[data-nd-error]');
  const resultEl = root.querySelector('[data-nd-result]');
  const example = root.querySelector('[data-nd-example]');

  const row = (label, value, mono = false) => {
    const r = el('div', 'tool-field');
    r.append(el('span', 'tool-field-label', label), el('span', 'tool-field-value' + (mono ? ' is-mono' : ''), value));
    return r;
  };
  const flagText = (r) => ['MB', 'ME', 'CF', 'SR', 'IL'].filter((f) => r[f.toLowerCase()]).join(' ') || '-';

  function value(d) {
    if (d.kind === 'wifi') return d.fields.ssid || '';
    if (d.kind === 'vcard') return d.fields.name || '';
    return d.value;
  }

  function renderRecord(r, n) {
    const d = r.decoded;
    const box = el('article', 'tool-record');
    const head = el('p', 'tool-record-head');
    head.append(el('span', 'tool-record-num', t('decode.record', { n: number(n) })), el('span', 'tool-record-kind', t('kind.' + d.kind)));
    box.append(head);
    const v = value(d);
    if (v) {
      const safeLink = d.kind === 'uri' && /^https?:\/\//i.test(v);
      const val = el(safeLink ? 'a' : 'p', 'tool-record-value', v);
      if (safeLink) { val.href = v; val.target = '_blank'; val.rel = 'noopener nofollow'; }
      box.append(val);
    } else if (!['smartPoster', 'empty', 'chunk'].includes(d.kind)) {
      box.append(el('p', 'tool-record-value is-muted', t('value.binary')));
    }
    if (d.kind === 'smartPoster' && d.records) {
      const nested = el('div', 'tool-record-nested');
      d.records.forEach((x, i) => nested.append(renderRecord(x, `${n}.${i + 1}`)));
      box.append(nested);
    }
    const fields = el('div', 'tool-fields');
    fields.append(row(t('field.tnf'), `${r.tnf} (${TNF_NAMES[r.tnf]})`));
    if (r.type.length) fields.append(row(t('field.type'), new TextDecoder().decode(r.type)));
    if (r.id.length) fields.append(row(t('field.id'), new TextDecoder().decode(r.id)));
    if (d.fields?.prefix !== undefined && d.kind !== 'text') fields.append(row(t('field.prefix'), `0x${d.fields.prefixCode.toString(16).toUpperCase().padStart(2, '0')} (${d.fields.prefix || t('value.none')})`));
    if (d.fields?.lang) fields.append(row(t('field.lang'), d.fields.lang));
    if (d.fields?.encoding) fields.append(row(t('field.encoding'), d.fields.encoding));
    if (d.kind === 'wifi') {
      if (d.fields.auth) fields.append(row(t('field.auth'), d.fields.auth));
      if (d.fields.key != null) fields.append(row(t('field.key'), d.fields.key || t('value.none')));
    }
    fields.append(row(t('field.flags'), `0x${r.flags.toString(16).toUpperCase().padStart(2, '0')} (${flagText(r)})`, true));
    fields.append(row(t('field.payload'), `${number(r.payload.length)} ${t('bytes')}`));
    box.append(fields);
    if (d.kind === 'vcard') box.append(el('pre', 'tool-record-pre', d.value));
    const raw = el('details', 'tool-raw');
    raw.append(el('summary', null, t('field.raw')), el('code', 'tool-hex', toHex(r.payload)));
    box.append(raw);
    return box;
  }

  function run() {
    const text = input.value;
    resultEl.textContent = '';
    errorEl.textContent = '';
    if (!text.trim()) { resultEl.hidden = true; return; }
    const out = decodeHex(text);
    if (out.error) { errorEl.textContent = t('decode.err.' + out.error); resultEl.hidden = true; return; }
    resultEl.hidden = false;
    resultEl.append(el('p', 'tool-decode-source', t('decode.source.' + out.source)));
    if (!out.records.length) { resultEl.append(el('p', 'tool-decode-summary', t('decode.empty'))); return; }
    resultEl.append(el('p', 'tool-decode-summary', t(out.records.length === 1 ? 'decode.record1' : 'decode.records', { n: number(out.records.length), b: number(out.message.length) })));
    out.records.forEach((r, i) => resultEl.append(renderRecord(r, i + 1)));
    const fit = recommend(out.message.length);
    if (fit) {
      const p = el('p', 'tool-decode-fit');
      p.append(t(fit.chip.popular ? 'decode.fit' : 'decode.fitRare', { chip: fit.chip.name }), ' ');
      const a = el('a', null, '→');
      // Borrow the page's own (localized) link to the calculator for the address and the label.
      const calc = document.querySelector('a[href$="/tools/nfc-tag-size-calculator/"]');
      a.href = calc ? calc.getAttribute('href') : location.pathname.replace(/ndef-decoder\/?$/, 'nfc-tag-size-calculator/');
      a.setAttribute('aria-label', calc ? calc.textContent.trim() : 'NFC tag size calculator');
      p.append(a);
      resultEl.append(p);
    }
  }

  let timer = null;
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 120); });
  example?.addEventListener('click', () => { input.value = example.getAttribute('data-hex'); run(); input.focus(); });
  const fromHash = /(?:^|&)hex=([0-9a-fA-F]+)/.exec(location.hash.slice(1));
  if (fromHash) { input.value = fromHash[1].replace(/(..)(?!$)/g, '$1 ').toUpperCase(); run(); }
}

// --- QR codes: shared by the QR code, contact and Wi-Fi generators ---------------
/**
 * Wire a QR panel: `build(fields)` returns { text, name, label } or null, and
 * the panel shows the code, its size and the SVG / PNG downloads. A build can
 * also set `level` (error correction, default M), `fg` and `bg` (safe #RRGGBB
 * colours), `note` (a sentence before the size), `warn` (one after it) and
 * `denseKey` (the advice for a dense code).
 */
async function qrPanel(root, t, build, emptyKey) {
  const [{ byteLength, qrSvg }, { default: qrcode }] = await Promise.all([
    import('./bizcard.mjs'), import('./qrcode.mjs'),
  ]);
  const out = root.querySelector('[data-qr-out]');
  const info = root.querySelector('[data-qr-info]');
  const actions = root.querySelector('[data-qr-actions]');
  const fields = () => Object.fromEntries(Array.from(root.querySelectorAll('[data-k]'), (i) =>
    [i.getAttribute('data-k'), i.type === 'checkbox' ? i.checked : i.value.trim()]));
  let svg = '', name = 'qr';

  function render() {
    const made = build(fields());
    if (!made) {
      out.innerHTML = '';
      info.textContent = t(emptyKey);
      actions.hidden = true;
      return;
    }
    name = made.name;
    const q = qrcode(0, made.level || 'M');
    try {
      q.addData(made.text);
      q.make();
    } catch {
      // More than the largest QR code holds at this error correction level.
      out.innerHTML = '';
      info.textContent = t('qr.tooLong');
      actions.hidden = true;
      return;
    }
    const count = q.getModuleCount();
    svg = qrSvg((r, c) => q.isDark(r, c), count, { label: made.label, fg: made.fg, bg: made.bg });
    out.innerHTML = svg; // built from escaped values only (qrSvg escapes the label; fg and bg are #RRGGBB)
    out.style.background = made.bg || '';
    info.textContent = [
      made.note,
      t('qr.size', { b: number(byteLength(made.text)), m: number(count) }),
      count > 57 ? t(made.denseKey || 'qr.dense') : '',
      made.warn,
    ].filter(Boolean).join(' ').replace(/([。！？]) /g, '$1'); // no space after a full-width stop (ja, zh)
    actions.hidden = false;
  }

  root.querySelector('[data-qr-svg]').addEventListener('click', () => save(new Blob([svg], { type: 'image/svg+xml' }), fileName(name, 'qr', 'svg')));
  root.querySelector('[data-qr-png]').addEventListener('click', () => savePng(svg, 1200, 1200, fileName(name, 'qr', 'png')));
  root.addEventListener('input', render);
  root.addEventListener('change', render);
  render();
}

// --- QR code generator ----------------------------------------------------------
async function qrGenerator(root, t) {
  const { qrContent, colourCheck, safeHex, LEVELS } = await import('./qr.mjs');
  await qrPanel(root, t, (f) => {
    const content = qrContent(f.content);
    if (content.kind === 'empty') return null;
    const fg = safeHex(f.fg, '#000000');
    const bg = safeHex(f.bg, '#FFFFFF');
    const colours = colourCheck(fg, bg);
    let name = 'text';
    if (content.kind === 'link') {
      try { name = new URL(content.text).hostname.replace(/^www\./, ''); } catch { name = 'link'; }
    }
    return {
      text: content.text,
      name,
      level: LEVELS.includes(f.level) ? f.level : 'M',
      fg, bg,
      label: t('qrgen.label', { text: content.text.length > 80 ? content.text.slice(0, 80) + '...' : content.text }),
      note: content.kind === 'link' ? t('qrgen.link', { url: content.text }) : t('qrgen.text'),
      denseKey: 'qrgen.dense',
      warn: colours === 'ok' ? '' : t('qrgen.' + colours),
    };
  }, 'qrgen.empty');
}

// --- Barcode generator ------------------------------------------------------------
// Every type is drawn by the vendored bwip-js (900 KB), loaded only on this page.
async function barcodeGenerator(root, t) {
  const [{ toSVG }, { drawOptions, errorKind, labelSvg, svgSize, pngSize }] = await Promise.all([
    import('./bwip-js.mjs'), import('./barcode.mjs'),
  ]);
  const out = root.querySelector('[data-bc-out]');
  const info = root.querySelector('[data-bc-info]');
  const actions = root.querySelector('[data-bc-actions]');
  const format = root.querySelector('[data-k="format"]');
  const value = root.querySelector('[data-k="value"]');
  const showText = root.querySelector('[data-k="text"]');
  let svg = '', name = 'barcode';

  function render() {
    const option = format.selectedOptions[0];
    const kind = option.getAttribute('data-kind') || 'linear';
    const example = option.getAttribute('data-example') || '';
    const typeName = option.textContent.trim();
    value.placeholder = example;
    showText.disabled = kind !== 'linear';
    const text = value.value.trim();
    if (!text) {
      out.innerHTML = '';
      info.textContent = t('bc.empty', { example });
      actions.hidden = true;
      return;
    }
    try {
      svg = labelSvg(toSVG(drawOptions({
        bcid: format.value, text, kind, showText: showText.checked, extra: option.getAttribute('data-options'),
      })), t('bc.label', { format: typeName, value: text }));
    } catch (e) {
      out.innerHTML = '';
      info.textContent = t('bc.err.' + errorKind(e), { format: typeName, example });
      actions.hidden = true;
      return;
    }
    name = typeName + '-' + text;
    out.innerHTML = svg; // bwip-js draws paths only; the label is escaped
    info.textContent = t('bc.ok');
    actions.hidden = false;
  }

  root.querySelector('[data-bc-svg]').addEventListener('click', () => save(new Blob([svg], { type: 'image/svg+xml' }), fileName(name, 'barcode', 'svg')));
  root.querySelector('[data-bc-png]').addEventListener('click', () => {
    const { width, height } = pngSize(svgSize(svg));
    savePng(svg, width, height, fileName(name, 'barcode', 'png'));
  });
  root.addEventListener('input', render);
  root.addEventListener('change', render);
  render();
}

// --- Business card QR code generator -----------------------------------------
async function contactQr(root, t) {
  const { contactVcard } = await import('./bizcard.mjs');
  await qrPanel(root, t, (f) => {
    if (!f.first && !f.last) return null;
    const name = [f.first, f.last].filter(Boolean).join(' ');
    return { text: contactVcard(f), name, label: t('qr.label', { name }) };
  }, 'qr.empty');
}

// --- Wi-Fi QR code generator ----------------------------------------------------
async function wifiQr(root, t) {
  const { wifiQrText } = await import('./wifi.mjs');
  const pass = root.querySelector('[data-k="password"]');
  const sec = root.querySelector('[data-k="security"]');
  const syncPass = () => { pass.disabled = sec.value === 'open'; };
  sec.addEventListener('change', syncPass);
  syncPass();
  await qrPanel(root, t, (f) => {
    if (!f.ssid) return null;
    return {
      text: wifiQrText({ ssid: f.ssid, password: f.password, security: f.security, hidden: f.hidden }),
      name: 'wifi-' + f.ssid,
      label: t('wifi.label', { ssid: f.ssid }),
    };
  }, 'wifi.empty');
}

// --- Paper vs digital business card cost calculator ------------------------------
// The partner earnings calculator's parts (.partner-calc, sliders, .segmented, result cards),
// with the design kit's choice chips as quality presets for the price slider.
async function costCalculator(root, t) {
  const [{ compare, QUALITY_PRICES, qualityFor }, prices, { isPartnerVisit }] = await Promise.all([
    import('./costs.mjs'), import('/prices/prices.mjs'), import('/partners/partner-visit.mjs'),
  ]);
  let data = null;
  try { data = await (await fetch('/prices/prices.json')).json(); } catch { return; } // the built example stays
  // The same country and currency the page's other prices use (prices.mjs): the IP's country,
  // else the language region, and Creem's currency for a partner's visitor.
  const country = await prices.visitorCountry(globalThis.fetch.bind(globalThis), navigator.language);
  const creem = { creem: isPartnerVisit(location.search) };
  const locale = document.documentElement.lang || 'en';
  const lang = locale.split(/[-_]/)[0].toLowerCase();
  const fmt = data.formats[lang] || data.formats.en;
  const month = prices.priceFor(data, 'seat', 'month', country, 1, creem);
  const year = prices.priceFor(data, 'seat', 'year', country, 1, creem);
  const seat = { month: month.amount, year: year.amount };
  // Whole amounts with thousands grouped ($1,380): cents add nothing to a yearly estimate.
  const money = (n) => prices.money(data, n, year.currency, locale);
  // Whole numbers grouped (1,200), halves with the language's decimal mark and digits (0,5, ٠٫٥).
  const num = (n) => {
    if (Number.isInteger(n)) return prices.localNumber(n, locale);
    const text = String(n).replace('.', fmt.decimal);
    return fmt.digits ? text.replace(/[0-9]/g, (d) => fmt.digits[d]) : text;
  };
  const out = (name) => root.querySelector(`[data-out="${name}"]`);
  const set = (name, text) => { const el = out(name); if (el) el.textContent = text; };
  const chips = Array.from(root.querySelectorAll('[data-quality]'));
  const priceInput = root.querySelector('[data-k="boxPrice"]');
  let interval = 'year';

  function render() {
    const f = Object.fromEntries(Array.from(root.querySelectorAll('[data-k]'), (i) => [i.getAttribute('data-k'), i.value]));
    const r = compare(f, seat, interval);
    const quality = qualityFor(r.boxPrice);
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.getAttribute('data-quality') === quality)));
    const chip = chips.find((c) => c.getAttribute('data-quality') === quality);
    set('quality', chip ? chip.getAttribute('data-note') : t('cost.ownPrice'));
    set('people', num(r.people));
    set('boxes', num(r.boxes));
    set('reprints', num(r.reprints));
    set('boxPrice', money(r.boxPrice));
    const boxes = r.people * r.boxes + r.reprints;
    set('paper', money(r.paper));
    set('paper-how', t(boxes === 1 ? 'cost.paperHow1' : 'cost.paperHow', { n: num(boxes), p: money(r.boxPrice) }));
    set('digital', money(r.digital));
    set('digital-how', t(interval === 'month' ? 'cost.digitalMonth' : 'cost.digitalYear',
      { n: num(Math.max(2, r.people)), p: money(interval === 'month' ? seat.month : seat.year) }));
    set('paper3', money(r.paper * 3));
    set('digital3', money(r.digital * 3));
    set('verdict', t(r.saving > 0 ? 'cost.digitalSaves' : r.saving < 0 ? 'cost.paperSaves' : 'cost.same'));
    set('saving3', money(Math.abs(r.saving3)));
    out('total').classList.toggle('is-saving', r.saving > 0);
    set('breakeven', r.breakEvenBoxes == null ? '' : t('cost.breakeven', { n: num(Math.round(r.breakEvenBoxes * 10) / 10) }));
  }

  chips.forEach((c) => c.addEventListener('click', () => {
    priceInput.value = QUALITY_PRICES[c.getAttribute('data-quality')];
    render();
  }));
  root.querySelectorAll('[data-interval]').forEach((b) => b.addEventListener('click', () => {
    interval = b.getAttribute('data-interval');
    root.querySelectorAll('[data-interval]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    render();
  }));
  root.addEventListener('input', render);
  render();
}

// --- Email signature generator -------------------------------------------------
async function emailSignature(root, t) {
  const { signatureHtml, signatureText } = await import('./bizcard.mjs');
  const preview = root.querySelector('[data-sig-preview]');
  const status = root.querySelector('[data-sig-status]');
  const fields = () => Object.fromEntries(Array.from(root.querySelectorAll('[data-k]'), (i) => [i.getAttribute('data-k'), i.value]));
  const labels = { card: t('sig.card') };
  let html = '', text = '';

  function render() {
    const f = fields();
    html = signatureHtml(f, labels);
    text = signatureText(f, labels);
    preview.innerHTML = html; // signatureHtml escapes every field and allows only http(s), mailto and tel links
    status.textContent = '';
  }

  async function copyRich() {
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([text], { type: 'text/plain' }),
      })]);
      status.textContent = t('sig.copied');
    } catch {
      // Older browsers: copy the rendered preview through a selection.
      const range = document.createRange();
      range.selectNodeContents(preview);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      const ok = document.execCommand && document.execCommand('copy');
      sel.removeAllRanges();
      status.textContent = ok ? t('sig.copied') : t('sig.copyFailed');
    }
  }
  async function copyHtml() {
    try { await navigator.clipboard.writeText(html); status.textContent = t('sig.copiedHtml'); }
    catch { status.textContent = t('sig.copyFailed'); }
  }
  root.querySelector('[data-sig-copy]').addEventListener('click', copyRich);
  root.querySelector('[data-sig-copy-html]').addEventListener('click', copyHtml);
  root.addEventListener('input', render);
  render();
}

function init() {
  const t = strings();
  const size = document.getElementById('tool-tag-size');
  if (size) tagSize(size, t);
  const phone = document.getElementById('tool-phone-nfc');
  if (phone) phoneCheck(phone);
  const dec = document.getElementById('tool-ndef-decoder');
  if (dec) decoder(dec, t);
  const qrGen = document.getElementById('tool-qr-code');
  if (qrGen) qrGenerator(qrGen, t);
  const barcode = document.getElementById('tool-barcode');
  if (barcode) barcodeGenerator(barcode, t);
  const qr = document.getElementById('tool-bc-qr');
  if (qr) contactQr(qr, t);
  const wifi = document.getElementById('tool-wifi-qr');
  if (wifi) wifiQr(wifi, t);
  const cost = document.getElementById('tool-card-cost');
  if (cost) costCalculator(cost, t);
  const sig = document.getElementById('tool-email-signature');
  if (sig) emailSignature(sig, t);
}

init();
