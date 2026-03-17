let arr = ["China", "India", "France", "India"]
console.log(arr);
let country = new Set(["China", "India", "France", "India"]);
country.add("Japan");

let totalLength = country.size;
console.log(totalLength);
console.log(country);

let result = country.has("japan");
console.log(result);

country.delete("France");
console.log(country);
const Jointext = ["True", 1, "function"];
let text = Jointext.join(";");
console.log(text);

for (i of country){
console.log(i);
}
