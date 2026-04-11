
let obtainedMarks = prompt("Enter obtained marks:");
let totalMarks = prompt("Enter total marks:");
obtainedMarks = Number(obtainedMarks);
totalMarks = Number(totalMarks);
let percentage = obtainedMarks / totalMarks * 100;
let grade;

if (percentage >= 80) {
    grade = "A+";
} else if (percentage >= 70) {
    grade = "A";
} else if (percentage >= 60) {
    grade = "B";
} else if (percentage >= 50) {
    grade = "C";
} else {
    grade = "Fail";
}
alert("Percentage: " + percentage.toFixed(2) + "%\nGrade: " + grade);