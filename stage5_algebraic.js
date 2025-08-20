// Steps for algebraic derivation of projectile motion
const steps = [
    ["Step 1: Horizontal Motion", "x = v₀ · cos(θ) · t"],
    ["Step 2: Solving for Time", "t = x / (v₀ · cos(θ))"],
    ["Step 3: Vertical Motion", "y = v₀ · sin(θ) · t − (1/2) · g · t²"],
    ["Step 4: Substitute Time", "y = v₀ · sin(θ) · (x / (v₀ · cos(θ))) − (1/2) · g · (x / (v₀ · cos(θ)))²"],
    ["Step 5: Final Trajectory Equation", "y = x · tan(θ) − (g · x²) / (2 · v₀² · cos²(θ))"]
];

// DOM elements
const stepsOutput = document.getElementById("stepsOutput");
const slider = document.getElementById("stepSlider");

// Slider event listener
slider.addEventListener("input", function () {
    const value = parseInt(slider.value);
    stepsOutput.innerHTML = "";

    if (value >= 0) {
        for (let i = 0; i <= value; i++) {
            const [title, equation] = steps[i];
            const div = document.createElement("div");
            div.className = "step-box";

            if (i === 4) {
                div.innerHTML = `<b>${title}</b><br>
                                 <div class='final-equation'>${equation}</div>
                                 <br>This is the final trajectory equation.`;
            } else {
                div.innerHTML = `<b>${title}</b><br>${equation}`;
            }
            stepsOutput.appendChild(div);
        }
    }
});