// Given students data
const students = [
  { name: "rahim uddin", roll: 1, marks: { bangla: 78, english: 65, math: 72, ict: 88 } },
  { name: "KARIMA akter", roll: 2, marks: { bangla: 85, english: 90, math: 74, ict: 95 } },
  { name: "  tanvir hasan  ", roll: 3, marks: { bangla: 55, english: 38, math: 61, ict: 70 } },
  { name: "nusrat JAHAN", roll: 4, marks: { bangla: 92, english: 88, math: 97, ict: 99 } },
  { name: "sabbir ahmed ", roll: 5, marks: { bangla: 40, english: 52, math: 28, ict: 48 } }
];

// Task 1: Variable & Data Type
const schoolName = "CodeJogot";
let examYear = 2026;
let isPublished = true;

console.log(`schoolName: ${schoolName} (typeof: ${typeof schoolName})`);
console.log(`examYear: ${examYear} (typeof: ${typeof examYear})`);
console.log(`isPublished: ${isPublished} (typeof: ${typeof isPublished})`);
console.log("------------------------------");

// Task 2: Calculates and returns total marks using for...in loop
function getTotal(marks) {
  let total = 0;
  for (let subject in marks) {
    total += marks[subject];
  }
  return total;
}

// Task 2: Calculates and returns average marks by counting subjects with a loop
function getAverage(marks) {
  let total = getTotal(marks);
  let subjectCount = 0;
  for (let subject in marks) {
    subjectCount++;
  }
  return total / subjectCount;
}

// Task 3: Checks if the student scored less than 33 in any subject
function hasFailed(marks) {
  for (let subject in marks) {
    if (marks[subject] < 33) {
      return true;
    }
  }
  return false;
}

// Task 3: Determines and returns the letter grade based on average and fail status
function getGrade(average, failed) {
  if (failed) {
    return "F";
  }
  if (average >= 80) {
    return "A+";
  } else if (average >= 70) {
    return "A";
  } else if (average >= 60) {
    return "A-";
  } else if (average >= 50) {
    return "B";
  } else if (average >= 40) {
    return "C";
  } else if (average >= 33) {
    return "D";
  } else {
    return "F";
  }
}

// Task 4: Trims whitespace and capitalizes the first letter of each word in a name
function formatName(name) {
  let trimmedName = name.trim();
  let words = trimmedName.split(/\s+/);
  let formattedWords = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i].toLowerCase();
    let capitalized = word.charAt(0).toUpperCase() + word.slice(1);
    formattedWords.push(capitalized);
  }

  return formattedWords.join(" ");
}

// Task 4: Generates a formatted student ID using padStart
function makeStudentId(roll) {
  let paddedRoll = String(roll).padStart(3, "0");
  return `CJ-${examYear}-${paddedRoll}`;
}

// Task 5 & 6: Result Card Printing and Summary Tracking
let topperName = "";
let topperAverage = -1;
let passedStudents = [];
let failedStudents = [];

for (let i = 0; i < students.length; i++) {
  let student = students[i];
  let formattedName = formatName(student.name);
  let studentId = makeStudentId(student.roll);
  let total = getTotal(student.marks);
  let average = getAverage(student.marks);
  let failed = hasFailed(student.marks);
  let grade = getGrade(average, failed);

  console.log(`${studentId} | ${formattedName}`);
  console.log(`Total: ${total} | Average: ${average.toFixed(2)} | Grade: ${grade}`);
  console.log("------------------------------");

  // Track topper
  if (average > topperAverage) {
    topperAverage = average;
    topperName = formattedName;
  }

  // Separate passed and failed students
  if (failed) {
    failedStudents.push(formattedName);
  } else {
    passedStudents.push(formattedName);
  }
}

// Task 6: Final Summary Output
console.log(`Topper: ${topperName} (${topperAverage.toFixed(2)})`);
console.log(`পাস: ${passedStudents.length} জন -> ${passedStudents.join(", ")}`);
console.log(`ফেল: ${failedStudents.length} জন -> ${failedStudents.join(", ")}`);