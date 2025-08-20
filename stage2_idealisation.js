/* Stage 2 - Idealisation */

// Slider interaction
d3.select("#slider-2").on("input", function () {
    let i = parseInt(d3.select(this).property("value"));

    // Example animation logic for Stage 2
    let opacityMain = (100 - 2 * i) / 100;
    let opacitySecondary = (i * 2) / 100;

    d3.select("#ideal-object")
        .attr("opacity", opacityMain);

    d3.select("#real-world-elements")
        .attr("opacity", opacitySecondary);

    if (i === 50) {
        d3.select("#p2Idealisation")
            .style("color", "black");
    }
});

// Navigation icons
d3.selectAll("#nav-reality").on("click", function () {
    window.open("stage1_reality.html", "_self");
});

d3.selectAll("#nav-idealisation").on("click", function () {
    window.open("stage2_idealisation.html", "_self");
});

d3.selectAll("#nav-discretisation").on("click", function () {
    window.open("stage3_discretisation.html", "_self");
});

d3.selectAll("#nav-zoom").on("click", function () {
    window.open("stage4_zoom.html", "_self");
});

d3.selectAll("#nav-math").on("click", function () {
    window.open("stage5_algebraic.html", "_self");
});