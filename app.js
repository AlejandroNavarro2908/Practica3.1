// Import the StudentCollection class from the external file
import StudentCollection from './StudentCollection.js';

// Create an initial array of students with their data
const students = [
  { name: "John Doe", age: 18, grades: [88, 92, 76], isEnrolled: true },
  { name: "Jane Smith", age: 20, grades: [95, 90, 90], isEnrolled: true },
  { name: "Sam Green", age: 22, grades: [70, 75, 80], isEnrolled: false },
  { name: "Alice Brown", age: 19, grades: [90, 99, 89], isEnrolled: true }
];

// Create an instance of StudentCollection with the initial list
const studentCollection = new StudentCollection(students);

// Example of using all the methods
console.log("Find student by name:", studentCollection.getStudentByName("Jane Smith"));

// Add a new student to the collection
studentCollection.addStudent("Emily White", 21, [88, 90, 92], true);

// Get the student with the highest average grade
console.log("Top student:", studentCollection.getTopStudent());

// Update the grades of an existing student
studentCollection.updateStudentGrades("John Doe", [90, 85, 95]);
console.log(studentCollection.getStudentByName("John Doe"));

// Calculate the average grade of a specific student
console.log("Average grade of Alice Brown:", studentCollection.calculateAverageGrade("Alice Brown"));

// Get all enrolled students (isEnrolled = true)
console.log("Enrolled students:", JSON.stringify(studentCollection.getEnrolledStudents()));

// Get students older than 19
console.log("Students older than 19:", JSON.stringify(studentCollection.getStudentsAboveAge(19)));

// Show a summary of all students with their average grade
console.log("Student summaries:", JSON.stringify(studentCollection.getStudentSummaries()));

// Show students with an average greater than or equal to 90
console.log("Top students >= 90:", JSON.stringify(studentCollection.getTopStudents(90)));

// Show only the names of enrolled students
console.log("Names of enrolled students:", studentCollection.getEnrolledStudentNames());

// Show grades formatted as text (without losing the arrays)
console.log("Formatted grades:", studentCollection.formatGrades());

// Show honor roll students (average >= 90)
console.log("Honor roll students:", JSON.stringify(studentCollection.getEnrolledStudents()));

// SERIALIZE:
// Converts the "students" array of objects into a JSON text string.
// This is useful, for example, for saving the data to a file or sending it over a network.
const serializedData = studentCollection.serializeStudents();
console.log("Serialized data:", serializedData);
console.log("Serialized data type:", typeof serializedData); // 'string'

// DESERIALIZE:
// Converts the JSON text back into a JavaScript array of objects.
// This is the opposite of serializing and is used to restore saved data.
studentCollection.deserializeStudents(serializedData);
console.log("Deserialized data:", studentCollection.students);
console.log("Deserialized data type:", typeof studentCollection.students); // 'object'
