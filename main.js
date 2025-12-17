const display = document.querySelector(".display");
const buttons =document.querySelectorAll(".button");
const cal = document.querySelectorAll(".cal");

const operators = ['+', '-', '*', '/','.'];
let displayValue = display.value;

function get_calc(value) {
    if (value === "=") {
        display.value = eval(display.value);
        return;
    } else if(value == "AC") {
        display.value = "";
        return;
    }
    if (display.value === "0" && value !== "00") {
        display.value = value;
        return;
    }
    if (value === "00") {
        if (display.value ==="0") {
            return;
        }
    }
    if (value === "00") {
        const expr =display.value;
        const lastNumber = expr.split(/[-+*/]/).pop();
        if (lastNumber === "" || display.value === "0") {
            return;
        } else {
            display.value += value;
            return;
        }
    }
    if (value === ".") {
        const expr =display.value;
        const lastNumber = expr.split(/[-+*/]/).pop();
        if (lastNumber.includes('.') || lastNumber === "") {
            return;
        } else {
            display.value += value;
            return;
        }
    }


    if (operators.includes(value)) {
        let displayValue = display.value;
        const lastInput = displayValue[displayValue.length - 1];
        if ((displayValue === "0" || displayValue.length === 0) && value !== '-') {
            return; 
        }
        if (value === "-" && lastInput ==="-") {
            console.log("入った")
            return;
        }
        if (operators.includes(lastInput)) {
            display.value = displayValue.slice(0, -1) + value;
        } else {
            display.value += value;
        }
        return; 
    }

    display.value += value;
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        get_calc(button.textContent);
    })
})

