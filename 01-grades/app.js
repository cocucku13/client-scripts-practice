const students = [
  { id: 1, name: "Ольга", group: "Группа А", grades: [70, 55, 55] },
  { id: 2, name: "Денис", group: "Группа А", grades: [80, 85, 90] },
  { id: 3, name: "Лев", group: "Группа А", grades: [54, 59, 61] },
  { id: 4, name: "Мария", group: "Группа А", grades: [96, 93, 99] },
  { id: 5, name: "Алина", group: "Группа А", grades: [70, 79, 76] },
];

const calculateAverage = (grades) => {
  if (grades.length === 0) return 0;
  return grades.reduce((total, grade) => total + grade, 0) / grades.length;
};

const getStudentStatus = (average) => {
  if (average >= 60) return "Сдал";
  return "Не сдал";
};

const getTopStudents = (roster) =>
  roster.filter(({ grades }) => calculateAverage(grades) >= 85);

const getGroupAverage = (roster) =>
  calculateAverage(roster.map(({ grades }) => calculateAverage(grades)));

const lines = [];
for (const { name, group, grades } of students) {
  const average = calculateAverage(grades);
  lines.push(`${name} | ${group} | ${average.toFixed(1)} | ${getStudentStatus(average)}`);
}
const topNames = getTopStudents(students).map(({ name }) => name).join(", ");
lines.push(`Студенты со средним баллом от 85: ${topNames || "нет"}`);
lines.push(`Средний балл группы: ${getGroupAverage(students).toFixed(1)}`);

const original = students[0];
const updated = { ...original, grades: [...original.grades] };
updated.grades[0] = 92;
lines.push(`Исходные оценки: ${original.grades.join(", ")}`);
lines.push(`Обновлённые оценки: ${updated.grades.join(", ")}`);
for (const line of lines) console.log(line);
document.querySelector("#output").textContent = lines.join("\n");
