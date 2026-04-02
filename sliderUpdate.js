// function updateSlider() {
//     const s1 = document.getElementById("slider-1");
//     const s2 = document.getElementById("slider-2");
//     const track = document.querySelector(".slider-track");

//     // Convert values to numbers for math
//     let val1 = parseInt(s1.value);
//     let val2 = parseInt(s2.value);

//     // FIX: If Slider 1 is dragged past Slider 2, push Slider 2
//     if (val1 > val2) {
//         // Swap values or set a limit to prevent crossing
//         // For a simple fix, we just swap the visual values
//         let temp = val1;
//         val1 = val2;
//         val2 = temp;
//     }

//     // Update the text labels (Make sure these IDs exist in your HTML!)
//     if(document.getElementById("range1")) document.getElementById("range1").textContent = `$${val1}`;
//     if(document.getElementById("range2")) document.getElementById("range2").textContent = `$${val2}`;

//     // Calculate percentages based on the range (0 to 500)
//     const p1 = (val1 / s1.max) * 100;
//     const p2 = (val2 / s2.max) * 100;

//     // Paint the track: Gray -> Black (between p1 and p2) -> Gray
//     track.style.background = `linear-gradient(to right, 
//         #f0f0f0 ${p1}%, 
//         #000 ${p1}%, 
//         #000 ${p2}%, 
//         #f0f0f0 ${p2}%)`;
// }

function updateSlider() {
    const slider1 = document.getElementById("slider-1");
    const slider2 = document.getElementById("slider-2");
    const display1 = document.querySelector(".range1");
    const display2 = document.querySelector(".range2");
    const track = document.querySelector(".slider-track");

    // Ensure slider 1 doesn't go past slider 2
    if (parseInt(slider1.value) > parseInt(slider2.value)) {
        slider1.value = slider2.value;
    }
    // Update text labels
    display1.textContent = `$${slider1.value}`;
    display2.textContent = `$${slider2.value}`;

    // Calculate percentages for the black highlight
    const min = slider1.min;
    const max = slider1.max;
    const percent1 = ((slider1.value - min) / (max - min)) * 100;
    const percent2 = ((slider2.value - min) / (max - min)) * 100;

    // Use a linear gradient to color only the area between the thumbs
    track.style.background = `linear-gradient(to right, #F0F0F0 ${percent1}%, #000 ${percent1}%, #000 ${percent2}%, #F0F0F0 ${percent2}%)`;
}

// Initialize on load
window.onload = updateSlider;