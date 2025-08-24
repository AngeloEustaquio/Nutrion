    function calculate() {
    const macros = {
        carb: { cal: 4, input: "carb", result: "result_carb" },
        protein: { cal: 4, input: "protein", result: "result_protein" },
        fat: { cal: 9, input: "fat", result: "result_fat"}
    };

    for (let key in macros) {
        let value = parseFloat(document.getElementById(macros[key].input).value.trim());
        let resultElement = document.getElementById(macros[key].result);

        if (!isNaN(value)) {
            let total = value * macros[key].cal;
            resultElement.innerHTML = `The calories of ${value}g ${key} is <b>${total}</b> kcal`;
        } else {
            resultElement.textContent = "";
        }
    }
} 
