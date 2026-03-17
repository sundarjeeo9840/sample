// let foodPromise = new Promise((resolve, reject)=>{
//     let foodReady = true;
//     if(foodReady){
//         resolve("food is ready");
//     }
//     else{
//         reject("food not ready");
//     }
// });

// let result =  await foodPromise;
// console.log(result);


// // let result = await foodPromise;
// // console.log(result); // output with error

// // using function

// async function eatFood() {
//     try{
//         let result = await foodPromise;
//         console.log(result);
//     }
//     catch(error){
//         console.log(error);
//     }

    
// }
// eatFood(true);
// eatFood(false);



// Waiting
// Fullfilled
// Rejected

function foodPromise(foodReady){

    return new Promise((resolve,reject)=>{

        if(foodReady){
            resolve("food is ready");
        }
        else{
            reject("food not ready");
        }
    });
}

// let result = await foodPromise;
// console.log(result); // Output with Error

// using function

async function eatFood(userInput){
    try{
        let result = await foodPromise(userInput);
        console.log(result);
    }
    catch(error){
        console.log(error);
    }  
}
eatFood(true);
eatFood(false);