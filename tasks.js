// 1. დაბეჭდე რიცხვები 2-დან 8-მდე
console.log("=== პუნქტი 1 ===");
for (let i = 2; i <= 8; i++) {
  console.log(i);
}

// 2. 5-დან 35-ის ჩათვლით ყოველი მეოთხე რიცხვი
console.log("=== პუნქტი 2 ===");
for (let i = 5; i <= 35; i += 4) {
  console.log(i);
}

// 3. 3-დან 8-მდე რიცხვების ნამრავლი
console.log("=== პუნქტი 3 ===");
let product = 1;
for (let i = 3; i <= 8; i++) {
  product *= i;
}
console.log("ნამრავლი:", product);

// 4. person ობიექტი
console.log("=== პუნქტი 4 ===");
const person = {
  firstName: "გიორგი",
  lastName: "მამალაძე",
  age: 25
};
console.log("სრული სახელი:", person.firstName + " " + person.lastName);

// 5. ბონუსის გამოთვლა
console.log("=== პუნქტი 5 ===");
const salary = 1500;
let bonus;
if (salary <= 1000) {
  bonus = salary * 0.20;
} else if (salary <= 2000) {
  bonus = salary * 0.10;
} else if (salary <= 5000) {
  bonus = salary * 0.05;
} else {
  bonus = 0;
}
console.log("ხელფასი:", salary, "| ბონუსი:", bonus);

// 6. fruits მასივი
console.log("=== პუნქტი 6 ===");
let fruits = ["Apple", "Banana", "Orange"];
fruits.forEach(fruit => console.log(fruit));

// 7. Grapes თავში, Pineapple ბოლოში
console.log("=== პუნქტი 7 ===");
fruits.unshift("Grapes");
fruits.push("Pineapple");
console.log(fruits);

// 8. 1-დან 34-მდე ჯამი
console.log("=== პუნქტი 8 ===");
let sum = 0;
for (let i = 1; i <= 34; i++) {
  sum += i;
}
console.log("ჯამი:", sum);
