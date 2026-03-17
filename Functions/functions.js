// addition

// num2, num2

// static function

// function addition(){
//     // let num1 = 20;
//     // let num2 = 35;
//     // console.log(num1+num2);
// }

// // dynamic function

// // function add(num1,num2){
// //     console.log(num1+num2);
// // }
// add(109, 584)

// static function
// function calculator(){
//     let num1 = 10;
//     let num2 = 40;
//     console.log("Addition", num1 + num2);
//     console.log("Subtraction", num1 - num2);
//     console.log("division", num1 / num2);
//     console.log("Multiplication", num1 * num2);
// }
// calculator();

// //dynamic

// function calc(num3, num4){
//     console.log("Addition", num3 + num4);
//     console.log("Subtraction", num3 - num4);
//     console.log("division", num3 / num4);
//     console.log("Multiplication", num3 * num4);
// }
// calc(410, 5)


// setTimeout( function ()
//     {console.log("Name")}
// ,1000);


//Function expression

// const mulResult = function multiply(num1, num2){
//     return num1*num2;
// }
// console.log(mulResult(10,20));

// // Arrow function - Similar to Lambda

// const sub = (num1, num2) => num2-num1;
// console.log(sub(20,30));

// // IIFE (Immediate Invoked Function Expression)

// (function(){
// console.log("IIFE Excecuted")
// })();


//Task

// Arithmetic

// 1.Find the remainder when 29 is divided by 5.

function division(){
    let num1 = 29;
    let num2 = 5;
    let remainder = num1 % num2;
    console.log("The remainder value is "  +remainder )
}
division();

// 2.Multiply two numbers and store the result in a variable.

function Multiplication(){
    let val1 = 50;
    let val2 = 5;
    let Multipliedvalue = val1 * val2;
    console.log("The multiplied value is "  +Multipliedvalue)
}
Multiplication();

// 3.Increment a number by 1 using the increment operator.

function incrementOperator(){
let num = 50;
num++;
console.log("Imcremental value is",  +num  )
}
incrementOperator();

// 4.Calculate the square of a number stored in a variable.

function sqrroot(){
    let sqr = 6;
    let square = sqr * sqr;
    console.log("The square value is "   +square)

    
}
sqrroot();

// Assignment

// 1.Use += operator to increase a variable value by 10.

function incrementOpr(){
let incval = 50;
 console.log(incval += 10);
}
incrementOpr();


// 2.Use -= operator to decrease a variable value by 5.

function decrementOpr(){
let deccval = 50;
deccval -= 5;
console.log("Imcremental value is",  +deccval )
}
decrementOpr();

// 3.Use *= operator to double the value of a number.

function mulOpr(){
let mulval = 50;
mulval *= 5;
console.log("Imcremental value is",  +mulval )
}
mulOpr();


// 4.Use /= operator to divide a variable by 3.

function dvdOpr(){
let dvdval = 50;
dvdval /= 5;
console.log("Imcremental value is",  +dvdval )
}
dvdOpr();

// 5.Use %= operator to store the remainder when a number is divided by 4

function modOpr(){
let modval = 50;
modval %= 5;
console.log("Imcremental value is",  +modval )
}
modOpr();

// Comparison

// 1.Check if two numbers are equal using ==.

function checkEquality() {
    let number1 = 10;
    let number2 = "10";  // string value

    if (number1 == number2) {
        console.log("Both values are equal using ==");
    } else {
        console.log("Values are not equal using ==");
    }
}

checkEquality();

// 2.Compare two numbers using >.

function compareNumbers() {
    let compnum1 = 15;
    let compnum2 = 10;

    if (compnum1 > compnum2) {
        console.log(compnum1 + " is greater than " + compnum2);
    } else {
        console.log(compnum1 + " is not greater than " + compnum2);
    }
}

compareNumbers();

// 3.Compare two numbers using <.

function compareNum() {
    let compnum3 = 15;
    let compnum4 = 10;

    if (compnum3 < compnum4) {
        console.log(compnum3 + " is lesser than " + compnum4);
    } else {
        console.log(compnum3 +" is not lesser than " + compnum4);
    }
}

compareNum();


// 4.Use === to compare both value and type.

function strictComparison() {
    let strcmp1 = 10;
    let strcmp2 = "10";  // string

    if (strcmp1 === strcmp2) {
        console.log("Both value and type are equal");
    } else {
        console.log("Value or type is not equal");
    }
}

strictComparison();