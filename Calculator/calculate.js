

let display = document.getElementById("display");

let buttons = document.querySelectorAll("button");

buttons.forEach((button) => {

    button.addEventListener("click", function () {

        let value = button.textContent;

        if (value === "AC") {
            display.value = "";
        }
        else if (value === "DEL") {

            if (display.value.length > 1) {
                display.value = display.value.slice(0, -1);
            } else {
                display.value = "0";
            }
        }
        else if (value === "=") {
            try {
                display.value = eval(display.value);
            } 
            catch (error) {
                display.value = "Error";
            }
        }
        else {
            if (display.value === "0") {
                display.value = value;
            } else {
                display.value += value;
            }
        }
    });
});