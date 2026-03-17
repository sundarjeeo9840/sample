// Task 1: Store and Display Values

//  Requirement: 

// Create variables for name, age, and city

// Print a sentence using them

let name = "Sundar Rajan";
let age = 29;
let city = "Chennai";

console.log("Your name is : "  +name);
console.log("Your age is : "  +age);
console.log("Your city is : "  +city);

// Swap Two Numbers

//  Requirement: 

// Use variables a = 10, b = 20

// Swap values without using third variable

let a = 10;
let b = 20;

// add both values
a = a+b;

//subtract a with b
b = a-b;

//subtract a with b
a = a-b;
// swaped values
console.log("a =", a);
console.log("b =", b);

// Task 3: Even or Odd

//  Requirement: 

// Take a number

// Check whether it is Even or Odd


let num = 15; 
if (num%2==0){
console.log("This is a even number");
}
else{
    console.log("This is a odd number");
}


// Task 4: Check Even or Odd using Function

//  Requirement: 

// Function should accept a number

// Return "Even" or "Odd"

function oddeven(){
    let value = 35;
    if (value%2==0){
        return("This is even number ");
    }
    else{
        return("This is odd number")
    }
}
oddeven();

// Task 5: Salary Bonus Calculator

// Rules:

// Salary > 30000 → Bonus 10%

// Salary <= 30000 → Bonus 5%

// function salarybonus(){
//     let sal = 45000;
//     if (sal>30000){
//         let bonus = 0.10;
//         let bonusvalue = sal * bonus ;
//         return(bonusvalue);
//     }
//     else if (sal<=30000){
//         let bonus = 0.05;
//         let bonusvalue = sal * bonus ;
//         return(bonusvalue);
//     }
// }
// salarybonus();

function salarybonus(sal){
     if (sal>30000){
        return sal + (sal*0.10);
     }
     else{
        return sal + (sal*0.05);
     }
    }
    console.log("the total salary after bonus: ",  salarybonus(45000));
    console.log("the total salary after bonus: ",  salarybonus(27500));
salarybonus();

// Task 6: Electricity Bill Calculator

// Conditions:

// Units <= 100 → ₹2/unit

// 101–300 → ₹3/unit

// 300 → ₹5/unit

function Electricitybillcalc(units){
    if (units<=100){
        return units * 2;
    }
    else if (units>101 && units<300){
        return units * 3;
    }
    else if (units>300){
        return units * 5;
}
}
console.log("The total electricity amount : ", Electricitybillcalc(95));
console.log("The total electricity amount : ", Electricitybillcalc(150));
console.log("The total electricity amount : ", Electricitybillcalc(347));
Electricitybillcalc();

// Task 7: Positive, Negative or Zero

//  Requirement: 

// Check if a number is:

// Positive

// Negative

// Zero

function checknumber(numb){
    if (numb<-1){
        return "negtive";
    }
    else if (numb>0){
        return "positive";
    }
    else {
        return "zero";
    }
}
console.log("the number is : ", checknumber(-5));
console.log("the number is : ", checknumber(0));
console.log("the number is : ", checknumber(45));
checknumber();