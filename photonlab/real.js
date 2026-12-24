(() => {
  'use strict';
  const study = window.PHOTON_REAL_STUDY;
  if (!study) return;
  const $ = id => document.getElementById(id);
  const scales = ['1×', '1/2', '1/4', '1/8'];
  const methods = {gray_world: 'Gray World', white_patch: 'White Patch', shades_of_gray: 'Shades of Gray'};
  const colors = {gray_world: '#257de0', white_patch: '#f47230', shades_of_gray: '#00b894'};
  const roles = {most_degraded: 'GOT WORSE', most_improved: 'IMPROVED MOST', median: 'TYPICAL'};
  const deg = v => `${Number(v).toFixed(2)}°`;
  const signed = v => Math.abs(v) < 0.005 ? '0.00°' : `${v > 0 ? '+' : ''}${deg(v)}`;
  let active = 0;

  function chart(errors) {
    const x = i => 44 + i * 142, y = v => 218 - v * 3.2;
    const grid = [0, 20, 40, 60].map(v => `<line x1="44" x2="470" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="36" y="${y(v) + 4}" text-anchor="end">${v}°</text>`).join('');
    const ticks = scales.map((s, i) => `<text x="${x(i)}" y="242" text-anchor="middle">${s}</text>`).join('');
    const lines = Object.keys(methods).map(m => `<polyline points="${errors[m].map((v, i) => `${x(i)},${y(v)}`).join(' ')}" fill="none" stroke="${colors[m]}" stroke-width="2"/>${errors[m].map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="${colors[m]}" stroke="#f5f3eb" stroke-width="2"/><circle cx="${x(i)}" cy="${y(v)}" r="14" fill="transparent"><title>${methods[m]}, ${scales[i]}: ${deg(v)}</title></circle>`).join('')}`).join('');
    const legend = Object.keys(methods).map(m => `<span><i style="background:${colors[m]}"></i>${methods[m]}</span>`).join('');
    return `<div class="chart-legend">${legend}</div><svg class="case-chart" viewBox="0 0 490 252" role="img" aria-label="Angular error at four scales. The table below lists every value.">${grid}${ticks}${lines}</svg>`;
  }
  function table(head, rows, name) {
    return `<div class="table-scroll" tabindex="0" role="region" aria-label="${name}"><table class="study-table"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((v, i) => i ? `<td>${v}</td>` : `<th scope="row">${v}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function renderCase() {
    $('case-tabs').innerHTML = study.cases.map((c, i) => `<button type="button" data-case="${i}" class="${i === active ? 'active' : ''}" aria-pressed="${i === active}"><b>${c.label}</b><span>${c.cause}</span></button>`).join('');
    const c = study.cases[active];
    $('case-body').innerHTML = `<div class="case-text"><span class="small-label">CASE ${c.label} / ${roles[c.role]} / ${c.sensor}</span><h3>${c.title}</h3><p>${c.scene}</p><h4>What the pixels show</h4><p>${c.observed}</p><h4>Likely explanation</h4><p>${c.explanation}</p></div><div class="case-data"><span class="small-label">ANGULAR ERROR BY SCALE</span>${chart(c.errors)}${table(['Method', ...scales], Object.keys(methods).map(m => [methods[m], ...c.errors[m].map(deg)]), `Case ${c.label} errors`)}</div>`;
  }
  $('case-tabs').addEventListener('click', e => {
    const button = e.target.closest('button[data-case]');
    if (!button) return;
    active = Number(button.dataset.case);
    renderCase();
    $('case-tabs').querySelector('.active').focus();
  });
  renderCase();

  $('control-table').innerHTML = table(['White Patch error', ...scales], [
    ['Channels aligned', ...study.control['0'].map(deg)],
    ['Green and blue one pixel lower', ...study.control['1'].map(deg)],
    ['The pilot photo', ...study.control_photo.map(deg)]
  ], 'Synthetic control and the photo it explains');

  const {paper, checkpoint} = study.official;
  $('paper-content').innerHTML = table(['Source', 'Photos', 'Mean error', 'Median error'], [
    ['Published, LEVI Table 1', 'Not stated', deg(paper.mean_deg), deg(paper.median_deg)],
    ['Public checkpoint, our run', checkpoint.images, deg(checkpoint.mean_deg), deg(checkpoint.median_deg)]
  ], 'RL-AWB comparison');

  const main = study.main;
  const head = ['Camera group', 'Method', 'Scale', 'Photos', 'Mean error', 'Change from 1×', '95% interval', 'Speedup'];
  const wp = main.per_image_change.white_patch;
  $('formal-state').textContent = main.run.toUpperCase();
  $('formal-intro').textContent = `${main.images} photos, ${main.rows.toLocaleString('en-US')} rows and ${main.failed_rows} failures. The ${main.excluded_images} pilot photos are excluded. Timing uses ${main.timing_images} photos on one Mac. At 1/8, White Patch gets better by over 0.5° in ${wp.better} photos and worse by over 0.5° in ${wp.worse}.`;
  $('formal-content').innerHTML = table(head, main.summary.filter(r => r.sensor !== 'ALL').map(r => [r.sensor, methods[r.method], r.scale === 1 ? '1×' : `1/${r.scale}`, r.n, deg(r.mean_deg), signed(r.delta_mean_deg), `${signed(r.delta_ci_low)} to ${signed(r.delta_ci_high)}`, `${r.median_speedup.toFixed(2)}×`]), 'Formal results');
  $('margin-intro').textContent = `In case B, the mask missed part of the color chart. We grew every mask by 3% of the photo width and measured 1× and 1/8 again. ${study.margin.images_with_maximum_in_margin} of ${study.margin.images} photos had a channel maximum in that border, on the chart or on the scene next to it. The averages barely move. This check was added after seeing the case.`;
  $('margin-table').innerHTML = table(['Camera group', 'Method', 'Scale', 'Released mask', 'Larger mask'], study.margin.summary.filter(r => r.method !== 'gray_world').map(r => [r.sensor, methods[r.method], r.scale === 1 ? '1×' : `1/${r.scale}`, deg(r.mean_deg), deg(r.margin_mean_deg)]), 'Mask check');
})();
