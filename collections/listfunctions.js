let country = ["India", "China", "Japan"]

console.log(country);
console.log(typeof country);
console.log(country.length);
console.log(country[1]);

let grnames=["Parthasarathy"];
console.log(grnames); //this will display an empty output since there is no value enterd in the array list
let totalLength = grnames.length;
console.log(totalLength);
grnames.push("Vidhya");
grnames.push("Sundar");
grnames.push("Jeeo");
grnames.push("Seshadri");
grnames.push("Shanthi");
console.log(grnames);
grnames.shift(); //shift will remove the first value from the array
// console.log(grnames);
// grnames.unshift("Jeeo"); //unshift will add value to the first index in the array
console.log(grnames);
grnames.pop();
console.log(grnames); //pop will remove the last value from the array

let mergedArrays = grnames.concat(country);
console.log(mergedArrays);

let ascendingOrder = mergedArrays;
// reverse the array

console.log(grnames.reverse());

// ascrnding order

console.log(grnames.sort());

console.log(mergedArrays.sort());

// check elemert if exist

let result=mergedArrays.includes("Japan")
console.log(result);

let output=mergedArrays.includes("America");
console.log(output);

// index of

let position = mergedArrays.indexOf("Seshadri");
console.log(position);

// iteration

 for (i=0; i<ascendingOrder.length; i++){
     console.log(ascendingOrder[i]);
 }



 for (i=ascendingOrder.length-1; i>=0; i--){
     console.log(ascendingOrder[i]);
 }
