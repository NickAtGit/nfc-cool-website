/* The network in a Wi-Fi link, https://nfc.cool/wifi/?s=<name>&p=<password>:
     t  the security: missing for WPA, "open" or "wep"
     h  "1" for a hidden network
   The iOS app writes the same format in WifiLink.swift; both are tested against
   Scripts/wifi/fixtures/wifi-links.json, so change them together, and never
   change what a field means: written tags keep it. In the query, not after a
   "#", because the App Clip needs it there. Pure, so node can test it. */

function fields(text) {
  const out = {};
  for (const pair of String(text || '').replace(/^\?/, '').split('&')) {
    const at = pair.indexOf('=');
    if (at < 1) continue;
    const key = pair.slice(0, at);
    if (key in out) continue;
    // decodeURIComponent, not URLSearchParams: a plus in a password is a plus.
    try { out[key] = decodeURIComponent(pair.slice(at + 1)); } catch { /* a broken escape is no field */ }
  }
  return out;
}

const byteLength = (s) => new TextEncoder().encode(s).length;

function network(text) {
  const f = fields(text);
  const ssid = f.s ?? '';
  if (byteLength(ssid) < 1 || byteLength(ssid) > 32) return null;
  const security = ['wpa', 'wep', 'open'].includes(f.t) ? f.t : f.p ? 'wpa' : 'open';
  const password = security === 'open' ? '' : f.p ?? '';
  const length = byteLength(password);
  if (security === 'wep' && length === 0) return null;
  if (security === 'wpa' && !(length >= 8 && length <= 63) && !/^[0-9a-f]{64}$/i.test(password)) return null;
  return { ssid, password, security, hidden: f.h === '1' };
}

/** The network of a page address's query, or null when it names no usable one. */
export function readNetwork({ search = '' }) {
  return network(search);
}
