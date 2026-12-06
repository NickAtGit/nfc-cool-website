/* The text a Wi-Fi QR code carries, in the WIFI: scheme the iPhone and
   Android cameras both read (ZXing's format):
     WIFI:T:WPA;S:<network>;P:<password>;H:true;;
   Backslash, semicolon, comma, colon and double quote are escaped with a
   backslash. Pure, so Scripts/tools/tests can pin it. */

export function wifiEscape(value) {
  return String(value ?? '').replace(/([\\;,:"])/g, '\\$1');
}

/** security: 'wpa' (WPA, WPA2 and WPA3 personal), 'wep' or 'open'. */
export function wifiQrText({ ssid, password, security = 'wpa', hidden = false }) {
  const type = { wpa: 'WPA', wep: 'WEP', open: 'nopass' }[security] || 'WPA';
  let out = `WIFI:T:${type};S:${wifiEscape(ssid)};`;
  if (type !== 'nopass') out += `P:${wifiEscape(password)};`;
  if (hidden) out += 'H:true;';
  return out + ';';
}
