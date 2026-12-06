import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CHIPS, recommend, maxUrlChars, maxMessage, fitReport, uriPrefix, uriRecord, textRecord, vcardRecord, wifiRecord,
  encodeMessage, type2Tlv, toHex, parseHex, decodeHex, decodeMessage,
} from '../../../Content/StaticFiles/tools/ndef.mjs';

const chip = (id) => CHIPS.find((c) => c.id === id);
const bytes = (hex) => parseHex(hex).bytes;

// The "What fits where" table in Content/Blog/2026-10-26-ultimate-nfc-tag-guide.md.
// If a figure changes there, it changes here, and the tool follows.
test('URL characters after https:// match the Ultimate NFC Tag Guide', () => {
  const guide = {
    ntag210: 40, ntag212: 115, 'ul-ev1-128': 120, ntag213: 131, ntag215: 483,
    ntag216: 859, slix: 100, slix2: 299, ntag424: 249, 'desfire-2k': 2038,
  };
  for (const [id, chars] of Object.entries(guide)) assert.equal(maxUrlChars(chip(id)), chars, id);
});

test('the longest https:// link that fits really fits, and one more character does not', () => {
  for (const c of CHIPS) {
    const n = maxUrlChars(c);
    const fits = (len) => fitReport(encodeMessage([uriRecord('https://' + 'a'.repeat(len))]).length).find((r) => r.chip.id === c.id).fits;
    assert.ok(fits(n), `${c.id} holds ${n}`);
    assert.ok(!fits(n + 1), `${c.id} does not hold ${n + 1}`);
  }
});

test('the guide\'s minimal vCard (132 bytes) misses an NTAG213 by 9 bytes and fits an NTAG215', () => {
  const message = encodeMessage([{ tnf: 2, type: 'text/vcard', payload: new Uint8Array(132) }]);
  assert.equal(message.length, 145);
  const report = fitReport(message.length);
  const n213 = report.find((r) => r.chip.id === 'ntag213');
  assert.equal(n213.fits, false);
  assert.equal(n213.free, -9);
  assert.equal(report.find((r) => r.chip.id === 'ntag215').fits, true);
});

test('a home Wi-Fi record lands in the guide\'s 67 to 88 byte range', () => {
  const m = encodeMessage([wifiRecord('Home', 'password1', 'wpa')]);
  assert.ok(m.length >= 67 && m.length <= 88, String(m.length));
});

test('maxMessage switches to the three-byte TLV length at 255', () => {
  assert.equal(maxMessage(chip('ntag213')), 136);
  assert.equal(maxMessage(chip('ntag215')), 491);
  assert.equal(maxMessage(chip('ntag424')), 254);
});

test('URI prefixes pick the longest match', () => {
  assert.deepEqual(uriPrefix('https://www.nfc.cool'), { code: 2, rest: 'nfc.cool' });
  assert.deepEqual(uriPrefix('https://nfc.cool/'), { code: 4, rest: 'nfc.cool/' });
  assert.deepEqual(uriPrefix('tel:+4912345'), { code: 5, rest: '+4912345' });
  assert.deepEqual(uriPrefix('sms:+4912345'), { code: 0, rest: 'sms:+4912345' });
  assert.deepEqual(uriPrefix('HTTPS://NFC.COOL'), { code: 4, rest: 'NFC.COOL' });
});

test('https://nfc.cool/ is ten bytes of payload, as the guide says', () => {
  assert.equal(uriRecord('https://nfc.cool/').payload.length, 10);
});

test('NXP\'s NTAG 5 datasheet example decodes to http://www.nxp.com/nfc', () => {
  const r = decodeHex('D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63');
  assert.equal(r.source, 'message');
  assert.equal(r.records.length, 1);
  assert.equal(r.records[0].decoded.kind, 'uri');
  assert.equal(r.records[0].decoded.value, 'http://www.nxp.com/nfc');
});

test('encode then decode round-trips every record kind', () => {
  const message = encodeMessage([
    uriRecord('https://nfc.cool/tools/'),
    textRecord('Hallo Welt', 'de'),
    vcardRecord({ name: 'Ada Lovelace', tel: '+44 20 1234', email: 'ada@example.com' }),
    wifiRecord('Cafe', 'secret123', 'wpa'),
    uriRecord('tel:+4912345'),
  ]);
  const { records } = decodeMessage(message);
  assert.deepEqual(records.map((r) => r.decoded.kind), ['uri', 'text', 'vcard', 'wifi', 'phone']);
  assert.equal(records[0].decoded.value, 'https://nfc.cool/tools/');
  assert.equal(records[1].decoded.value, 'Hallo Welt');
  assert.equal(records[1].decoded.fields.lang, 'de');
  assert.equal(records[2].decoded.fields.name, 'Ada Lovelace');
  assert.deepEqual(records[3].decoded.fields, { ssid: 'Cafe', auth: 'WPA2-Personal', key: 'secret123' });
  assert.ok(records[0].mb && !records[0].me && records[4].me);
});

test('a long record uses the four-byte payload length and still decodes', () => {
  const text = 'x'.repeat(400);
  const message = encodeMessage([textRecord(text)]);
  assert.equal(message[0] & 0x10, 0);
  assert.equal(decodeMessage(message).records[0].decoded.value, text);
});

test('the decoder finds the message in a TLV block, a Type 2 dump and a Type 4 file', () => {
  const message = encodeMessage([uriRecord('https://nfc.cool/')]);
  // TLV block with a factory Lock Control TLV in front
  const tlv = toHex(new Uint8Array([0x01, 0x03, 0xa0, 0x0c, 0x34, ...type2Tlv(message)]));
  assert.equal(decodeHex(tlv).source, 'tlv');
  assert.equal(decodeHex(tlv).records[0].decoded.value, 'https://nfc.cool/');
  // Full NTAG213 dump from page 0: UID, lock bytes, CC E1 10 12 00, then user memory
  const head = '04 A1 B2 9F C3 D4 E5 F6 A7 48 00 00 E1 10 12 00';
  const dump = head + ' ' + tlv + ' 00 00 00 00';
  assert.equal(decodeHex(dump).source, 'type2Dump');
  assert.equal(decodeHex(dump).records[0].decoded.value, 'https://nfc.cool/');
  // Type 4 NDEF file: two-byte length, then the message
  const file = toHex(new Uint8Array([0x00, message.length, ...message]));
  assert.equal(decodeHex(file).source, 'type4File');
});

test('Type 5 dump with its capability container decodes', () => {
  const message = encodeMessage([textRecord('SLIX')]);
  const hex = 'E1 40 0D 01 ' + toHex(type2Tlv(message));
  const r = decodeHex(hex);
  assert.equal(r.source, 'type5Dump');
  assert.equal(r.records[0].decoded.value, 'SLIX');
});

test('pasted hex tolerates separators, 0x prefixes and line breaks', () => {
  assert.deepEqual(Array.from(parseHex('0xD1, 0x01:0c\n55-01').bytes), [0xd1, 0x01, 0x0c, 0x55, 0x01]);
  assert.equal(parseHex('').error, 'empty');
  assert.equal(parseHex('D1 0').error, 'odd');
  assert.equal(parseHex('hello').error, 'notHex');
});

test('bad input fails with a reason, never a throw', () => {
  assert.equal(decodeHex('D1 01 0C 55 01 6E').error, 'truncated');
  assert.equal(decodeHex('00 00 00 00').error, 'noNdef');
  assert.equal(decodeHex('03 00 FE').records.length, 0);
});

test('a smart poster shows its inner records', () => {
  const inner = encodeMessage([uriRecord('https://nfc.cool/'), textRecord('NFC.cool')]);
  const message = encodeMessage([{ tnf: 1, type: 'Sp', payload: inner }]);
  const r = decodeMessage(message).records[0];
  assert.equal(r.decoded.kind, 'smartPoster');
  assert.deepEqual(r.decoded.records.map((x) => x.decoded.value), ['https://nfc.cool/', 'NFC.cool']);
});

test('an Android app record names its package', () => {
  const message = encodeMessage([{ tnf: 4, type: 'android.com:pkg', payload: new TextEncoder().encode('cool.nfc') }]);
  assert.deepEqual(decodeMessage(message).records[0].decoded, { kind: 'androidApp', value: 'cool.nfc' });
});

test('the recommendation is the smallest common tag, never a security chip for a vCard', () => {
  assert.equal(recommend(20).chip.id, 'ntag213');
  assert.equal(recommend(164).chip.id, 'ntag215');   // fits a 424 DNA too, but nobody should buy one for this
  assert.equal(recommend(600).chip.id, 'ntag216');
  assert.equal(recommend(1000).chip.id, 'desfire-2k'); // past every common tag, the smallest that holds it
  assert.equal(recommend(5000), null);
});
