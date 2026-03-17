let branchname = "Greens";
let location = "Avadi";
let newLocation = "Avadi";

console.log("welcome" + branchname + "welcome" + location);
console.log(location+branchname);

console.log(branchname.concat(location));

let totalLength =  branchname.length;
console.log(totalLength);

let greeting = "  Welcome....";
console.log(greeting);

let newData = greeting.trim();
console.log(newData);

console.log(branchname.toUpperCase());

let result =  newLocation.toUpperCase() == location.toUpperCase();
console.log(result);

// loose quality

console.log(5 == "5");

// strict quality

console.log(5 === "5")