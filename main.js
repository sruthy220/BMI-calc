function calcOutput() {
    // empty value
    const weightInput = (document.getElementById("weight").value);
    const heightInput = (document.getElementById("height").value);
    if (weightInput === "" || heightInput === "") {
        alert("Please fill in all fields");
        return;
    }
    // Get input values as numbers
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value);
    const ansEl = document.getElementById("ans");
    // Null input alert fill the field


    // Validate input
    if (isNaN(weight) || isNaN(height) || height <= 0) {
        ansEl.value = "Invalid input";
        return;
    }


    // Calculate BMI
    const bmi = weight / (height ** 2);

    // Show result rounded to 2 decimal places
    ansEl.value = bmi.toFixed(2);
}
