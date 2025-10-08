// Export the class so it can be used in app.js
export default class StudentCollection {
  // Constructor: receives an array of students and stores it internally
  constructor(students = []) {
    this.students = students;
  }

  // Adds a new student to the array
  addStudent(name, age, grades, isEnrolled) {
    this.students.push({ name: name, age: age, grades: grades, isEnrolled: isEnrolled });
  }

  // Finds a student by name and returns it
  getStudentByName(name) {
    for (let i = 0; i < this.students.length; i++) {
      if (this.students[i].name === name) {
        return this.students[i];
      }
    }
    return null; // if not found
  }

  // Removes a student by name (filters the array and keeps those not matching the name)
  removeStudentByName(name) {
    const result = [];
    for (let i = 0; i < this.students.length; i++) {
      if (this.students[i].name !== name) {
        result.push(this.students[i]);
      }
    }
    this.students = result;
  }

  // Updates the grades of an existing student
  updateStudentGrades(name, newGrades) {
    const student = this.getStudentByName(name);
    if (student) {
      student.grades = newGrades;
    console.log(`Grades updated for ${name}: [${student.grades.join(", ")}]`);
    }
  }

  // Calculates the average grade of a student
  calculateAverageGrade(name) {
    const student = this.getStudentByName(name);
    if (!student || student.grades.length === 0) return 0;

    let sum = 0;
    for (let i = 0; i < student.grades.length; i++) {
      sum += student.grades[i];
    }
    return sum / student.grades.length;
  }

  // Returns students who are enrolled (isEnrolled = true)
  getEnrolledStudents() {
    const enrolled = [];
    for (let i = 0; i < this.students.length; i++) {
      if (this.students[i].isEnrolled) {
        enrolled.push(this.students[i]);
      }
    }
    return enrolled;
  }

  // Returns students older than a certain age
  getStudentsAboveAge(age) {
    const result = [];
    for (let i = 0; i < this.students.length; i++) {
      if (this.students[i].age > age) {
        result.push(this.students[i]);
      }
    }
    return result;
  }

  // Finds the student with the highest average grade
  getTopStudent() {
    if (this.students.length === 0) return null;

    let top = this.students[0];
    let topAvg = this.calculateAverageGrade(top.name);

    for (let i = 1; i < this.students.length; i++) {
      const currentAvg = this.calculateAverageGrade(this.students[i].name);
      if (currentAvg > topAvg) {
        top = this.students[i];
        topAvg = currentAvg;
      }
    }
    return top;
  }

  // Returns a summary with name and average grade of each student
  getStudentSummaries() {
    const summaries = [];
    for (let i = 0; i < this.students.length; i++) {
      const avg = this.calculateAverageGrade(this.students[i].name);
      summaries.push({ name: this.students[i].name, averageGrade: avg });
    }
    return summaries;
  }

  // Returns students with an average grade greater than or equal to a threshold
  getTopStudents(threshold) {
    const result = [];
    for (let i = 0; i < this.students.length; i++) {
      const avg = this.calculateAverageGrade(this.students[i].name);
      if (avg >= threshold) {
        result.push(this.students[i]);
      }
    }
    return result;
  }

  // Returns only the names of enrolled students
  getEnrolledStudentNames() {
    const result = [];
    for (let i = 0; i < this.students.length; i++) {
      if (this.students[i].isEnrolled) {
        result.push(this.students[i].name);
      }
    }
    return result;
  }

  // Returns the grades formatted as text, without changing the arrays
  formatGrades() {
    const formatted = [];
    for (let i = 0; i < this.students.length; i++) {
      formatted.push(this.students[i].name + ": " + this.students[i].grades.join(", "));
    }
    return formatted;
  }

  // Returns students whose average is 90 or higher (honor roll)
  getHonorRollStudents() {
    const result = [];
    for (let i = 0; i < this.students.length; i++) {
      const avg = this.calculateAverageGrade(this.students[i].name);
      if (avg >= 90) {
        result.push(this.students[i]);
      }
    }
    return result;
  }

  // SERIALIZE: converts the student array to JSON text
  serializeStudents() {
    return JSON.stringify(this.students);
  }

  // DESERIALIZE: converts JSON text back into JavaScript objects
  deserializeStudents(jsonString) {
    this.students = JSON.parse(jsonString);
  }
}
