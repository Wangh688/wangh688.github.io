(() => {
  'use strict';

  const canvas = document.querySelector('.word-orbit');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;
  const control = canvas.parentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = 2 * Math.PI;
  const font = 'bold 100px "Times New Roman", Times, serif';
  // Follow the circumference from blue through violet and teal, back to blue.
  // Cache the colour samples so each frame only needs one pass over the lettering.
  const stops = ['#426bb9', '#7265bc', '#9066ae', '#8680c9',
    '#709bce', '#55a8b8', '#269d9c', '#3584b3', '#426bb9'];
  const colours = Array.from({ length: 720 }, (_, index) => {
    const t = index / 90;
    const i = Math.floor(t);
    const channels = [1, 3, 5].map(pos => {
      const a = parseInt(stops[i].slice(pos, pos + 2), 16);
      const b = parseInt(stops[i + 1].slice(pos, pos + 2), 16);
      return Math.round(a + (b - a) * (t - i));
    });
    return 'rgb(' + channels.join(',') + ')';
  });
  let rings = [];
  let width, height, resolution, camera;
  let elapsed = 0, frame = 0, last = 0;
  let visible = false, paused = reduce.matches;

  function vocabulary(w) {
    const vision = 'Computer Vision';
    const foundation = 'Visual Foundation Models';
    const topics = [vision, 'Image Restoration', foundation,
      'Artificial Intelligence', 'Causal Learning', 'Image Fusion'];
    const growth = ['Curiosity', 'Discovery', 'Creativity', 'Learning',
      'Exploration', 'Resilience', 'Growth', 'Reflection'];
    if (w >= 800) return [topics, growth];
    if (w >= 575) return [topics.filter(t => t !== 'Causal Learning'), growth.slice(0, 7)];
    if (w >= 375) return [
      [vision, 'Image Fusion', foundation, 'Image Restoration'],
      ['Curiosity', 'Discovery', 'Learning', 'Growth', 'Creativity']
    ];
    if (w >= 240) return [
      [vision, foundation, 'Image Fusion'],
      ['Curiosity', 'Learning', 'Growth', 'Discovery']
    ];
    return [[vision, foundation], ['Curiosity', 'Growth', 'Learning']];
  }

  // Lay out the type once in arc length, with the first phrase facing the viewer.
  function band(words, radius, lift, roll, speed) {
    const glyphs = [];
    let length = 0, start = 0;
    words.forEach((word, i) => {
      for (const char of word.toUpperCase()) {
        const advance = ctx.measureText(char).width;
        if (char !== ' ') glyphs.push({ char, offset: length + advance / 2 });
        length += advance + 6;
      }
      if (!i) start = (length - 6) / 2;
      glyphs.push({ char: '✦', offset: length + 76 });
      length += 152;
    });
    for (const g of glyphs) g.angle = tau * (g.offset - start) / length;
    return {
      glyphs, radius, speed, size: tau * radius / length,
      pitch: Math.asin(lift / radius), roll: Math.asin(roll / radius)
    };
  }

  // Project a point and the two tangent vectors of a circular band. The horizontal
  // vector shortens at the silhouette and reverses on the inside of the cylinder.
  function project(ring) {
    const { radius, pitch, roll, speed } = ring;
    const lean = Math.sin(pitch), rise = Math.cos(pitch);
    const cos = Math.cos(roll), sin = Math.sin(roll);
    const perspective = radius * rise / camera;
    const centre = radius * lean * perspective / (1 - perspective ** 2);
    for (const g of ring.glyphs) {
      const a = g.angle + elapsed * speed;
      const u = Math.sin(a), v = Math.cos(a);
      const depth = camera - radius * v * rise;
      const k = camera / depth;
      const x = radius * u * k, y = radius * v * lean * k;
      const tx = k * v - x * u * rise / depth;
      const ty = -k * u * lean - y * u * rise / depth;
      const vx = -x * lean / depth;
      const vy = k * rise - y * lean / depth;
      g.x = width / 2 + x * cos - (y - centre) * sin;
      g.y = height / 2 + x * sin + (y - centre) * cos;
      g.a = tx * cos - ty * sin;
      g.b = tx * sin + ty * cos;
      g.c = vx * cos - vy * sin;
      g.d = vx * sin + vy * cos;
      g.facing = (v * rise - radius / camera) * k;
      const shade = Math.round(a * colours.length / tau) % colours.length;
      g.ink = colours[shade < 0 ? shade + colours.length : shade];
    }
  }

  // The projected rim hides the type behind it, including the spaces between
  // letters. This keeps the two slanted bands legible where they cross.
  function clearBehind(ring) {
    const { radius, pitch, roll, size } = ring;
    const factor = 1 - (radius * Math.cos(pitch) / camera) ** 2;
    const from = pitch > 0 ? 0 : Math.PI;
    ctx.save();
    ctx.scale(resolution, resolution);
    ctx.beginPath();
    ctx.ellipse(width / 2, height / 2, radius / Math.sqrt(factor),
      radius * Math.abs(Math.sin(pitch)) / factor, roll, from, from + Math.PI);
    ctx.strokeStyle = 'white';
    ctx.lineWidth = size * 87 + 4;
    ctx.stroke();
    ctx.restore();
  }

  function paint(ring, front) {
    if (front) clearBehind(ring);
    ctx.save();
    const scale = resolution * ring.size;
    for (const g of ring.glyphs) {
      if ((g.facing > 0) !== front) continue;
      ctx.fillStyle = g.ink;
      ctx.setTransform(g.a * scale, g.b * scale, g.c * scale, g.d * scale,
        g.x * resolution, g.y * resolution);
      ctx.globalAlpha = Math.min(1, Math.abs(g.facing) * 2.8) * (front ? 1 : .34);
      if (g.char === '✦') {
        ctx.beginPath();
        ctx.moveTo(0, -24);
        ctx.quadraticCurveTo(4, -4, 23, 0);
        ctx.quadraticCurveTo(4, 4, 0, 24);
        ctx.quadraticCurveTo(-4, 4, -23, 0);
        ctx.quadraticCurveTo(-4, -4, 0, -24);
        ctx.fill();
      } else {
        ctx.fillText(g.char, 0, 33);
      }
    }
    ctx.restore();
  }

  function draw() {
    if (!rings.length) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    rings.forEach(project);
    paint(rings[0], false);
    paint(rings[1], false);
    paint(rings[1], true);
    paint(rings[0], true);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    resolution = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
    canvas.width = Math.round(width * resolution);
    canvas.height = Math.round(height * resolution);
    ctx.font = font;
    ctx.textAlign = 'center';
    const [topics, growth] = vocabulary(width);
    const radius = Math.min(width * .454, height * 2.59);
    const span = Math.min(height, radius * 1.56);
    camera = 6.5 * radius;
    rings = [
      band(topics, radius, span * .31, span * .115, -.105),
      band(growth, radius * .625, -span * .18, -span * .208, .146)
    ];
    draw();
  }

  function tick(time) {
    if (!last || time - last >= 1000 / 40 - 1) {
      if (last) elapsed += Math.min(time - last, 80) / 1000;
      last = time;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function update() {
    cancelAnimationFrame(frame);
    last = 0;
    control.setAttribute('aria-label', paused ? 'Resume rotating words' : 'Pause rotating words');
    if (visible && !paused && !document.hidden) frame = requestAnimationFrame(tick);
  }

  control.addEventListener('click', () => { paused = !paused; update(); });
  reduce.addEventListener('change', () => { paused = reduce.matches; update(); });
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  resize();
  update();
})();
