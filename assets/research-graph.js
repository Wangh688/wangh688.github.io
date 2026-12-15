(() => {
  'use strict';

  const svg = document.querySelector('.research-graph');
  if (!svg || !window.SITE_DATA?.researchInterests) return;
  const [vision, fusion, restoration, causal, counterfactual, foundation, representation, contrastive] =
    window.SITE_DATA.researchInterests.flatMap(row => row.split(',').map(label => label.trim()));

  // [Interest, x%, y%, label position, index of the connected parent].
  // The two branches meet below the name. Each extra topic needs just one line.
  const desktop = [
    [causal, 29, 78, 'bottom'],
    [counterfactual, 69, 78, 'bottom', 0],
    [fusion, 19, 53, 'left', 0],
    [vision, 9, 26, 'top', 2],
    [restoration, 30, 20, 'top', 2],
    [representation, 77, 53, 'right', 1],
    [foundation, 67, 20, 'top', 5],
    [contrastive, 90, 26, 'top', 5]
  ];
  const tablet = [
    [vision, 12, 28, 'top'],
    [restoration, 47, 19, 'top', 0],
    [fusion, 17, 76, 'bottom', 0],
    [causal, 48, 81, 'bottom', 2],
    [representation, 82, 75, 'bottom', 3],
    [foundation, 83, 22, 'top', 4]
  ];
  const mobile = [
    [causal, 20, 73, 'bottom'],
    [foundation, 80, 73, 'bottom', 0],
    [vision, 15, 25, 'top', 0],
    [fusion, 85, 25, 'top', 1]
  ];

  function add(parent, tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    parent.append(el);
    return el;
  }

  function draw() {
    const w = svg.clientWidth, h = svg.clientHeight;
    if (!w || !h) return;
    const layout = w >= 610 ? desktop : w >= 440 ? tablet : mobile;
    const small = layout === mobile;
    const size = small ? Math.min(13, w * .057) : Math.min(16, Math.max(12.5, w / 56));
    const layer = document.createDocumentFragment();
    const nameWidth = document.getElementById('display-name').getBoundingClientRect().width;
    const clearance = Math.max(6, (w - nameWidth) / 2 - 9);
    const nodes = layout.map(([label, x, y, side, parent]) => {
      let cx = w * x / 100;
      if (small) {
        const inset = Math.min(clearance, Math.min(cx, w - cx));
        cx = x < 50 ? inset : w - inset;
      }
      return {label, x:cx, y:h * y / 100, side, parent, links:[]};
    });
    for (const point of nodes) {
      if (point.parent == null) continue;
      const other = nodes[point.parent];
      const edge = add(layer, 'line', {x1:point.x, y1:point.y, x2:other.x, y2:other.y});
      other.links.push(edge);
      point.links.push(edge);
    }
    for (const {label, x, y, side, links} of nodes) {
      if (!label) continue;
      const group = add(layer, 'g', {class:'topic', transform:'translate('+x+' '+y+')'});
      const anchor = side === 'left' ? 'end' : side === 'right' ? 'start' : 'middle';
      const offset = small ? w * (x < w / 2 ? .25 : .75) - x
        : side === 'left' ? -11 : side === 'right' ? 11 : 0;
      const baseline = side === 'top' ? -10 : side === 'bottom' ? 8 + size * .75 : size * .33;
      add(group, 'circle', {r:small ? 3.2 : links.length > 2 ? 5.3 : 4});
      const text = add(group, 'text', {'font-size':size, 'text-anchor':anchor, y:baseline});
      const lines = small && side === 'bottom' && w < 345 ? label.split(/ (?=[^ ]+$)/) : [label];
      lines.forEach((part, i) => {
        add(text,'tspan',{x:offset,dy:i ? size * 1.02 : 0}).textContent = (i ? ' ' : '') + part;
      });
      group.addEventListener('pointerenter', () => links.forEach(line => line.classList.add('active')));
      group.addEventListener('pointerleave', () => links.forEach(line => line.classList.remove('active')));
    }
    svg.replaceChildren(layer);
  }
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(svg);
  else {
    window.addEventListener('resize', draw);
    draw();
  }
})();
