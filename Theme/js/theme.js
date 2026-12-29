// Removes `openClass` from `holder` after its menu has played the closing
// animation (.is-closing in refine.css). Instant when the menu is not on
// screen or the visitor asked for less motion. Reopening removes .is-closing,
// which cancels the pending close.
function closeAnimated(holder, animated, openClass) {
   if (!holder.classList.contains(openClass) || holder.classList.contains('is-closing')) return;
   const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   if (still || !animated.getClientRects().length) {
      holder.classList.remove(openClass);
      return;
   }
   holder.classList.add('is-closing');
   let fallback = 0;
   const done = function(event) {
      if (event && event.target !== animated) return;
      animated.removeEventListener('animationend', done);
      clearTimeout(fallback);
      if (!holder.classList.contains('is-closing')) return; // reopened meanwhile
      holder.classList.remove('is-closing', openClass);
   };
   fallback = setTimeout(done, 400);
   animated.addEventListener('animationend', done);
}

document.addEventListener('DOMContentLoaded', function() {
   /* __LANG_DATA_START__ */
   // Per-locale UI strings consumed below (language picker + nav toggle).
   // This whole block is regenerated at build time by LangPickerDataProcessor
   // from Strings/Localizable.json, so adding a language never needs a JS edit.
   // The values here are dev/fallback defaults only.
   const labels = { en: '🇺🇸', de: '🇩🇪', ja: '🇯🇵' };
   const names = { en: 'English', de: 'Deutsch', ja: '日本語' };
   const navToggleLabels = { en: 'Toggle navigation menu', de: 'Toggle navigation menu', ja: 'Toggle navigation menu' };
   const themeToggleLabels = { en: 'Toggle light or dark theme', de: 'Toggle light or dark theme', ja: 'Toggle light or dark theme' };
   const CURRENT_LANG = (document.documentElement.getAttribute('lang') || 'en').toLowerCase().split('-')[0];
   /* __LANG_DATA_END__ */

   // Strip `?noredirect=1` from the URL once the page has loaded. The
   // fallback-redirect pages for EN-only static slugs (Terms, Privacy in
   // DE/JA) target `/{slug}/?noredirect=1` to bypass the inline language-
   // redirect script (otherwise we'd loop forever). After the page is up,
   // there's no reason to keep the query param visible.
   try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('noredirect')) {
         url.searchParams.delete('noredirect');
         const cleaned = url.pathname + (url.searchParams.toString() ? '?' + url.searchParams.toString() : '') + url.hash;
         history.replaceState(null, '', cleaned);
      }
   } catch (e) { /* old browser, no-op */ }

   // External links → new tab. Any anchor whose hostname differs from the
   // current origin gets target="_blank" + rel="noopener noreferrer" so the
   // user stays on the marketing site after clicking out (and the opened tab
   // can't access window.opener of this page).
   document.querySelectorAll('a[href]').forEach(function(a) {
      const href = a.getAttribute('href');
      if (!href) return;
      // Skip relative paths, fragments, mailto/tel/javascript schemes
      if (!/^https?:\/\//i.test(href)) return;
      // Skip if author already set a target explicitly
      if (a.hasAttribute('target')) return;
      try {
         const url = new URL(href, window.location.href);
         if (url.host === window.location.host) return;
      } catch (e) {
         return;
      }
      a.setAttribute('target', '_blank');
      const existingRel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
      if (!existingRel.includes('noopener')) existingRel.push('noopener');
      if (!existingRel.includes('noreferrer')) existingRel.push('noreferrer');
      a.setAttribute('rel', existingRel.join(' '));
   });

   // Email de-obfuscation - EmailObfuscationProcessor (build step) drops the
   // real `mailto:` href and stashes it Base64-encoded in `data-eml`, so
   // harvester bots (which don't run JS) can't scrape the address. Here we
   // decode it back onto the link. Decoding goes through Uint8Array +
   // TextDecoder rather than bare atob so a non-ASCII subject would survive.
   // Without JS the link is inert, but its generic label ("Email us" etc.)
   // still reads fine - no address is exposed either way.
   document.querySelectorAll('a[data-eml]').forEach(function(el) {
      try {
         const bytes = Uint8Array.from(atob(el.getAttribute('data-eml')), function(c) {
            return c.charCodeAt(0);
         });
         el.setAttribute('href', new TextDecoder().decode(bytes));
         el.removeAttribute('data-eml');
      } catch (e) { /* link stays inert, no address leaked */ }
   });

   // Dark mode toggle
   const toggle = document.querySelector('.sk-theme-toggle');
   if (toggle) {
      // SiteKit hardcodes aria-label="Theme" on this button, so the localized
      // label is applied here from the catalog-driven map above.
      toggle.setAttribute('aria-label', themeToggleLabels[CURRENT_LANG] || themeToggleLabels.en || 'Toggle light or dark theme');
      let fadeTimer = 0;
      toggle.addEventListener('click', function() {
         const root = document.documentElement;
         const current = root.getAttribute('data-theme');
         const next = current === 'dark' ? 'light' : 'dark';
         // Ease the switch instead of jumping every pixel's brightness at once
         // (refine.css). Skipped for reduced motion.
         if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            root.classList.add('is-theme-fading');
            clearTimeout(fadeTimer);
            fadeTimer = setTimeout(function() { root.classList.remove('is-theme-fading'); }, 300);
         }
         root.setAttribute('data-theme', next);
         localStorage.setItem('theme', next);
      });
   }

   // Language picker - dropdown listing every configured locale. The set
   // of locales is read from the hreflang <link> tags SiteKit already emits
   // on every page, so adding a new language only requires adding it to
   // SiteConfig.yaml localization.languages -- no JS change needed.
   document.querySelectorAll('.sk-lang-picker').forEach(function(picker) {
      const btn = picker.querySelector('.sk-lang-btn');
      const menu = picker.querySelector('.sk-lang-menu');
      const labelEl = btn && btn.querySelector('.sk-lang-current');
      if (!btn || !menu) return;

      // Normalize to bare language code: `<html lang>` is `en-US` / `de-DE` /
      // `ja-JP` since LocaleRegionProcessor added country codes for SEO, but
      // the `labels` / `names` maps below are keyed on bare codes (en/de/ja).
      const currentLang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase().split('-')[0];
      const alternates = Array.from(
         document.querySelectorAll('link[rel="alternate"][hreflang]')
      )
         .map(function(link) {
            return { lang: link.getAttribute('hreflang').toLowerCase(), href: link.getAttribute('href') };
         })
         .filter(function(item) { return item.lang && item.lang !== 'x-default'; });

      // Fallback if no hreflang links present (e.g., single-locale site): keep
      // the picker but only show the current locale.
      const seen = new Set();
      const locales = alternates.filter(function(item) {
         if (seen.has(item.lang)) return false;
         seen.add(item.lang);
         return true;
      });
      if (!locales.length) {
         picker.style.display = 'none';
         return;
      }

      // `labels` / `names` are defined once at the top of this handler (and
      // regenerated from the string catalog at build time). Flag emojis render
      // via Segoe UI Emoji / system emoji fonts - no Twemoji dependency needed.

      // The button is a globe (refine.css shows SiteKit's icon and hides the
      // label), so the current language is read out, not shown as a flag.
      if (labelEl) labelEl.textContent = '';
      btn.setAttribute('aria-haspopup', 'menu');
      btn.setAttribute('aria-expanded', 'false');

      // Populate the menu with one item per locale.
      menu.textContent = '';
      menu.setAttribute('role', 'menu');
      // English first, then every other language alphabetically by its own
      // name (Latin scripts first, then Cyrillic, Arabic and CJK, per the
      // Unicode collation order).
      const collator = new Intl.Collator('en');
      const nameOf = function(item) { return names[item.lang] || item.lang; };
      locales.sort(function(a, b) {
         if (a.lang === 'en' || b.lang === 'en') return a.lang === 'en' ? -1 : 1;
         return collator.compare(nameOf(a), nameOf(b));
      });
      locales.forEach(function(item) {
         const a = document.createElement('a');
         a.href = item.href;
         a.setAttribute('hreflang', item.lang);
         a.setAttribute('role', 'menuitem');
         a.className = 'sk-lang-item' + (item.lang === currentLang ? ' is-current' : '');
         if (item.lang === currentLang) a.setAttribute('aria-current', 'true');
         const name = document.createElement('span');
         name.className = 'sk-lang-item-name';
         name.textContent = nameOf(item);
         a.appendChild(name);
         a.addEventListener('click', function() {
            try { localStorage.setItem('preferredLang', item.lang); } catch (e) {}
         });
         menu.appendChild(a);
      });

      // Toggle menu on button click. It closes the way it opened.
      function setOpen(open) {
         btn.setAttribute('aria-expanded', open ? 'true' : 'false');
         if (open) { picker.classList.remove('is-closing'); picker.classList.add('is-open'); return; }
         closeAnimated(picker, menu, 'is-open');
      }
      btn.addEventListener('click', function(event) {
         event.preventDefault();
         event.stopPropagation();
         setOpen(!picker.classList.contains('is-open'));
      });
      // Close on outside click or Escape.
      document.addEventListener('click', function(event) {
         if (!picker.classList.contains('is-open')) return;
         if (!event.target.closest('.sk-lang-picker')) setOpen(false);
      });
      document.addEventListener('keydown', function(event) {
         if (event.key === 'Escape' && picker.classList.contains('is-open')) setOpen(false);
      });
   });

   // FAQ accordion: native <details>, given an animated open and close. One
   // handler for every `.faq-item` on the site. The row's height follows
   // from wherever it is, so a second tap mid-motion turns it around instead
   // of waiting it out. Reduced motion keeps the native instant toggle.
   (function animateFaq() {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
      const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
      document.querySelectorAll('details.faq-item').forEach(function(item) {
         const summary = item.querySelector('summary');
         if (!summary) return;
         let motion = null;
         let opening = false;
         summary.addEventListener('click', function(event) {
            if (calm.matches || typeof item.animate !== 'function') return;
            event.preventDefault();
            const from = item.getBoundingClientRect().height;
            const closed = summary.getBoundingClientRect().height
               + parseFloat(getComputedStyle(item).borderTopWidth)
               + parseFloat(getComputedStyle(item).borderBottomWidth);
            // Turning around mid-motion counts by where it is heading, not by `open`.
            opening = motion ? !opening : !item.open;
            if (motion) motion.cancel();
            item.open = true; // measure (and show) the answer while it moves
            const full = item.scrollHeight
               + parseFloat(getComputedStyle(item).borderTopWidth)
               + parseFloat(getComputedStyle(item).borderBottomWidth);
            const to = opening ? full : closed;
            const ms = Math.round(Math.min(380, Math.max(200, Math.abs(to - from) * 0.9)));
            item.classList.toggle('is-closing', !opening);
            motion = item.animate(
               [{ height: from + 'px' }, { height: to + 'px' }],
               { duration: ms, easing: EASE }
            );
            const answer = Array.from(item.children).filter(function(child) { return child !== summary; });
            answer.forEach(function(part) {
               part.getAnimations().forEach(function(a) { a.cancel(); });
               part.animate(
                  opening ? [{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }]
                          : [{ opacity: 1 }, { opacity: 0 }],
                  { duration: opening ? ms : ms * 0.6, easing: 'ease', fill: opening ? 'none' : 'forwards' }
               );
            });
            const run = motion;
            run.onfinish = function() {
               if (run !== motion) return;
               motion = null;
               item.classList.remove('is-closing');
               if (!opening) item.open = false;
               answer.forEach(function(part) { part.getAnimations().forEach(function(a) { a.cancel(); }); });
            };
         });
      });
   })();

   // Mobile burger menu - SiteKit doesn't emit a toggle button, so we inject
   // one and wire it to the existing `.sk-nav-list` / `.sk-nav-open` pattern.
   (function() {
      const nav = document.querySelector('.sk-site-nav');
      const navList = document.querySelector('.sk-nav-list');
      if (!nav || !navList || document.querySelector('.sk-nav-toggle')) return;

      const toggle = document.createElement('button');
      toggle.className = 'sk-nav-toggle';
      toggle.type = 'button';
      toggle.setAttribute('aria-label', navToggleLabels[CURRENT_LANG] || navToggleLabels.en || 'Toggle navigation menu');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', 'sk-nav-list');
      // Build a hamburger + close SVG pair so the burger reads as the same
      // visual weight as the lang-globe / theme-toggle icons next to it
      // (both use a 2-unit stroke on a 24×24 viewBox rendered at 16×16).
      const SVG_NS = 'http://www.w3.org/2000/svg';
      function makeIcon(modifierClass, lines) {
         const svg = document.createElementNS(SVG_NS, 'svg');
         svg.setAttribute('class', 'sk-nav-toggle-icon ' + modifierClass);
         svg.setAttribute('width', '16');
         svg.setAttribute('height', '16');
         svg.setAttribute('viewBox', '0 0 24 24');
         svg.setAttribute('fill', 'none');
         svg.setAttribute('stroke', 'currentColor');
         svg.setAttribute('stroke-width', '2');
         svg.setAttribute('stroke-linecap', 'round');
         svg.setAttribute('stroke-linejoin', 'round');
         svg.setAttribute('aria-hidden', 'true');
         lines.forEach(function(coords) {
            const line = document.createElementNS(SVG_NS, 'line');
            line.setAttribute('x1', coords[0]);
            line.setAttribute('y1', coords[1]);
            line.setAttribute('x2', coords[2]);
            line.setAttribute('y2', coords[3]);
            svg.appendChild(line);
         });
         return svg;
      }
      toggle.appendChild(makeIcon('sk-nav-toggle-icon-open',
         [[4, 7, 20, 7], [4, 12, 20, 12], [4, 17, 20, 17]]));
      toggle.appendChild(makeIcon('sk-nav-toggle-icon-close',
         [[6, 6, 18, 18], [18, 6, 6, 18]]));
      if (!navList.id) navList.id = 'sk-nav-list';
      nav.appendChild(toggle);

      function setOpen(open) {
         // Closing plays the opening slide in reverse; reopening mid-close
         // simply takes it back.
         if (open) { navList.classList.remove('is-closing'); navList.classList.add('sk-nav-open'); }
         else if (navList.classList.contains('sk-nav-open')) closeAnimated(navList, navList, 'sk-nav-open');
         toggle.classList.toggle('is-open', open);
         toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
         document.body.classList.toggle('sk-mobile-menu-open', open);
      }

      toggle.addEventListener('click', function() {
         setOpen(!navList.classList.contains('sk-nav-open'));
      });

      // Close on outside click + on link click
      document.addEventListener('click', function(event) {
         if (!navList.classList.contains('sk-nav-open')) return;
         if (event.target.closest('.sk-nav-toggle')) return;
         if (event.target.closest('.sk-nav-list a')) { setOpen(false); return; }
         if (!event.target.closest('.sk-site-nav')) setOpen(false);
      });

      // Close when crossing back to desktop width
      const mq = window.matchMedia('(min-width: 769px)');
      mq.addEventListener('change', function(e) { if (e.matches) setOpen(false); });
   })();

   // Newsletter form - POSTs directly to the shared Mailjet-proxy Cloudflare
   // Worker that's already in production for the NFC.cool iOS apps. The Worker
   // has its Mailjet credentials + target list ID baked in and accepts a
   // simple `{ email }` body; CORS is wide-open so any origin works.
   document.querySelectorAll('.newsletter-form').forEach(function(form) {
      const status = form.querySelector('.newsletter-status');
      const button = form.querySelector('button[type="submit"]');
      const input = form.querySelector('input[type="email"]');
      const endpoint = form.dataset.endpoint || 'https://mailjet.02mining-hollers.workers.dev/';
      const successText = form.dataset.success || 'Thanks!';
      const errorText = form.dataset.error || 'Something went wrong. Please try again.';

      function setStatus(text, kind) {
         if (!status) return;
         status.textContent = text;
         status.classList.remove('is-success', 'is-error');
         if (kind) status.classList.add('is-' + kind);
      }

      form.addEventListener('submit', async function(event) {
         event.preventDefault();
         if (!input || !input.value) return;
         button.disabled = true;
         setStatus('…');
         try {
            const response = await fetch(endpoint, {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ email: input.value.trim() })
            });
            if (!response.ok) throw new Error('HTTP ' + response.status);
            setStatus(successText, 'success');
            input.value = '';
         } catch (err) {
            setStatus(errorText, 'error');
         } finally {
            button.disabled = false;
         }
      });
   });

   // NFC Tap Counter demo - the /tap-counter/ page. A NTAG21x tag written
   // with NFC.cool Tools' Tap Counter feature appends `?nfc={uid}x{counter}`
   // to this page's URL on every scan: counter is a hex string (6 chars,
   // padded), uid is a 14-char hex serial, joined by a literal `x`. Either
   // part can appear alone. The chip did the counting - this block only
   // decodes the query string and reveals the result.
   (function() {
      const demo = document.getElementById('tap-counter-demo');
      if (!demo) return;
      const raw = new URLSearchParams(window.location.search).get('nfc');
      if (!raw) return;

      const isHex = function(s) { return /^[0-9a-fA-F]+$/.test(s); };
      let uid = null;
      let counterHex = null;
      if (raw.indexOf('x') !== -1) {
         const parts = raw.split('x');
         uid = parts[0];
         counterHex = parts[1];
      } else if (/^[0-9a-fA-F]{14}$/.test(raw)) {
         uid = raw;
      } else if (isHex(raw)) {
         counterHex = raw;
      }

      // Display the UID as colon-separated hex byte pairs (04:A1:B2:...).
      const tagId = uid && isHex(uid) ? uid.toUpperCase().match(/.{1,2}/g).join(':') : null;
      const count = counterHex && isHex(counterHex) ? parseInt(counterHex, 16) : null;
      // Nothing usable in the parameter - leave the instructional state up.
      if (tagId === null && count === null) return;

      const countRow = demo.querySelector('.tap-demo-count-row');
      const idRow = demo.querySelector('.tap-demo-id-row');
      const countEl = demo.querySelector('[data-tap-count]');
      const idEl = demo.querySelector('[data-tap-id]');
      const rawEl = demo.querySelector('[data-tap-raw]');

      if (count !== null && countEl) {
         countEl.textContent = count.toLocaleString();
      } else if (countRow) {
         countRow.style.display = 'none';
      }

      if (tagId !== null && idEl) {
         idEl.textContent = tagId;
      } else if (idRow) {
         idRow.style.display = 'none';
      }

      if (rawEl) rawEl.textContent = raw;
      demo.classList.add('is-active');
   })();
});

// A small line icon for the site's icon buttons.
function siteIcon(path) {
   const NS = 'http://www.w3.org/2000/svg';
   const svg = document.createElementNS(NS, 'svg');
   svg.setAttribute('viewBox', '0 0 24 24');
   svg.setAttribute('width', '18');
   svg.setAttribute('height', '18');
   svg.setAttribute('fill', 'none');
   svg.setAttribute('stroke', 'currentColor');
   svg.setAttribute('stroke-width', '2');
   svg.setAttribute('stroke-linecap', 'round');
   svg.setAttribute('stroke-linejoin', 'round');
   svg.setAttribute('aria-hidden', 'true');
   const line = document.createElementNS(NS, 'path');
   line.setAttribute('d', path);
   svg.appendChild(line);
   return svg;
}

document.addEventListener('DOMContentLoaded', function() {
   // Business Card pages: click a tile and its scene (or its theme video, .theme-video) zooms up
   // to 80% of the screen. A blog post's phone figure zooms the same way when its phone is clicked: its phone
   // (.phone-figure-device, Scripts/scenes/phone-figures.mjs) moves into the panel, live.
   (function sceneZoom() {
      const MEDIA = 'img[data-scene^="bc/"], canvas[data-scene^="bc/"], .theme-video, .phone-figure-device';
      const tiles = Array.from(document.querySelectorAll('.page-card, .feature-subsection, figure.phone-figure')).filter(function(tile) { return tile.querySelector(MEDIA); });
      if (!tiles.length || typeof HTMLDialogElement === 'undefined') return;
      const dialog = document.createElement('dialog');
      dialog.className = 'scene-zoom';
      dialog.tabIndex = -1;
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'sk-theme-toggle scene-zoom-close';
      close.setAttribute('aria-label', 'Close');
      close.appendChild(siteIcon('M6 6l12 12M18 6L6 18'));
      dialog.appendChild(close);
      document.body.appendChild(dialog);
      // No zoom transition at phone size, or when the visitor asked for less motion.
      const still = function() { return window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 639px)').matches; };
      const EASE = 'cubic-bezier(0.22, 0.8, 0.26, 1)';
      let holder = null, opener = null, busy = false, byKeys = false;
      const fromRect = function(rect) {
         const box = dialog.getBoundingClientRect();
         const dx = rect.left + rect.width / 2 - (box.left + box.width / 2);
         const dy = rect.top + rect.height / 2 - (box.top + box.height / 2);
         return 'translate(' + dx + 'px, ' + dy + 'px) scale(' + rect.width / box.width + ')';
      };
      function open(tile, keys) {
         if (busy || dialog.open) return;
         const media = tile.querySelector(MEDIA);
         const rect = media.getBoundingClientRect();
         // The tile keeps its size while its scene is away, so the page doesn't jump.
         holder = document.createElement('div');
         holder.style.width = rect.width + 'px';
         holder.style.height = rect.height + 'px';
         holder.style.maxWidth = '100%';
         holder.style.margin = getComputedStyle(media).margin;
         media.before(holder);
         media.style.width = '100%';
         media.style.height = 'auto';
         const phone = media.classList.contains('phone-figure-device');
         const described = media.matches('img, canvas') ? media : (phone && media.querySelector('.phone-figure-shot.is-active')) || media.querySelector('img[alt]:not([alt=""])');
         dialog.setAttribute('aria-label', (described && (described.getAttribute('alt') || described.getAttribute('aria-label'))) || '');
         // A 16:9 video gets a 16:9 panel and a phone figure its device's own shape; the scenes keep their 5:4 one.
         dialog.classList.toggle('is-wide', media.classList.contains('theme-video'));
         dialog.classList.toggle('is-tall', phone);
         dialog.style.setProperty('--zoom-ratio', phone ? String(rect.width / rect.height) : '');
         if (phone) {
            // The phone's styles hang off its figure (and its data-device), so it zooms inside a bare one.
            const frame = document.createElement('div');
            frame.className = 'phone-figure scene-zoom-figure';
            if (tile.dataset.device) frame.dataset.device = tile.dataset.device;
            frame.appendChild(media);
            dialog.prepend(frame);
         } else {
            dialog.prepend(media);
         }
         opener = tile;
         byKeys = !!keys;
         dialog.showModal();
         // Focus the panel, not the X, so no ring shows on the button until someone tabs to it.
         dialog.focus();
         if (!still()) dialog.animate([{ transform: fromRect(rect), opacity: 0.6 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: EASE });
      }
      function shut() {
         if (busy || !dialog.open) return;
         busy = true;
         const finish = function() {
            const media = dialog.querySelector(MEDIA);
            const frame = dialog.querySelector('.scene-zoom-figure');
            dialog.close();
            if (media && holder) {
               // A phone's size comes from its figure's CSS, so it gets that back rather than the scenes' 100%.
               if (frame) { media.style.width = ''; media.style.height = ''; } else media.style.width = '100%';
               holder.replaceWith(media);
            }
            if (frame) frame.remove();
            holder = null;
            busy = false;
            // Only keyboard users get focus (and its ring) back on the tile; after a click or tap it stays clear.
            if (byKeys && opener) opener.focus({ preventScroll: true });
            else if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
         };
         if (still() || !holder) return finish();
         const anim = dialog.animate([{ transform: 'none', opacity: 1 }, { transform: fromRect(holder.getBoundingClientRect()), opacity: 0.6 }], { duration: 300, easing: EASE, fill: 'forwards' });
         anim.finished.then(function() { finish(); anim.cancel(); });
      }
      tiles.forEach(function(tile) {
         tile.setAttribute('data-scene-zoom', '');
         tile.tabIndex = 0;
         tile.addEventListener('click', function(event) { if (event.target.closest('a, button')) return;
            // A phone figure is mostly text beside its phone: only the phone itself opens.
            if (tile.matches('.phone-figure') && !event.target.closest('.phone-figure-device')) return;
            open(tile);
         });
         tile.addEventListener('keydown', function(event) {
            if (event.target === tile && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); open(tile, true); }
         });
      });
      close.addEventListener('click', shut);
      dialog.addEventListener('click', shut);
      // Esc: animate out the same way instead of the browser's instant close.
      dialog.addEventListener('cancel', function(event) { event.preventDefault(); shut(); });
   })();
});

// Sideways card grids: previous and next buttons that move one card at a time.
document.addEventListener('DOMContentLoaded', function() {
   document.querySelectorAll('.page-cards-grid.is-carousel').forEach(function(track) {
      const nav = document.createElement('div');
      nav.className = 'page-carousel-nav';
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const button = function(label, icon, step) {
         const b = document.createElement('button');
         b.type = 'button';
         b.setAttribute('aria-label', label);
         b.className = 'sk-theme-toggle';
         b.appendChild(siteIcon(icon));
         b.addEventListener('click', function() {
            const card = track.firstElementChild;
            const pitch = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
            const rtl = getComputedStyle(track).direction === 'rtl' ? -1 : 1;
            track.scrollBy({ left: step * rtl * pitch, behavior: calm ? 'auto' : 'smooth' });
         });
         nav.appendChild(b);
         return b;
      };
      const prev = button(track.getAttribute('data-label-prev') || 'Previous', 'M15 5l-7 7 7 7', -1);
      const next = button(track.getAttribute('data-label-next') || 'Next', 'M9 5l7 7-7 7', 1);
      track.after(nav);
      const update = function() {
         const at = Math.abs(track.scrollLeft), end = track.scrollWidth - track.clientWidth;
         prev.disabled = at < 2;
         next.disabled = at > end - 2;
      };
      track.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      update();
   });
});

// A copy button that worked shows a checkmark for a moment (`.is-copied` in landing.css). Whoever
// did the copying dispatches a bubbling `copied` event on the button.
document.addEventListener('copied', function(event) {
   const button = event.target;
   clearTimeout(button.copiedTimer);
   button.classList.add('is-copied');
   button.copiedTimer = setTimeout(function() { button.classList.remove('is-copied'); }, 1800);
});

// Copy buttons for promo codes (`<button data-copy="CODE">`). Falls back to
// selecting the code's text where the clipboard API is refused.
document.addEventListener('DOMContentLoaded', function() {
   document.querySelectorAll('button[data-copy]').forEach(function(button) {
      const copied = button.getAttribute('data-copied-label');
      const selectCode = function() {
         const value = button.parentElement && button.parentElement.querySelector('.promo-code-value');
         if (!value) return;
         const range = document.createRange();
         range.selectNodeContents(value);
         const selection = window.getSelection();
         selection.removeAllRanges();
         selection.addRange(range);
      };
      button.addEventListener('click', function() {
         const done = function() {
            button.dispatchEvent(new Event('copied', { bubbles: true }));
            if (!copied) return;
            button.setAttribute('aria-label', copied);
            setTimeout(function() { button.removeAttribute('aria-label'); }, 1800);
         };
         if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(button.getAttribute('data-copy')).then(done, selectCode);
         } else {
            selectCode();
         }
      });
   });
});

// Click-to-load video (`.video-embed` in blog posts). The button shows our own
// still; only a press swaps in YouTube's privacy-enhanced player, so the page
// makes no request to Google before that.
document.addEventListener('DOMContentLoaded', function() {
   document.querySelectorAll('.video-embed-play[data-youtube]').forEach(function(button) {
      button.addEventListener('click', function() {
         const id = encodeURIComponent(button.getAttribute('data-youtube'));
         const iframe = document.createElement('iframe');
         iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&hl=' + encodeURIComponent(document.documentElement.lang || 'en');
         iframe.title = button.getAttribute('data-title') || button.getAttribute('aria-label') || '';
         iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
         iframe.referrerPolicy = 'strict-origin-when-cross-origin';
         iframe.allowFullscreen = true;
         button.replaceWith(iframe);
         iframe.focus();
      });
   });
});
