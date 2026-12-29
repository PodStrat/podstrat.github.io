'use strict';

// An isolated, fictional account. The example has no connection to a broker.
function positionReview({ label, onEdit, onOpen, onClose, reduced }) {
  const $ = selector => document.querySelector(selector);
  const sheet = $('.case');
  const panel = $('#view-review');
  const island = $('.rig .island');
  const slider = $('#weight');
  const reasons = [...document.querySelectorAll('[data-reason]')];
  const presets = [...document.querySelectorAll('[data-weight]')];
  const dollars = amount => '$' + Math.abs(amount).toLocaleString('en-US');
  const limit = 15;
  const max = Number(slider.max);
  const svg = $('.gauge svg');
  const ticks = [];
  const turn = pct => -90 + 180 * pct / max;
  for (let n = 0; n <= 2 * max; n++) {
    const tick = document.createElementNS(svg.namespaceURI, 'path');
    tick.setAttribute('d', n === 2 * limit ? 'M150 8v37' : n % 10 ? 'M150 17v18' : 'M150 14v22');
    tick.setAttribute('transform', 'rotate(' + turn(n / 2) + ' 150 154)');
    if (n === 2 * limit) tick.classList.add('marker');
    ticks.push(tick);
    svg.append(tick);
  }
  let reason = 'project';

  function explain(animate = false) {
    const project = reason === 'project';
    for (const button of reasons) button.setAttribute('aria-pressed', button.dataset.reason === reason);
    $('#reason-copy').textContent = project
      ? label('本季验收，按期回款', 'On-time sign-off and payment')
      : label('订阅续约率保持稳定', 'Stable subscription renewals');
    $('#source-reason').textContent = project
      ? label('旗舰项目能在本季验收，按期回款。', 'The flagship project will be accepted this quarter and paid on time.')
      : label('订阅续约率能保持稳定。', 'The subscription renewal rate will hold steady.');
    $('#meaning').textContent = project
      ? label('回款时间待确认', 'Payment date unconfirmed')
      : label('公告未披露续约率', 'Renewal rate not disclosed');
    $('#uncertain').textContent = project
      ? label('验收已推迟。回款是否顺延？', 'Sign-off has slipped. Will payment also be delayed?')
      : label('这份公告没有提到续约率。续约率是否仍然稳定？', 'The filing gives no renewal figures. Are renewals still stable?');
    sheet.dataset.reason = reason;
    if (animate && !reduced.matches) {
      for (const el of [$('#reason-copy'), $('#meaning')]) {
        el.animate([{ opacity: .1, translate: '0 20%' }, { opacity: 1, translate: '0 0' }],
          { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
      }
    }
  }

  // Same market_pullback_15 scenario as the product engine. $60k at beta 1,
  // DEMO at beta 1.6, and the remainder in cash. Only DEMO and cash change.
  function simulate(weight) {
    const marketLoss = pct => Math.round((60000 + pct * 1000 * 1.6) * .15);
    const loss = marketLoss(weight);
    const gap = weight - limit;
    const change = Math.abs(gap);
    const less = gap > 0;
    const amount = dollars(marketLoss(limit) - loss);
    const upside = dollars(change * 1000 * .20);
    const same = label('不变', 'No change');
    const down = !gap ? same : label((less ? '少亏 ' : '多亏 ') + amount,
      amount + (less ? ' less loss' : ' more loss'));
    const up = !gap ? same : label((less ? '少赚 ' : '多赚 ') + upside,
      upside + (less ? ' less gain' : ' more gain'));
    slider.value = weight;
    slider.style.setProperty('--progress', 100 * (weight - 1) / (max - 1) + '%');
    slider.setAttribute('aria-valuetext', weight + '%');
    $('.weights output').textContent = $('#current-weight').textContent = weight + '%';
    for (const button of presets) button.setAttribute('aria-pressed', Number(button.dataset.weight) === weight);
    sheet.toggleAttribute('data-breached', less);
    $('#limit-state').textContent = !gap ? label('正好达到上限', 'At my limit')
      : label((less ? '超出 ' : '低于上限 ') + change + ' 个百分点',
        change + (change === 1 ? ' pt' : ' pts') + (less ? ' over limit' : ' below limit'));
    ticks.forEach((tick, i) => {
      tick.classList.toggle('filled', i <= weight * 2);
      tick.classList.toggle('excess', i > limit * 2 && i <= weight * 2);
    });
    $('#weight-now').textContent = $('#scenario-now').textContent = label('当前 ', 'Now ') + weight + '%';
    $('#loss-now').textContent = dollars(loss);
    $('#model-loss').textContent = '−' + dollars(loss);
    $('#model-gain').textContent = '+' + dollars(weight * 1000 * .2);
    $('#model-cash').textContent = dollars((40 - weight) * 1000);
    $('#downside').textContent = $('#model-down').textContent = $('#compact-down').textContent = down;
    $('#upside').textContent = $('#model-up').textContent = $('#compact-up').textContent = up;
    sheet.dataset.change = $('.tradeoffs').dataset.change = Math.sign(gap);
  }

  function change(next, weight) {
    const changed = reason !== next;
    reason = next;
    explain(changed);
    simulate(weight);
  }
  function edit(next, weight = Number(slider.value)) {
    onEdit();
    change(next, weight);
  }
  $('#change-reason').onclick = () => edit(reason === 'project' ? 'renewal' : 'project');
  for (const b of reasons) b.onclick = () => edit(b.dataset.reason);
  for (const b of presets) b.onclick = () => edit(reason, Number(b.dataset.weight));
  slider.onpointerdown = onEdit;
  slider.oninput = () => { onEdit(); simulate(Number(slider.value)); };

  function bindDialog(selector, triggers) {
    const dialog = $(selector);
    for (const trigger of triggers) {
      $(trigger).onclick = () => {
        onOpen();
        dialog.showModal();
        dialog.scrollTop = 0;
      };
    }
    dialog.onclose = onClose;
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const { left, top, right, bottom } = dialog.getBoundingClientRect();
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
    });
  }
  bindDialog('#source', ['#filing']);
  bindDialog('#model', ['.losses', '.tradeoffs']);
  const steps = {
    project: ['project', 25],
    renewal: ['renewal', 25],
    light: ['renewal', 5],
    limit: ['renewal', 15],
    heavy: ['renewal', 25]
  };
  return {
    show: visible => { sheet.hidden = !visible; },
    expand: active => {
      if (active === (sheet.parentNode === panel)) return;
      if (active) panel.prepend(sheet);
      else island.before(sheet);
    },
    refresh: () => change(reason, Number(slider.value)),
    step: name => change(...steps[name])
  };
}
