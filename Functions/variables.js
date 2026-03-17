let fname = "Greens";
fname = "Mordern";
console.log(fname);

// Const is a static variable which cannot be changed after assigned
const lname = "Technology";
//lname = "Yes"; // this cannot be change
console.log(lname);

var location = "Avadi";
location = "OMR";
console.log(location);

// block of scope
let age = 18;
// block of scope
if (age>=18){
    var result = true;
    console.log(result);
}
if (age>=18){
    let fail = false;
    console.log(fail)
}
if (age>=18){
    const Pass = true;
    console.log(Pass);
}

console.log(result);
// console.log(fail);
// console.log(Pass);

// Task 1: User Login Status 

//  Requirement 

// User name should not change

// Login count should change

// Error message should not leak outside block

const Username = "Jhonwick";

let logincount = 0;

if (Username === "Jhonwick"){
    logincount++;
    console.log("Login Success")
} else {
    let errormessage = "Invalid User Name";
    console.log(errormessage);
}
console.log("User: ", Username);
console.log("Login Count: ", logincount);

// Task 2: Loop Bug Fix 

//  Requirement 

// Print correct test case numbers after delay

for (var i=0; i<=5; i++){
setTimeout(function(){
    console.log("Test case :", i);
},1000);
}

// Task 3: Shopping Cart Total
// Requirement

// GST value fixed

// Price changes

// Temporary discount inside block

//fixed rate
const GST_rate = 0.5;

//price 
let price = 1000;

if (price>500){
    let discount = 100;
    let Price = price - discount;
    // finalPrice += finalPrice * GST_rate;
    console.log("Final price after GST",  Price);
}
let total = price*GST_rate;
console.log("originalPrice", price);



// Task 4: Fix Redeclaration Error
// ❌ Error

let Status = "Active";
if (Status === "Active"){
    let status = "Logged in";
    console.log("status");}
Status = "Inactive";
console.log(Status);


