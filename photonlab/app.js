(() => {
  'use strict';
  const data = window.PHOTONLAB_DATA;
  const sceneInfo = {
    neutral_gray: ['Neutral gray', 'A neutral surface gives all three estimators a favorable reference.'],
    balanced_blocks: ['Balanced blocks', 'Equal color contributions make this scene balanced overall.'],
    dominant_color: ['Dominant color', 'A large region of one color can pull the average away from the true light.'],
    bright_spot: ['Bright spot', 'A small, bright region can have a large influence on highlight-based estimates.'],
    masked_card: ['Masked color card', 'An extremely bright card is excluded from the valid pixels used for estimation.'],
    odd_dimensions: ['Odd dimensions', 'An odd-sized image checks behavior on dimensions that do not divide evenly.']
  };
  const methods = {gray_world:'Gray World',white_patch:'White Patch',shades_of_gray:'Shades of Gray'};
  const $ = id => document.getElementById(id);
  let sceneIndex = 0, method = 'gray_world', scale = 1;
  const sweep = window.PHOTON_SWEEP_DATA;
  function formatVector(v) { return v.map(x => Number(x).toFixed(3)).join(' / '); }
  function render() {
    const scene = data.scenes[sceneIndex], result = scene.methods[method];
    const measured = sweep && sweep.results.find(r => r.image_id === scene.id && r.method === method && Number(r.scale) === scale && r.status === 'ok');
    const baseline = sweep && sweep.results.find(r => r.image_id === scene.id && r.method === method && Number(r.scale) === 1 && r.status === 'ok');
    $('scenes').innerHTML = data.scenes.map((s, i) => `<button type="button" class="${i === sceneIndex ? 'active' : ''}" aria-pressed="${i === sceneIndex}" data-scene="${i}"><span class="num">${String(i + 1).padStart(2,'0')}</span>${sceneInfo[s.id][0]}<span class="arrow">↗</span></button>`).join('');
    $('methods-control').innerHTML = Object.entries(methods).map(([id, name]) => `<button type="button" class="${id === method ? 'active' : ''}" aria-pressed="${id === method}" data-method="${id}">${name}</button>`).join('');
    $('scale-control').innerHTML = [1,2,4,8].map(n => `<button type="button" class="${n === scale ? 'active' : ''}" aria-pressed="${n === scale}" data-scale="${n}">${n === 1 ? '1×' : '1/' + n}</button>`).join('');
    $('scene-count').textContent = `${String(sceneIndex + 1).padStart(2,'0')} / ${String(data.scenes.length).padStart(2,'0')}`;
    $('viewer-index').textContent = `FIG. ${String(sceneIndex + 1).padStart(2,'0')} / ${String(data.scenes.length).padStart(2,'0')}`;
    $('scene-title').textContent = sceneInfo[scene.id][0];
    $('scene-description').textContent = sceneInfo[scene.id][1];
    $('result-method').textContent = methods[method];
    $('before-img').src = `assets/previews/${scene.id}-${scale}-original.png`;
    $('after-img').src = `assets/previews/${scene.id}-${scale}-${method}.png`;
    $('error').textContent = measured ? `${Number(measured.error_deg).toFixed(2)}°` : '—';
    $('prediction').textContent = measured ? formatVector([measured.pred_r, measured.pred_g, measured.pred_b]) : '—';
    const delta = measured && baseline ? measured.error_deg - baseline.error_deg : null;
    $('delta').textContent = delta === null ? 'NO MEASUREMENT' : `Δ VS 1×  ${delta >= 0 ? '+' : ''}${delta.toFixed(2)}°`;
    const norm = Math.hypot(...scene.gt);
    $('ground-truth').textContent = `KNOWN DIRECTION  ${formatVector(scene.gt.map(v => v / norm))}`;
  }
  if (data && data.scenes && data.scenes.length) {
    $('scenes').addEventListener('click', e => { const button = e.target.closest('button[data-scene]'); if (button) {sceneIndex = Number(button.dataset.scene); render();} });
    $('methods-control').addEventListener('click', e => { const button = e.target.closest('button[data-method]'); if (button) {method = button.dataset.method; render();} });
    $('scale-control').addEventListener('click', e => { const button = e.target.closest('button[data-scale]'); if (button) {scale = Number(button.dataset.scale); render();} });
    $('divider').addEventListener('input', e => { const value = Number(e.target.value); $('before-layer').style.clipPath = `inset(0 ${100-value}% 0 0)`; $('compare-line').style.left = `${value}%`; });
    render();
  } else {
    $('scene-description').textContent = 'Experiment data is unavailable. Generate the demo and copy its data and images into web/assets.';
  }
  if (sweep && sweep.summary && sweep.summary.length) {
    const rows = sweep.summary;
    const names = {gray_world:'Gray World',white_patch:'White Patch',shades_of_gray:'Shades of Gray'};
    $('sweep-content').innerHTML = `<div class="sweep-grid"><div><span class="small-label">SYNTHETIC SCALE EXPERIMENT</span><h3>A baseline, not a verdict.</h3><p>Six generated scenes × three methods × four scales. Mean error and median end-to-end speedup are computed from this synthetic run.</p><p>Timing is machine-specific and exploratory. Each ratio compares the same scene and method to its 1× pipeline time; it is not a real-camera benchmark.</p></div><div><table class="sweep-table"><thead><tr><th>METHOD</th><th>SCALE</th><th>MEAN ERROR</th><th>MEDIAN SPEEDUP</th></tr></thead><tbody>${rows.map(r => `<tr><td>${names[r.method] || r.method}</td><td>${Number(r.scale) === 1 ? '1×' : '1/' + r.scale}</td><td>${Number(r.mean_deg).toFixed(2)}°</td><td>${Number(r.median_speedup).toFixed(2)}×</td></tr>`).join('')}</tbody></table></div></div>`;
  } else {
    $('sweep-content').innerHTML = '<p>Controlled scale experiment data is not available in this copy. See the project artifacts for generated results.</p>';
  }
  const real = window.PHOTON_REAL_AGGREGATE;
  if (real && Array.isArray(real.rows) && real.rows.length) {
    let realScale = 1;
    const renderReal = () => {
      $('real-label').textContent = real.label;
      $('real-counts').textContent = real.rows.filter(r => Number(r.scale) === 1 && r.method === 'gray_world').map(r => `${r.sensor}: ${r.n} valid images`).join(' · ');
      $('real-scales').innerHTML = [1,2,4,8].map(n => `<button type="button" class="${n === realScale ? 'active' : ''}" aria-pressed="${n === realScale}" data-real-scale="${n}">${n === 1 ? '1×' : '1/' + n}</button>`).join('');
      const rows = real.rows.filter(r => Number(r.scale) === realScale);
      const displayName = {gray_world:'Gray World',white_patch:'White Patch',shades_of_gray:'Shades of Gray'};
      $('real-content').innerHTML = `<table class="real-table"><thead><tr><th>SENSOR</th><th>METHOD</th><th>VALID N</th><th>FAILURES</th><th>MEAN ERROR</th><th>MEDIAN ERROR</th><th>PAIRED N</th><th>PAIRED Δ MEAN</th><th>MEDIAN SPEEDUP</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.sensor}</td><td>${displayName[r.method]}</td><td>${r.n}</td><td>${r.failures}</td><td>${Number(r.mean_error_deg).toFixed(2)}°</td><td>${Number(r.median_error_deg).toFixed(2)}°</td><td>${r.paired_n === null ? '—' : r.paired_n}</td><td>${r.paired_delta_mean_deg === null ? '—' : `${r.paired_delta_mean_deg >= 0 ? '+' : ''}${Number(r.paired_delta_mean_deg).toFixed(2)}°`}</td><td>${r.median_speedup == null ? '—' : `${Number(r.median_speedup).toFixed(2)}×`}</td></tr>`).join('')}</tbody></table>`;
    };
    $('real-scales').addEventListener('click', e => { const button = e.target.closest('button[data-real-scale]'); if (button) {realScale = Number(button.dataset.realScale); renderReal();} });
    renderReal();
  }
})();
