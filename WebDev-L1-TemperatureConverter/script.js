
// Get HTML Elements
const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");

const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");

const result = document.getElementById("result");
const resultMessage = document.getElementById("resultMessage");
const resultBox = document.getElementById("resultBox");
const errorMessage = document.getElementById("errorMessage");


// Convert temperature into Celsius first
function convertToCelsius(value, unit) {

    if (unit === "C") {
        return value;
    }

    if (unit === "F") {
        return (value - 32) * 5 / 9;
    }

    if (unit === "K") {
        return value - 273.15;
    }
}


// Convert Celsius into the selected unit
function convertFromCelsius(value, unit) {

    if (unit === "C") {
        return value;
    }

    if (unit === "F") {
        return (value * 9 / 5) + 32;
    }

    if (unit === "K") {
        return value + 273.15;
    }
}


// Get unit symbol
function getUnitSymbol(unit) {

    if (unit === "C") return "°C";
    if (unit === "F") return "°F";
    if (unit === "K") return "K";

}


// Validate absolute zero
function isBelowAbsoluteZero(value, unit) {

    if (unit === "C" && value < -273.15) {
        return true;
    }

    if (unit === "F" && value < -459.67) {
        return true;
    }

    if (unit === "K" && value < 0) {
        return true;
    }

    return false;
}


// Convert Button
convertBtn.addEventListener("click", function () {

    const inputValue = temperatureInput.value.trim();

    // Check empty input
    if (inputValue === "") {

        errorMessage.textContent =
            "Please enter a temperature value.";

        result.textContent = "--";
        resultMessage.textContent =
            "Your result will appear here.";

        return;
    }

    const temperature = Number(inputValue);

    // Check invalid number
    if (!Number.isFinite(temperature)) {

        errorMessage.textContent =
            "Please enter a valid temperature.";

        return;
    }

    // Check absolute zero
    if (isBelowAbsoluteZero(temperature, fromUnit.value)) {

        errorMessage.textContent =
            "Temperature cannot be below absolute zero.";

        result.textContent = "--";
        resultMessage.textContent =
            "Please enter a physically possible temperature.";

        return;
    }

    // Clear previous error
    errorMessage.textContent = "";

    // Perform conversion
    const celsiusValue =
        convertToCelsius(temperature, fromUnit.value);

    const convertedValue =
        convertFromCelsius(celsiusValue, toUnit.value);

    // Format result
    const finalResult = convertedValue.toFixed(2);

    // Display result
    result.textContent =
        finalResult + " " + getUnitSymbol(toUnit.value);

    resultMessage.textContent =
        temperature + " " + getUnitSymbol(fromUnit.value) +
        " = " + finalResult + " " + getUnitSymbol(toUnit.value);

});


// Reset Button
resetBtn.addEventListener("click", function () {

    temperatureInput.value = "";

    fromUnit.value = "C";
    toUnit.value = "F";

    result.textContent = "--";

    resultMessage.textContent =
        "Your result will appear here.";

    errorMessage.textContent = "";

});
