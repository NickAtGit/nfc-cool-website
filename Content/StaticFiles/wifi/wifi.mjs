/* The Wi-Fi page: https://nfc.cool/wifi/?<network>, what a Wi-Fi tag opens on a
   phone without the iOS App Clip. Shows the name and the password to copy and a
   QR code to join. Nothing here sends or stores the network, but the host gets
   the address, password included, with the request for the page. Its words are in the page's markdown, one file per language. */

import { readNetwork } from './link.mjs';
import { wifiQrText } from '/tools/wifi.mjs';
import { qrSvg } from '/tools/bizcard.mjs';
import qrcode from '/tools/qrcode.mjs';

// Wi-Fi bars for the middle of the QR code, in a 24 by 24 box.
const WIFI_BARS = '<g stroke-width="2" stroke-linecap="round"><path d="M5.5 10.4a9.2 9.2 0 0 1 13 0"/><path d="M8.3 13.3a5.2 5.2 0 0 1 7.4 0"/><path d="M12 16.6h.01" stroke-width="2.8"/></g>';

const card = document.getElementById('wifi');
const empty = document.getElementById('wifi-empty');
const at = (name) => card.querySelector(`[data-${name}]`);

function show() {
  const network = readNetwork(location);
  card.hidden = !network;
  empty.hidden = Boolean(network);
  if (!network) return;

  at('ssid').textContent = network.ssid;
  at('password').textContent = network.password;
  at('with-password').hidden = network.security === 'open';
  at('without-password').hidden = network.security !== 'open';
  at('status').textContent = '';

  for (const name of card.querySelectorAll('[data-network-name]')) name.textContent = network.ssid;
  const qr = qrcode(0, 'H'); // H, because the bars cover the middle
  qr.addData(wifiQrText(network), 'Byte');
  qr.make();
  at('qr').innerHTML = qrSvg((r, c) => qr.isDark(r, c), qr.getModuleCount(), { label: at('qr-caption').textContent, badge: WIFI_BARS });
}

async function copy(field, button) {
  const status = at('status');
  try {
    await navigator.clipboard.writeText(field.textContent);
  } catch {
    // No clipboard in some in-app browsers: copy the selected text instead.
    getSelection().selectAllChildren(field);
    if (!document.execCommand?.('copy')) {
      status.classList.remove('sr-only');
      status.textContent = card.dataset.copyFailed;
      return;
    }
  }
  button.dispatchEvent(new Event('copied', { bubbles: true })); // the checkmark, in theme.js
  status.classList.add('sr-only'); // the button shows it, this says it
  status.textContent = card.dataset.copied;
  setTimeout(() => { if (status.textContent === card.dataset.copied) status.textContent = ''; }, 1800);
}

at('copy-ssid').addEventListener('click', (event) => copy(at('ssid'), event.currentTarget));
at('copy-password').addEventListener('click', (event) => copy(at('password'), event.currentTarget));
show();
