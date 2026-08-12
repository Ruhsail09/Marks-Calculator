function calculatemark() {

    let subject_1 = Number(document.getElementById("English").value);
    let subject_2 = Number(document.getElementById("Urdu").value);
    let subject_3 = Number(document.getElementById("Physics").value);
    let subject_4 = Number(document.getElementById("Chemistry").value);
    let subject_5 = Number(document.getElementById("Calculus").value);
    let subject_6 = Number(document.getElementById("Islamiat").value);
    let subject_7 = Number(document.getElementById("Grammer").value);
    let subject_8 = Number(document.getElementById("Literature").value);

    let total =
        subject_1 +
        subject_2 +
        subject_3 +
        subject_4 +
        subject_5 +
        subject_6 +
        subject_7 +
        subject_8;

    let percentage = (total / 800) * 100;

    document.getElementById("Result").textContent =
        `Total Marks: ${total} / 800 | Percentage: ${percentage.toFixed(2)}%`;

    if (percentage < 50) {
        alert("You need to improve your marks!");
    }
}