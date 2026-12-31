document.addEventListener('DOMContentLoaded', function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.start-faq-button'));
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var opening = button.getAttribute('aria-expanded') !== 'true';
      buttons.forEach(function (other) {
        var isOpen = other === button && opening;
        other.setAttribute('aria-expanded', String(isOpen));
        document.getElementById(other.getAttribute('aria-controls')).hidden = !isOpen;
        var icon = other.querySelectorAll('span')[other.querySelectorAll('span').length - 1];
        if (icon) icon.textContent = isOpen ? '−' : '+';
      });
    });
  });
  document.querySelectorAll('video').forEach(function (video) {
    video.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      video.removeAttribute('autoplay');
    } else if (video.autoplay) {
      var playing = video.play();
      if (playing && playing.catch) playing.catch(function () {});
    }
  });
});
