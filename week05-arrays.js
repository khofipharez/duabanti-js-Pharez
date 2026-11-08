
const students = [
  { name: "Ama", score: 72 },
  { name: "Kofi", score: 45 },
  { name: "Esi", score: 91 },
  { name: "Kwame", score: 55 },
  { name: "Abena", score: 88 },
  { name: "Yaw", score: 34 },
  { name: "Akua", score: 62 },
  { name: "Kojo", score: 79 }
];


function getNames(studentsList) {
  return studentsList.map(student => student.name);
}

function getPassing(studentsList) {
  return studentsList.filter(student => student.score >= 50);
}

function getTotal(studentsList) {
  return studentsList.reduce((sum, student) => sum + student.score, 0);
}

function getTopScorer(studentsList) {
  const highestScore = Math.max(...studentsList.map(s => s.score));
  
  return studentsList.find(student => student.score === highestScore);
}

function rank(studentsList) {
  return studentsList.slice().sort((a, b) => b.score - a.score);
}

console.log("=== SUMMARY ===");
console.log("All Students:", students);
console.log("Names:", getNames(students));
console.log("Passing Students:", getPassing(students))
console.log("Total Score:", getTotal(students));
console.log("Top Scorer:", getTopScorer(students));
console.log("Ranked Students (Highest to Lowest):", rank(students));
console.log("Original array remains unchanged:", students[0].score === 72);