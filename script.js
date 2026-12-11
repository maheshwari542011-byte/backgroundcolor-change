const originalColor = "#f0f4ff";

// Function to change background color
function changeColor(color) {

    document.body.style.backgroundColor = color;

    document.getElementById("colorName").innerText =
        "Selected Color: " + color;
}

// Function to reset background color
function resetColor() {

    document.body.style.backgroundColor = originalColor;

    document.getElementById("colorName").innerText =
        "Selected Color: Default";
}

// Function to generate random color
function randomColor() {

    const random = Math.floor(Math.random() * 16777216);

    const color = "#" + random.toString(16).padStart(6, "0");

    document.body.style.backgroundColor = color;

    document.getElementById("colorName").innerText =
        "Selected Color: " + color;
}