function calculateResult() {
    let numSubjects = document.getElementById("subjects").value;
    numSubjects = parseInt(numSubjects);

    let total = 0;

    
    for (let i = 1; i <= numSubjects; i++) {
        let marks = prompt("Enter marks for Subject " + i);
        marks = parseFloat(marks);
        total = total + marks;
    }

    let average = total / numSubjects;

    let grade;
    let resultStatus;

    
    if (average >= 80) {
        grade = "A";
    } else if (average >= 60) {
        grade = "B";
    } else if (average >= 40) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    
    if (average >= 40) {
        resultStatus = "Pass";
    } else {
        resultStatus = "Fail";
    }

    
    document.getElementById("result").innerHTML =
        "Total Marks: " + total + "<br>" +
        "Average Marks: " + average.toFixed(2) + "<br>" +
        "Grade: " + grade + "<br>" +
        "Result: " + resultStatus;
}
