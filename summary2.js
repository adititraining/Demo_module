// summary.js (updated) - drop into your project, loaded after the HTML elements
document.addEventListener('DOMContentLoaded', () => {

  // --- stage/navigation state ---
  let currentStage = 0;
  const stages = Array.from(document.querySelectorAll('.summary-stage'));

  function showStage(index) {
    index = Math.max(0, Math.min(index, stages.length - 1));
    stages.forEach((s, i) => s.classList.toggle('active', i === index));
    currentStage = index;
    drawStage(index); // draw anything needed for this stage
  }

  // expose for inline nav links <a onclick="goToStage(2)">
  window.goToStage = function(index) { showStage(index); };

  // Next / Prev handlers (guard existence)
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  if (nextBtn) nextBtn.addEventListener('click', () => { if (currentStage < stages.length - 1) showStage(currentStage + 1); });
  if (prevBtn) prevBtn.addEventListener('click', () => { if (currentStage > 0) showStage(currentStage - 1); });

  // ----------------------------
  // Stage-specific draw functions
  // ----------------------------

  // -- Stage 2: Idealisation --
  const idealCanvas = document.getElementById('idealCanvas');
  const idealCtx = idealCanvas ? idealCanvas.getContext('2d') : null;
  const idealSlider = document.getElementById('idealAngleSlider');
  const idealVal = document.getElementById('idealAngleVal');

  function drawIdealisation() {
    if (!idealCtx || !idealSlider) return;
    const angle = parseFloat(idealSlider.value);
    if (idealVal) idealVal.textContent = angle;
    idealCtx.clearRect(0, 0, idealCanvas.width, idealCanvas.height);

    // ground
    idealCtx.beginPath();
    idealCtx.moveTo(20, 280);
    idealCtx.lineTo(idealCanvas.width - 20, 280);
    idealCtx.strokeStyle = '#000';
    idealCtx.stroke();

    // simple illustrative parabola scaled to canvas
    const rad = angle * Math.PI / 180;
    idealCtx.beginPath();
    idealCtx.moveTo(20, 280);
    for (let x = 0; x <= idealCanvas.width - 40; x += 4) {
      const t = x / (idealCanvas.width - 40) * 2.0; // pseudo time for animation shape
      const y = -Math.tan(rad) * t * 40 + (t * t) * 20;
      idealCtx.lineTo(20 + x, 280 + y);
    }
    idealCtx.strokeStyle = 'blue';
    idealCtx.lineWidth = 2;
    idealCtx.stroke();
  }
  if (idealSlider) idealSlider.addEventListener('input', drawIdealisation);

  // -- Stage 3: Discretisation --
  const discCanvas = document.getElementById('discCanvas');
  const discCtx = discCanvas ? discCanvas.getContext('2d') : null;
  const intervalSlider = document.getElementById('intervalSlider');
  const intervalVal = document.getElementById('intervalVal');

  function drawDiscretisation() {
    if (!discCtx || !intervalSlider) return;
    const intervals = parseInt(intervalSlider.value, 10);
    if (intervalVal) intervalVal.textContent = intervals;
    discCtx.clearRect(0, 0, discCanvas.width, discCanvas.height);

    // ground line
    discCtx.beginPath();
    discCtx.moveTo(20, 280);
    discCtx.lineTo(discCanvas.width - 20, 280);
    discCtx.strokeStyle = '#000';
    discCtx.stroke();

    // plot discrete points along a sine-shaped arc (illustrative)
    for (let i = 0; i <= intervals; i++) {
      const x = 20 + (i / intervals) * (discCanvas.width - 40);
      const y = 280 - Math.sin((i / intervals) * Math.PI) * 120;
      discCtx.beginPath();
      discCtx.arc(x, y, 3, 0, Math.PI * 2);
      discCtx.fillStyle = 'red';
      discCtx.fill();
    }
  }
  if (intervalSlider) intervalSlider.addEventListener('input', drawDiscretisation);

  // -- Stage 4: Geometric --
  const geomCanvas = document.getElementById('geomCanvas');
  const geomCtx = geomCanvas ? geomCanvas.getContext('2d') : null;
  const geomTimeSlider = document.getElementById('geomTimeSlider');
  const geomTimeVal = document.getElementById('geomTimeVal');
  const G = 9.8;

  function drawGeometric() {
    if (!geomCtx || !geomTimeSlider) return;
    const t = parseFloat(geomTimeSlider.value);
    if (geomTimeVal) geomTimeVal.textContent = t.toFixed(2);
    geomCtx.clearRect(0, 0, geomCanvas.width, geomCanvas.height);

    // axes
    geomCtx.beginPath();
    geomCtx.moveTo(50, geomCanvas.height - 50);
    geomCtx.lineTo(geomCanvas.width - 50, geomCanvas.height - 50);
    geomCtx.moveTo(50, geomCanvas.height - 50);
    geomCtx.lineTo(50, 50);
    geomCtx.strokeStyle = '#000';
    geomCtx.stroke();

    // kinematics (illustrative constants)
    const v0 = 25;
    const theta = 45 * Math.PI / 180;
    const x = v0 * Math.cos(theta) * t;
    const y = v0 * Math.sin(theta) * t - 0.5 * G * t * t;
    const vx = v0 * Math.cos(theta);
    const vy = v0 * Math.sin(theta) - G * t;

    const scaleX = 12; // px per meter
    const scaleY = 12;

    const px = 50 + x * scaleX;
    const py = (geomCanvas.height - 50) - y * scaleY;

    // mass point
    geomCtx.fillStyle = 'red';
    geomCtx.beginPath();
    geomCtx.arc(px, py, 6, 0, Math.PI * 2);
    geomCtx.fill();
    geomCtx.fillStyle = '#000';
    geomCtx.fillText('m', px + 10, py - 10);

    // velocity vector (blue)
    geomCtx.strokeStyle = 'blue';
    geomCtx.beginPath();
    geomCtx.moveTo(px, py);
    geomCtx.lineTo(px + vx * 1.2, py - vy * 1.2);
    geomCtx.stroke();

    // gravity vector (green)
    geomCtx.strokeStyle = 'green';
    geomCtx.beginPath();
    geomCtx.moveTo(px, py);
    geomCtx.lineTo(px, py + 40);
    geomCtx.stroke();
  }
  if (geomTimeSlider) geomTimeSlider.addEventListener('input', drawGeometric);

  // -- Stage 5: Algebraic (new) --
  const algCanvas = document.getElementById('algCanvas');
  const algCtx = algCanvas ? algCanvas.getContext('2d') : null;
  const algV0 = document.getElementById('algV0');
  const algTheta = document.getElementById('algTheta');
  const algX = document.getElementById('algX');

  const algV0Val = document.getElementById('algV0Val');
  const algThetaVal = document.getElementById('algThetaVal');
  const algXVal = document.getElementById('algXVal');

  const algV0Read = document.getElementById('algV0Read');
  const algThetaRead = document.getElementById('algThetaRead');
  const algXRead = document.getElementById('algXRead');
  const algYRead = document.getElementById('algYRead');

  const algPlayBtn = document.getElementById('algPlaySteps');
  const algStepEls = Array.from(document.querySelectorAll('#algStepsList .alg-step'));

  const gConst = 9.8;

  function toRad(d) { return d * Math.PI / 180; }

  function safeTrajectoryY(x, v0, theta) {
    const cos = Math.cos(theta);
    if (Math.abs(cos) < 1e-6) return NaN;
    return x * Math.tan(theta) - (gConst * x * x) / (2 * v0 * v0 * cos * cos);
  }

  function drawAlgebraic() {
    if (!algCtx || !algV0 || !algTheta || !algX) return;

    const v0 = parseFloat(algV0.value);
    const theta = toRad(parseFloat(algTheta.value));
    const xp = parseFloat(algX.value);

    if (algV0Val) algV0Val.textContent = v0;
    if (algThetaVal) algThetaVal.textContent = Math.round(parseFloat(algTheta.value));
    if (algXVal) algXVal.textContent = xp;
    if (algV0Read) algV0Read.textContent = v0;
    if (algThetaRead) algThetaRead.textContent = Math.round(parseFloat(algTheta.value));
    if (algXRead) algXRead.textContent = xp;

    // compute y at probe
    const yp = safeTrajectoryY(xp, v0, theta);
    if (algYRead) algYRead.textContent = isFinite(yp) ? yp.toFixed(2) : '—';

    // Canvas drawing: set plot area and scaling so curve fits
    algCtx.clearRect(0, 0, algCanvas.width, algCanvas.height);
    const W = algCanvas.width, H = algCanvas.height;
    const left = 60, right = W - 20, top = 20, bottom = H - 40;
    // compute characteristic extents
    let R = (v0 * v0 * Math.sin(2 * theta)) / gConst;
    if (!isFinite(R) || R <= 0) R = Math.max(20, xp * 1.2);
    const apexY = (v0 * Math.sin(theta))**2 / (2 * gConst);
    const Xmax = Math.max(R * 1.05, xp * 1.2, 10);
    const Ymax = Math.max(apexY * 1.2, 5);

    const sx = (right - left) / Xmax;
    const sy = (bottom - top) / Ymax;

    // axes
    algCtx.strokeStyle = '#222';
    algCtx.beginPath();
    algCtx.moveTo(left, bottom); algCtx.lineTo(right, bottom);
    algCtx.moveTo(left, bottom); algCtx.lineTo(left, top);
    algCtx.stroke();

    algCtx.font = '12px Segoe UI';
    algCtx.fillStyle = '#222';
    algCtx.fillText('x (m)', right - 30, bottom + 18);
    algCtx.fillText('y (m)', left - 28, top + 10);

    // trajectory curve
    algCtx.strokeStyle = '#2a4d69';
    algCtx.lineWidth = 2;
    algCtx.beginPath();
    const steps = 300;
    for (let i = 0; i <= steps; i++) {
      const xm = (i / steps) * Xmax;
      const yv = safeTrajectoryY(xm, v0, theta);
      // clamp yv for plotting if NaN or very large
      const yc = isFinite(yv) ? Math.max(-Ymax * 0.2, Math.min(yv, Ymax)) : -Ymax * 0.2;
      const px = left + xm * sx;
      const py = bottom - yc * sy;
      if (i === 0) algCtx.moveTo(px, py); else algCtx.lineTo(px, py);
    }
    algCtx.stroke();

    // probe marker
    const yp_clamped = isFinite(yp) ? yp : 0;
    const ppx = left + xp * sx;
    const ppy = bottom - yp_clamped * sy;
    algCtx.setLineDash([4, 4]);
    algCtx.strokeStyle = '#999';
    algCtx.beginPath(); algCtx.moveTo(ppx, bottom); algCtx.lineTo(ppx, top); algCtx.stroke();
    algCtx.beginPath(); algCtx.moveTo(left, ppy); algCtx.lineTo(right, ppy); algCtx.stroke();
    algCtx.setLineDash([]);

    algCtx.fillStyle = '#e67e22';
    algCtx.beginPath(); algCtx.arc(ppx, ppy, 5, 0, Math.PI * 2); algCtx.fill();
    algCtx.fillStyle = '#000';
    if (isFinite(yp)) algCtx.fillText(`(x=${xp.toFixed(0)} m, y=${yp.toFixed(2)} m)`, ppx + 8, ppy - 8);
  }

  // connect algebraic sliders
  if (algV0) algV0.addEventListener('input', drawAlgebraic);
  if (algTheta) algTheta.addEventListener('input', drawAlgebraic);
  if (algX) algX.addEventListener('input', drawAlgebraic);

  // Play derivation steps with small pause; disable while playing
  let algPlaying = false;
  async function playAlgSteps() {
    if (!algStepEls.length || !algPlayBtn) return;
    // hide all first
    algStepEls.forEach(s => s.style.display = 'none');
    algPlaying = true;
    algPlayBtn.disabled = true;
    for (let i = 0; i < algStepEls.length; i++) {
      algStepEls[i].style.display = 'list-item';
      // small pause
      await new Promise(r => setTimeout(r, 600));
    }
    algPlayBtn.disabled = false;
    algPlaying = false;
  }
  if (algPlayBtn) algPlayBtn.addEventListener('click', playAlgSteps);

  // Draw stage dispatcher: call the appropriate draw routine when stage becomes active
  function drawStage(i) {
    // call draw functions only when their elements exist
    if (i === 1) drawIdealisation();
    if (i === 2) drawDiscretisation();
    if (i === 3) drawGeometric();
    if (i === 4) drawAlgebraic();
  }

  // Ensure initial drawing (for any canvases present)
  drawIdealisation();
  drawDiscretisation();
  drawGeometric();
  drawAlgebraic();

  // Make sure the initial visible stage is set (if HTML marks some active, we want the index)
  // If your first .summary-stage has class 'active', find that index
  const initialIndex = stages.findIndex(s => s.classList.contains('active'));
  if (initialIndex >= 0) showStage(initialIndex); else showStage(0);
const derivationSteps = [
  "We start with equations of motion:  y = v₀ sinθ · t − ½ g t²",
  "From x = v₀ cosθ · t  ⇒  t = x / (v₀ cosθ)",
  "Substitute into y equation:  y = v₀ sinθ (x / (v₀ cosθ)) − ½ g (x / (v₀ cosθ))²",
  "Simplify:  y = x tanθ − (g x²) / (2 v₀² cos²θ)"
];

let stepIndex = 0;
document.getElementById("playDerivationBtn").addEventListener("click", () => {
  if (stepIndex < derivationSteps.length) {
    document.getElementById("derivationOutput").innerHTML = derivationSteps[stepIndex];
    MathJax.typeset(); // Re-render LaTeX
    stepIndex++;
  } else {
    stepIndex = 0; // restart
  }
});
