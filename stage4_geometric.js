const canvas = document.getElementById('geomCanvas');
const ctx = canvas.getContext('2d');

const v0Slider = document.getElementById('v0Slider');
const angleSlider = document.getElementById('angleSlider');
const timeSlider = document.getElementById('timeSlider');

const v0Val = document.getElementById('v0Val');
const angleVal = document.getElementById('angleVal');
const timeVal = document.getElementById('timeVal');

const g = 9.8;

function drawGeometric() {
    let v0 = parseFloat(v0Slider.value);
    let thetaDeg = parseFloat(angleSlider.value);
    let theta = thetaDeg * Math.PI / 180;
    let t = parseFloat(timeSlider.value);

    v0Val.textContent = v0;
    angleVal.textContent = thetaDeg;
    timeVal.textContent = t;

    let x = v0 * Math.cos(theta) * t;
    let y = v0 * Math.sin(theta) * t - 0.5 * g * t * t;
    let vx = v0 * Math.cos(theta);
    let vy = v0 * Math.sin(theta) - g * t;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Axes
    ctx.beginPath();
    ctx.moveTo(50, 350);
    ctx.lineTo(450, 350);
    ctx.moveTo(50, 350);
    ctx.lineTo(50, 50);
    ctx.strokeStyle = "#000";
    ctx.stroke();

    // Scale factors
    let scaleX = 20;
    let scaleY = 20;

    let px = 50 + x * scaleX;
    let py = 350 - y * scaleY;

    // Mass point
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText("mass point (m)", px + 10, py - 10);

    // Velocity vector (blue)
    ctx.strokeStyle = "blue";
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + vx * 0.6, py - vy * 0.6);
    ctx.stroke();
    ctx.fillStyle = "blue";
    ctx.fillText("v", px + vx * 0.6 + 5, py - vy * 0.6);

    // Gravity vector (green)
    ctx.strokeStyle = "green";
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py + 40);
    ctx.stroke();
    ctx.fillStyle = "green";
    ctx.fillText("mg", px + 5, py + 45);

    ctx.fillStyle = "black";
    ctx.font = "14px Segoe UI";
    ctx.fillText(`v₀ = ${v0} m/s`, 60, 30);
    ctx.fillText(`θ = ${thetaDeg}°`, 200, 30);
    ctx.fillText(`t = ${t} s`, 300, 30);
}

v0Slider.addEventListener('input', drawGeometric);
angleSlider.addEventListener('input', drawGeometric);
timeSlider.addEventListener('input', drawGeometric);

drawGeometric();