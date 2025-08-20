window.onload = function() {
    const canvas = document.getElementById('discretisationCanvas');
    const ctx = canvas.getContext('2d');

    const velocitySlider = document.getElementById('velocitySlider');
    const angleSlider = document.getElementById('angleSlider');
    const intervalSlider = document.getElementById('intervalSlider');

    const velocityVal = document.getElementById('velocityVal');
    const angleVal = document.getElementById('angleVal');
    const intervalVal = document.getElementById('intervalVal');

    let g = 9.8;

    function drawTrajectory() {
        let v0 = parseFloat(velocitySlider.value);
        let theta = parseFloat(angleSlider.value) * Math.PI / 180;
        let intervals = parseInt(intervalSlider.value);

        velocityVal.textContent = v0;
        angleVal.textContent = Math.round(theta * 180 / Math.PI);
        intervalVal.textContent = intervals;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw axes
        ctx.beginPath();
        ctx.moveTo(50, 320);
        ctx.lineTo(480, 320);
        ctx.moveTo(50, 320);
        ctx.lineTo(50, 20);
        ctx.strokeStyle = "#000";
        ctx.stroke();

        // Calculate time of flight
        let t_flight = (2 * v0 * Math.sin(theta)) / g;
        let dt = t_flight / intervals;

        // Compute and draw discretised points
        ctx.beginPath();
        ctx.strokeStyle = "#0077b6";
        ctx.lineWidth = 2;

        for (let i = 0; i <= intervals; i++) {
            let t = dt * i;
            let x = v0 * Math.cos(theta) * t;
            let y = v0 * Math.sin(theta) * t - 0.5 * g * t * t;

            let scaleX = 8;
            let scaleY = 8;
            let canvasX = 50 + x * scaleX;
            let canvasY = 320 - y * scaleY;

            if (i === 0) {
                ctx.moveTo(canvasX, canvasY);
            } else {
                ctx.lineTo(canvasX, canvasY);
            }

            // Draw points
            ctx.fillStyle = "red";
            ctx.beginPath();
            ctx.arc(canvasX, canvasY, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.stroke();
    }

    // Event listeners
    velocitySlider.addEventListener('input', drawTrajectory);
    angleSlider.addEventListener('input', drawTrajectory);
    intervalSlider.addEventListener('input', drawTrajectory);

    drawTrajectory(); // Initial draw
};