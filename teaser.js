const video = document.querySelector('.teaser-video[autoplay]');

if (video && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;

    observer.disconnect();
    if (video.paused) {
      video.play().catch(() => {
        // The native controls remain available if autoplay is blocked.
      });
    }
  }, { threshold: 0.25 });

  observer.observe(video);
}
