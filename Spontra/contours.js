// Two thin families of curves echo the contours on the PodStrat home page.
// Rasterize once per viewport or appearance, then move the surface as one layer.
function drawContours(canvas, w, h, dark, portrait) {
  if (!w || !h) return;
  const dpr = Math.min(3, Math.max(2, devicePixelRatio), 5200 / w, 5200 / h);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr * w, 0, 0, dpr * h, 0, 0);
  const { sin, cos } = Math;
  const silver = dark ? '187,225,217' : '52,85,80';
  const deep = dark ? '85,214,197' : '18,85,80';
  const sea = dark ? '83,222,193' : '0,138,115';
  const gradient = ctx.createLinearGradient(0, 0, 1, 0);
  function stop(at, ink, alpha) {
    gradient.addColorStop(at, 'rgba(' + ink + ',' + alpha + ')');
  }
  stop(0, silver, .26);
  stop(.16, deep, .34);
  stop(.33, silver, .1);
  stop(.56, sea, .47);
  stop(.83, sea, .45);
  stop(1, deep, .27);
  ctx.strokeStyle = gradient;

  function band(count, opacity, draw) {
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      ctx.globalAlpha = opacity * Math.pow(sin(t * 3.07 + .04), .55);
      ctx.lineWidth = 69 / (count * h);
      ctx.beginPath();
      draw(t);
      ctx.stroke();
    }
  }
  if (portrait) {
    band(58, .88, t => {
      ctx.moveTo(-.18, .36 + .51 * t);
      ctx.bezierCurveTo(.18, .84 - .3 * t, .53, .7 - .16 * t, 1.13, .31 + .28 * t);
    });
    band(52, .45, t => {
      ctx.moveTo(-.19, .52 + .35 * t);
      ctx.bezierCurveTo(.3, .78 - .28 * t, .7, .9 - .55 * t, 1.23, .42 - .06 * t);
    });
    return;
  }
  band(75, .88, t => {
    ctx.moveTo(-.06, .75 + .29 * t);
    ctx.bezierCurveTo(.2, .91 - .44 * t, .34, .64 + .56 * t, .65, .56 - .15 * t);
    ctx.bezierCurveTo(.78, .56 - .53 * t, .883, .22 + .17 * t + .16 * cos(t * 4.4), 1.08, .64 - .24 * t);
  });
  band(85, .43, t => {
    ctx.moveTo(-.1, .62 + .38 * t);
    ctx.bezierCurveTo(.11 - .037 * t, .87 - .25 * t + .123 * sin(t * 3.5),
      .34 + .17 * t, .64 + .55 * t, .665, .505 - .08 * t + .083 * sin(t * 5 + .8));
    ctx.bezierCurveTo(.865, .07 + .53 * t + .127 * sin(t * 5 + .14),
      .77 + .22 * t, .67 - .66 * t, 1.1, .275 + .24 * t);
  });
}
