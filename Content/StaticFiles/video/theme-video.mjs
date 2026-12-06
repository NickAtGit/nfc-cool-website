// Looping illustration videos that follow the site theme (/business-card/teams/).
//
// Markup: a <figure class="theme-video"> holding two stills (img.is-light, img.is-dark; CSS
// shows the one for the current data-theme) and a <video data-light=… data-dark=…> with no src.
// The video is rendered on its box's colour in each theme, so it blends into the box.
//
// The video loads only once it nears the viewport, plays while visible and pauses when not.
// On a theme switch it swaps to the other file at the same moment of the loop. With reduced
// motion or Save-Data it never loads, and the still stays. The video fades in over the still
// once it is actually playing, so a slow network never shows an empty box.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const saveData = Boolean(navigator.connection && navigator.connection.saveData);
const root = document.documentElement;

function themed(video) {
   return root.getAttribute('data-theme') === 'dark' ? video.dataset.dark : video.dataset.light;
}

function setUp(video) {
   if (reduceMotion.matches || saveData) return;
   video.muted = true;
   let visible = false;

   function show() {
      const src = themed(video);
      if (video.getAttribute('src') !== src) {
         const time = video.currentTime || 0;
         video.classList.remove('is-playing');
         video.setAttribute('src', src);
         video.addEventListener('loadedmetadata', function () {
            if (time) video.currentTime = time;
         }, { once: true });
      }
      if (visible) video.play().catch(function () { /* the still stays */ });
   }

   video.addEventListener('playing', function () { video.classList.add('is-playing'); });

   new IntersectionObserver(function (entries) {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) show();
      else video.pause();
   }, { rootMargin: '200px 0px' }).observe(video);

   new MutationObserver(function () {
      if (video.getAttribute('src')) show();
   }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

   reduceMotion.addEventListener('change', function () {
      if (!reduceMotion.matches) return;
      video.pause();
      video.classList.remove('is-playing');
   });
}

document.querySelectorAll('.theme-video video[data-light][data-dark]').forEach(setUp);
