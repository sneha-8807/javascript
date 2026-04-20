const form = document.querySelector("#bmiForm")
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const height = parseInt(document.querySelector("#height").value);
    const weight = parseInt(document.querySelector("#weight").value);
    const results = document.querySelector("#results");

    if (height === "" || height < 0 || isNaN(height)) {
        results.innerHTML = `please give a valid height ${height}`;
    }
    if (weight === "" || weight < 0 || isNaN(weight)) {
        results.innerHTML = `please give a valid weight ${weight}`;
    }
    else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        let message = "";
        if (bmi < 18.6) {
            message = `<span style="color:orange;">Underweight</span>`;
        }
        else if (bmi >= 18.6 && bmi <= 24.9) {
            message = `<span style="color:green;">Normal</span>`;
        }
        else if (bmi >= 25 && bmi < 30) {
            message = `<span style="color:darkorange;">Overweight</span>`;
        }
        else {
            message = `<span style="color:red;">Obese</span>`;
        }
        results.innerHTML = `your BMI is<strong>${bmi}</strong>(${message})`;
       results.innerHTML = `your BMI is<strong>${bmi}</strong>(${message})`;

        resultBox.classList.remove("hidden");
    }
});