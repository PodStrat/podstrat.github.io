// Match the CSS perspective of the glass. The side, buttons and antenna bands
// follow the same pivot, including in WebKit, which flattens nested 3D layers.
function deviceHousing(canvas) {
  const ctx = canvas.getContext('2d');
  const rad = Math.PI / 180;
  const depth = 44;
  const lens = 430 * 5.4;
  let last;

  function resize() {
    const density = Math.min(3, Math.max(1.75, devicePixelRatio));
    canvas.width = Math.round(canvas.clientWidth * density);
    canvas.height = Math.round(canvas.clientHeight * density);
    last = '';
  }

  function draw(yaw, pitch) {
    const key = [yaw, pitch].map(n => n.toFixed(2)).join();
    if (key === last) return;
    last = key;
    const cx = Math.cos(pitch * rad), sx = Math.sin(pitch * rad);
    const cy = Math.cos(yaw * rad), sy = Math.sin(yaw * rad);

    // In the device's local space, find where a ray to the eye meets the
    // glass at z=0. CSS projects the resulting plane and the screen together.
    const eyeX = -lens * sy, eyeY = lens * sx * cy, eyeZ = lens * cx * cy;
    const project = (x, y, z) => {
      const t = -z / (eyeZ - z);
      return [x + (eyeX - x) * t, y + (eyeY - y) * t];
    };
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(canvas.width / 510, canvas.height / 970);

    function shell(z, inset, finish) {
      const x = 215 - inset;
      const y = 451 - inset;
      const radius = 75 - inset;
      const point = (x, y) => project(x, y, z);
      const k = .625 * radius;
      ctx.beginPath();
      ctx.moveTo(...point(-x + radius, -y));
      for (const [i, j] of [[1, -1], [1, 1], [-1, 1], [-1, -1]]) {
        const across = i !== j;
        const edge = t => point((x - (across ? t : 0)) * i, (y - (across ? 0 : t)) * j);
        const next = t => point((x - (across ? 0 : t)) * i, (y - (across ? t : 0)) * j);
        ctx.lineTo(...edge(radius));
        ctx.bezierCurveTo(...edge(radius-k), ...next(radius-k), ...next(radius));
      }
      ctx.closePath();
      ctx.fillStyle = finish;
      ctx.fill();
    }
    const tint = (fade = 0) => {
      const grad = ctx.createLinearGradient(0, -466 + fade, 0, 468 + fade);
      for (const [at, color] of [
        [0,'#3c4040'], [.032,'#a7a9a7'], [.059,'#f2f3ef'], [.084,'#aeafaa'],
        [.119,'#444845'], [.146,'#777975'], [.234,'#babab6'], [.35,'#a7a7a2'],
        [.51,'#797a77'], [.76,'#bcbdb9'], [.87,'#e3e3dd'], [.905,'#878886'],
        [.938,'#525453'], [.965,'#e6e6e1'], [.986,'#828480'], [1,'#343434']
      ]) grad.addColorStop(at, color);
      return grad;
    };
    shell(-depth, 3, '#525452');
    shell(-depth + 2, 1, '#babbb6');
    shell(-depth + 4, 0, tint(pitch));
    shell(-depth + 8, 0, tint(pitch - 2));
    shell(-5, .15, '#dfe0de');
    shell(-3, .2, '#60615e');

    function detail(sign, start, end, z1, z2, x, fill, r) {
      const point = (z, y) => project(sign * x, y, z);
      ctx.beginPath();
      ctx.moveTo(...point(z1, start + r));
      ctx.quadraticCurveTo(...point(z1, start), ...point(z1 + r, start));
      ctx.lineTo(...point(z2 - r, start));
      ctx.quadraticCurveTo(...point(z2, start), ...point(z2, start + r));
      ctx.lineTo(...point(z2, end - r));
      ctx.quadraticCurveTo(...point(z2, end), ...point(z2 - r, end));
      ctx.lineTo(...point(z1 + r, end));
      ctx.quadraticCurveTo(...point(z1, end), ...point(z1, end - r));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    for (const sign of [-1, 1]) {
      for (const y of [-335, 332]) detail(sign, y, y + 6.5, -39, -2, 215, '#4e514f', 0);
      const buttons = sign < 0 ? [[-287,-243],[-212,-139],[-116,-43]] : [[-182,-86],[179,267]];
      for (const [top, bottom] of buttons) {
        detail(sign, top, bottom, -33, -11, 215, '#292b2b', 11);
        detail(sign, top + 1, bottom - 1, -32, -12, 218, '#878781', 10);
        const gradient = ctx.createLinearGradient(...project(sign * 219, top, -33), ...project(sign * 219, top, -11));
        gradient.addColorStop(0, '#555651');
        gradient.addColorStop(.22, '#ebece7');
        gradient.addColorStop(.62, '#b3b5b0');
        gradient.addColorStop(1, '#646666');
        detail(sign, top + 2, bottom - 2, -31, -13, 219, gradient, 9);
      }
    }
  }
  return { draw, resize };
}
