/* Result clips play, muted and looping, only while they are on screen.
   Without this script, or when the reader asks for reduced motion, each clip
   stays on its poster frame with the browser's own play control. */
(() => {
  const clips = [...document.querySelectorAll('video.clip')];
  if (!clips.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const pausedByScroll = new WeakSet();
  const pausedByReader = new WeakSet();

  const watcher = new IntersectionObserver((entries) => {
    for (const { target: clip, isIntersecting } of entries) {
      if (isIntersecting) {
        if (!pausedByReader.has(clip)) clip.play().catch(() => {});
      } else if (!clip.paused) {
        pausedByScroll.add(clip);
        clip.pause();
      }
    }
  }, { threshold: 0.3 });

  for (const clip of clips) {
    clip.muted = true;
    clip.addEventListener('pause', () => {
      if (pausedByScroll.has(clip)) pausedByScroll.delete(clip);
      else pausedByReader.add(clip);
    });
    clip.addEventListener('play', () => pausedByReader.delete(clip));
    watcher.observe(clip);
  }
})();
