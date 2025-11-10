// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function localScopeExample() {
  let localCount = 5; // local variable
  console.log("Inside localScopeExample, localCount =", localCount);
}

// TODO: Create a function that tries to modify both variables
function modifyCounts() {
  globalCount += 1; // modifies global variable
  let localCount = 10; // this is local, does not affect outside
  console.log("Inside modifyCounts, globalCount =", globalCount);
  console.log("Inside modifyCounts, localCount =", localCount);
}

// Call the functions
localScopeExample(); // prints localCount = 5
modifyCounts();      // prints globalCount = 1, localCount = 10
console.log("Outside functions, globalCount =", globalCount); // 1
// console.log(localCount); // ERROR: localCount is not defined here

// TODO: Create a Student constructor function
function student(name, age, grade) {
  this.name = name;
  this.age = age;
  this.grade = grade;
  this.greet = function() {
    console.log(`Hi, my name is ${this.name} and I am ${this.age} years old.`);
  };
}

// TODO: Create several student instances
const student1 = new student("Yondela", 24, "A");
const student2 = new student("Nokulunga", 23, "B");
const student3 = new student("Sibabalwe", 22, "A");

// Call greet method
student1.greet();
student2.greet();
student3.greet();

// TODO: Create an object literal with nested properties
const classroom = {
  teacher: "Matthwe",
  room: 1,
  students: {
    student1: { name: "Yondela", grade: "A" },
    student2: { name: "Nokulunga", grade: "B" },
    student3: { name: "Sibabalwe", grade: "A" }
  }
};

console.log(classroom);
console.log("Student 2's grade:", classroom.students.student2.grade);
