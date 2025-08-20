// ===== Summary.js =====

// Select DOM elements
const canvas = document.getElementById("summaryCanvas");
const ctx = canvas.getContext("2d");
const v0Slider = document.getElementById("v0Slider");
const angleSlider = document.getElementById("angleSlider");
const v0Val = document.getElementById("v0Val");
const angleVal = document.getElementById("angleVal");
const playPauseBtn = document.getElementById("playPauseBtn");

let v0 = parseFloat(v0Slider.value);
let theta = parseFloat(angleSlider.value) * Math.PI / 180;
let g = 9.8;

let isPlaying = false;
let time = 0;
let dt = 0.05;

// Event listeners for sliders
v0Slider.addEventListener("input", () => {
    v0 = parseFloat(v0Slider.value);
    v0Val.textContent = v0;
    resetAnimation();
});

angleSlider.addEventListener("input", () => {
    theta = parseFloat(angleSlider.value) * Math.PI / 180;
    angleVal.textContent = angleSlider.value;
    resetAnimation();
});

// Play/Pause functionality
playPauseBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    playPauseBtn.textContent = isPlaying ? "Pause" : "Play";
});

// Reset animation
function resetAnimation() {
    time = 0;
    drawScene();
}

// Draw trajectory and current projectile position
function drawScene() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Axes
    ctx.beginPath();
    ctx.moveTo(50, canvas.height - 50);
    ctx.lineTo(canvas.width - 20, canvas.height - 50); // X-axis
    ctx.moveTo(50, canvas.height - 50);
    ctx.lineTo(50, 20); // Y-axis
    ctx.strokeStyle = "black";
    ctx.stroke();

    // Trajectory
    ctx.beginPath();
    ctx.strokeStyle = "#0077b6";
    ctx.lineWidth = 2;
    for (let t = 0; t <= (2 * v0 * Math.sin(theta)) / g; t += 0.05) {
        let x = v0 * Math.cos(theta) * t;
        let y = v0 * Math.sin(theta) * t - 0.5 * g * t * t;
        let px = 50 + x * 10;
        let py = canvas.height - 50 - y * 10;
        if (t === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Projectile current position
    let xCurr = v0 * Math.cos(theta) * time;
    let yCurr = v0 * Math.sin(theta) * time - 0.5 * g * time * time;
    let pxCurr = 50 + xCurr * 10;
    let pyCurr = canvas.height - 50 - yCurr * 10;

    ctx.beginPath();
    ctx.arc(pxCurr, pyCurr, 6, 0, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();

    // Labels
    ctx.fillStyle = "black";
    ctx.font = "14px Segoe UI";
    ctx.fillText(`v₀ = ${v0} m/s`, 60, 30);
    ctx.fillText(`θ = ${(theta * 180 / Math.PI).toFixed(0)}°`, 180, 30);
    ctx.fillText(`t = ${time.toFixed(2)} s`, 280, 30);
}

// Animation loop
function animate() {
    if (isPlaying) {
        time += dt;
        let t_flight = (2 * v0 * Math.sin(theta)) / g;
        if (time > t_flight) {
            time = t_flight;
            isPlaying = false;
            playPauseBtn.textContent = "Play";
        }
    }
    drawScene();
    requestAnimationFrame(animate);
}

// Initial draw
drawScene();
animate();