// question 1 
// let name = prompt("Enter your name:");
// let age = Number(prompt("Enter your age:"));

// let birthYear = 2026 - age;

// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);





// question 2
// let egp = Number(prompt("Enter amount in EGP:"));
// let usd = egp / 47.22;
// let eur = egp / 54.35;
// let gbp = egp / 61.95;

// console.log(egp + " EGP = $" + usd.toFixed(2) + " USD");
// console.log(egp + " EGP = €" + eur.toFixed(2) + " EUR");
// console.log(egp + " EGP = £" + gbp.toFixed(2) + " GBP");





// question3
// let num = Number(prompt("Enter a number:"));

// if (num % 2 === 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }






// question 4
// let hour = 7; 

// if (hour >= 0 && hour <= 11) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//   console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//   console.log("Good evening!");
// }





// question 5
// let score1 = Number(prompt("Enter score 1:"));
// let score2 = Number(prompt("Enter score 2:"));
// let score3 = Number(prompt("Enter score 3:"));

// let average = (score1 + score2 + score3) / 3;

// let status;
// if (average >= 50) {
//   status = "Pass";
// } else {
//   status = "Fail";
// }

// console.log("Average: " + average.toFixed(2) + ", Status: " + status);





// question 6
// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));
// let operator = prompt("Enter operator (+, -, *, /):");

// let result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     break;
//   case "-":
//     result = num1 - num2;
//     break;
//   case "*":
//     result = num1 * num2;
//     break;
//   case "/":
//     result = num1 / num2;
//     break;
//   default:
//     result = "Invalid operator";
// }

// console.log(num1 + " " + operator + " " + num2 + " = " + result);





// question 7
// let num = Number(prompt("Enter a number:"));

// for (let i = 1; i <= 10; i++) {
//   console.log(num + " x " + i + " = " + (num * i));
// }





// question 8
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }




// question 9
// let factorial = 1;

// for (let i = 1; i <= 5; i++) {
//   factorial *= i;
// }

// console.log(factorial); 





// question 10
// let n = 1;

// while (n * n <= 50) {
//   n++;
// }

// console.log(n);




// question 11
// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);






// question 12
// let age = Number(prompt("Enter your age:"));
// let ticketAnswer = prompt("Do you have a ticket? (yes/no)");

// let hasTicket = ticketAnswer === "yes";

// let access = age >= 18 || hasTicket;

// console.log("Access granted: " + access);





// question 13
// let a = Number(prompt("Enter first number:"));
// let b = Number(prompt("Enter second number:"));
// let c = Number(prompt("Enter third number:"));

// if (a >= b) {
//   if (a >= c) {
//     console.log("Largest number is: " + a);
//   } else {
//     console.log("Largest number is: " + c);
//   }
// } else {
//   if (b >= c) {
//     console.log("Largest number is: " + b);
//   } else {
//     console.log("Largest number is: " + c);
//   }
// }





// question 14
// let hours = Number(prompt("Enter hours worked:"));
// let rate = Number(prompt("Enter hourly rate:"));

// let regular;
// let overtime;

// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
// } else {
//   regular = hours * rate;
//   overtime = 0;
// }

// let total = regular + overtime;

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);






// question 15
// let weight = Number(prompt("Enter weight (kg):"));
// let height = Number(prompt("Enter height (m):"));

// let bmi = weight / (height * height);

// let category;
// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);






// question 16
// let amount = Number(prompt("Enter purchase amount:"));

// let tax = amount * 0.10;
// let discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }

// let final = amount + tax - discount;

// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final);







// question 17
// let operation = Number(prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):"));
// let currentBalance = Number(prompt("Enter current balance:"));

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + currentBalance);
//     break;

//   case 2:
//     let withdrawAmount = Number(prompt("Enter amount to withdraw:"));
//     currentBalance = currentBalance - withdrawAmount;
//     console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
//     break;

//   case 3:
//     let depositAmount = Number(prompt("Enter amount to deposit:"));
//     currentBalance = currentBalance + depositAmount;
//     console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
//     break;

//   default:
//     console.log("Invalid operation");
// }







// question 18
// for (let i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }






// question 19
// let rows = Number(prompt("Enter number of rows:"));

// for (let i = 1; i <= rows; i++) {
//   let line = "";
//   for (let j = 1; j <= i; j++) {
//     line += "*";
//   }
//   console.log(line);
// }







// question 20
let num = prompt("Enter a number:");

let sum = 0;

for (let i = 0; i < num.length; i++) {
  sum += Number(num[i]);
}

console.log("Sum of digits: " + sum);

















