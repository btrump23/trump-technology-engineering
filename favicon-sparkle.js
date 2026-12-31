/*! TTE favicon sparkle — subtle pink glitter on the TRUMP pink T tab icon.
   Respects prefers-reduced-motion. Pauses when the tab is hidden. */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SIZE = 64;
  var canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var link = document.querySelector('link[rel="icon"][type="image/svg+xml"]') ||
             document.querySelector('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    document.head.appendChild(link);
  }

  var script = document.querySelector('script[src*="favicon-sparkle.js"]');
  var base = '';
  if (script && script.src) {
    base = script.src.replace(/favicon-sparkle\.js.*$/, '');
  }

  var logo = new Image();
  logo.decoding = 'async';
  logo.src = base + 'favicon-trump.png?v=trump2027';

  var sparks = [
    { x: 18, y: 14 }, { x: 46, y: 16 }, { x: 28, y: 40 }, { x: 40, y: 12 },
    { x: 14, y: 36 }, { x: 50, y: 42 }, { x: 22, y: 50 }, { x: 48, y: 30 }
  ];

  function drawLogo(c) {
    c.fillStyle = '#000';
    c.fillRect(0, 0, SIZE, SIZE);
    if (logo.complete && logo.naturalWidth) {
      c.drawImage(logo, 2, 2, SIZE - 4, SIZE - 4);
    }
  }

  var start = performance.now();
  var last = 0;
  var running = false;

  function frame(now) {
    if (document.hidden) {
      requestAnimationFrame(frame);
      return;
    }
    if (now - last < 80) {
      requestAnimationFrame(frame);
      return;
    }
    last = now;
    var t = ((now - start) / 1000) % 1;

    ctx.clearRect(0, 0, SIZE, SIZE);
    drawLogo(ctx);

    var pulse = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * Math.PI * 2));
    for (var i = 0; i < sparks.length; i++) {
      var s = sparks[i];
      var phase = (t + i / sparks.length) % 1;
      var sy = ((s.y + phase * 28) % (SIZE + 8)) - 4;
      var sx = s.x + 2 * Math.sin((t + i) * Math.PI * 2);
      var g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 5);
      g.addColorStop(0, 'rgba(255,255,255,' + (0.95 * pulse) + ')');
      g.addColorStop(0.35, 'rgba(255,180,220,' + (0.7 * pulse) + ')');
      g.addColorStop(1, 'rgba(255,20,147,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    try {
      link.href = canvas.toDataURL('image/png');
      link.type = 'image/png';
    } catch (e) { /* ignore */ }

    requestAnimationFrame(frame);
  }

  function startSparkle() {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  if (logo.complete && logo.naturalWidth) startSparkle();
  else {
    logo.onload = startSparkle;
    logo.onerror = function () { /* keep static favicon */ };
  }
})();
