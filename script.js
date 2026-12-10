
let display = document.getElementById("display");

// Add numbers and operators
function appendValue(value) {

    if (display.innerText === "0" || display.innerText === "Error") {
        display.innerText = value;
    } 
    else {
        display.innerText += value;
    }
}

// Clear the display
function clearDisplay() {
    display.innerText = "0";
}

// Delete the last character
function deleteNumber() {

    if (display.innerText.length === 1 || display.innerText === "Error") {
        display.innerText = "0";
    } 
    else {
        display.innerText = display.innerText.slice(0, -1);
    }
}

// Calculate the result
function calculate() {

    try {
        let expression = display.innerText;

        // Allow only calculator characters
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        let result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        display.innerText = result;

    } 
    catch (error) {
        display.innerText = "Error";
    }
}
