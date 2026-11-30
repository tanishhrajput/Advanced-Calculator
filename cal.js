let number = document.querySelectorAll(".number")

let input = document.querySelector("#display")

let clear = document.querySelector(".clear")

let del = document.querySelector(".delete")

let operator = document.querySelectorAll(".operator")

let equal = document.querySelector(".equal")

let percentage = document.querySelector(".operator1")

let isresult = false;

let operatorvalue;

number.forEach((btn) => {
    btn.addEventListener("click", function () {
        if (isresult === true) {
            input.value = btn.textContent
            isresult = false
            return;
        }
        let parts = input.value.split(" ")
        let currentnumbers = parts[parts.length - 1]
        let previousPart = parts[parts.length - 2];
        if (currentnumbers === "-" && (previousPart === undefined || ["+", "-", "×", "÷"].includes(previousPart))) {
            input.value = input.value + btn.textContent;
            return;
        }
        if (currentnumbers === "-" &&
            previousPart !== undefined &&
            !["+", "-", "×", "÷"].includes(previousPart)) {
            input.value = input.value + " " + btn.textContent;
            return;
        }
        if (currentnumbers.trimEnd().endsWith("+") || currentnumbers.trimEnd().endsWith("×") || currentnumbers.trimEnd().endsWith("÷")) {
            input.value = input.value + " " + btn.textContent;
            return;
        }
        if (btn.textContent === "." && currentnumbers.includes(".")) {
            return;
        }
        if (input.value.endsWith(" ")) {
            input.value = input.value + btn.textContent
            return;
        }
        if (input.value === "0" && btn.textContent !== ".") {
            input.value = btn.textContent
        } else {
            input.value = input.value + btn.textContent
        }
    })
})

clear.addEventListener("click", function () {
    operatorvalue = ""
    isresult = false
    input.value = "0"

})

del.addEventListener("click", function () {
    input.value = input.value.slice(0, -1)
    if (input.value === "") {
        input.value = "0"

    }

    isresult = false
})

operator.forEach((btn2) => {
    btn2.addEventListener("click", function () {
        if (input.value === "0" && btn2.textContent.trim() === "-") {
            input.value = "-";
            isresult = false;
            return;
        }
        if (btn2.textContent.trim() === "-" && (input.value.trimEnd().endsWith("×") || input.value.trimEnd().endsWith("÷") || input.value.trimEnd().endsWith("+") || input.value.trimEnd().endsWith("-"))) {
            input.value = input.value + btn2.textContent
            return;
        }
        if (input.value === "0" && ["+", "×", "÷"].includes(btn2.textContent.trim())) {
            return;
        }
        if (input.value.endsWith(" ")) {
            input.value = input.value.slice(0, -3)
        }
        console.log(btn2.textContent)
        input.value = input.value + " " + btn2.textContent + " "
        operatorvalue = btn2.textContent
        isresult = false
        console.log("Display:", input.value)
        console.log("isresult:", isresult)
    })
})
equal.addEventListener("click", function () {

    if (isresult === true) {
        return;
    }

    let parts = input.value.trim().split(" ");
    console.log(parts);
    console.log(isresult);

    if (["+", "-", "×", "÷"].includes(parts[parts.length - 1])) {
        input.value = "Error"
        isresult = true;
        return
    } else if (["+", "-", "×", "÷"].includes(parts[0])) {
        input.value = "Error"
        isresult = true;
        return;
    }

    // Multiplication and Division
    while (parts.includes("×") || parts.includes("÷")) {

        let multiidx = parts.indexOf("×");
        let dividx = parts.indexOf("÷");

        if (multiidx !== -1 && (dividx === -1 || multiidx < dividx)) {

            let first = Number(parts[multiidx - 1]);
            let second = Number(parts[multiidx + 1]);

            let result = first * second;

            parts[multiidx - 1] = result;
            parts.splice(multiidx, 2);

        } else if (dividx !== -1 && (multiidx === -1 || dividx < multiidx)) {

            let first = Number(parts[dividx - 1]);
            let second = Number(parts[dividx + 1]);

            if (second === 0) {
                input.value = "Error"
                isresult = true;
                return
            }

            let result = first / second;

            parts[dividx - 1] = result;
            parts.splice(dividx, 2);
        }
    }

    // Addition and Subtraction
    while (parts.includes("+") || parts.includes("-")) {

        let additionidx = parts.indexOf("+");
        let subidx = parts.indexOf("-");

        if (additionidx !== -1 && (subidx === -1 || additionidx < subidx)) {

            let first = Number(parts[additionidx - 1]);
            let second = Number(parts[additionidx + 1]);

            let result = first + second;

            parts[additionidx - 1] = result;
            parts.splice(additionidx, 2);

        } else if (subidx !== -1 && (additionidx === -1 || subidx < additionidx)) {

            let first = Number(parts[subidx - 1]);
            let second = Number(parts[subidx + 1]);

            let result = first - second;

            parts[subidx - 1] = result;
            parts.splice(subidx, 2);
        }
    }

    input.value = parts[0];
    isresult = true;

});


percentage.addEventListener("click", function () {
    let parts = input.value.split(" ")
    let currentnum = parts[parts.length - 1]
    if (currentnum === "" || ["+", "-", "×", "÷"].includes(currentnum)) {
        return;

    } else {
        parts[parts.length - 1] = Number(currentnum) / 100;
        isresult = parts.length === 1;
    }
    input.value = parts.join(" ")

})



