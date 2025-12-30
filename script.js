const display = document.getElementById('display');

function appendToDisplay(input) {
    const lastChar = display.value.slice(-1);
    const operators = ['+', '-', '*', '/'];

    if (display.value === "" && (input === '*' || input === '/' || input === '+')) return;

    if (operators.includes(input) && operators.includes(lastChar)) return;

    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (display.value === "") return;
        
        
        let result = Function('"use strict";return (' + display.value + ')')();
        
        display.value = Math.round(result * 100000000) / 100000000;
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500);     }
}