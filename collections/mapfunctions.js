let movies = new Map();

movies.set('movie name', "War");
movies.set('movie releaseyear', 2019);
movies.set('movie actor name', "Hrithik Roshan");
movies.set("Enthiran", 'movie name1');
movies.set( 2009, 'movie releaseyear1');
movies.set("RajiniKanth", 'movie actorname1');
// movies.set('movie name1', "Enthiran");
// movies.set('movie releaseyear1', 2009);
// movies.set('movie actorname1', "RajiniKanth");

console.log(movies);

let value = movies.get('movie actor name');
console.log(value);
let result =  movies.has('movie name1');
console.log(result);

let listofValues = movies.entries();
console.log(listofValues);
for(let [key, value] of listofValues){
    console.log(key, ";", value);
}

let key = movies.keys();
console.log(key);

let val = movies.values();
console.log(val);

// iterate using for / if

// if (typeof value == 'movie releaseyear'){
//     console.log("found numeric value at ${key}: ${value}");
// }


// if (typeof value == "War"){
//     console.log("movies is in the list");
// }
// else{
//     console.log("No movie found !")
// }

let moviekeys = movies.keys();

for (let key of moviekeys){
    if(key.includes('movie name')){
console.log("Found a movie name: ", +key);
    }
    else{
console.log("Movie not found: ", +key);
    }
    
}