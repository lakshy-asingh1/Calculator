const display = document.getElementById("screen");
const allButtons = document.querySelectorAll("button");
let input = "";


allButtons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        const value = btn.innerText;
        processInput(value);
    });
});


document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (key >= "0" && key <= "9") {
        processInput(key);
    }

    else if (key === "+" || key === "-" || key === "*" || key === "/") {
        processInput(key);
    }

    else if (key === "Enter") {
        processInput("=");
    }

    else if (key === "Backspace") {
        input = input.slice(0, input.length - 1);
        display.innerText = input;
    }

    else if (key === "Escape") {
        processInput("C");
    }
});

function processInput(value) {

    if (value === "C") {
        input = "";
        display.innerText = "";
        return;
    }

    if (value === "=") {
        try {
            let answer = eval(input);
            input = answer.toString();
            display.innerText = input;
        } catch (err) {
            display.innerText = "Error";
            input = "";
        }
        return;
    }
    input = input + value;
    display.innerText = input;
}
