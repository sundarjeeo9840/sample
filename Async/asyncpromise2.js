// let result = new Promise((resolve,reject)=>{
// let stdMark = false;
// if(stdMark){
// resolve("Pass");
// }
// else{
//     reject("Fail");
// }
// }
// );

// // result.then((msg)=>{
// // console.log(msg);
// // }).catch((error)=>{
// // console.log(error);
// // });

// // Exception Handling --> try catch block
// async function checkResult(){
//     try {
//     console.log("Website Launched");
//     let data = await result;
//     console.log(data);
//     console.log("Close the browser");  
//     } catch (error) {
//         console.log(error);
//     }
   
// }

// checkResult();


/// try task

// // create promise
// const orderFood = new Promise((resolve, reject) => {
//     const foodReady = true;
//     if (foodReady){
//         resolve(" here is your pizza!");

//     } else {
//         reject("sorry, Pizza out of stock!:)");
//     }
// });
// // use promisee
// orderFood
// .then(result => console.log(result))
// .catch(error => console.log(error));


// method 2

// function getFood(){
//     orderFood
//     .then(food => console.log(food))
//     .catch(error => console.log(error));
// }

// // async / wait

// async function getFood() {
//     try{
//         const food = await orderFood;
//         console.log(food);
//     } catch (error) {
//         console.log(error);
//     }
// }

// Task 1: Simple Promise
// Create a promise called orderCoffee that:
// Waits 2 seconds
// Resolves with message "Coffee is ready"
// Print the message using .then()

// const orderCoffee = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("coffe is ready");
//     }, 2000);
// }
// );
// orderCoffee.then(message => {
//     console.log(message); // to print message after 2 sec - coffe is ready
// }); 

// Task 2: Convert Promise → async/await
// Using the promise from Task 1:
// Create an async function
// Use await to get the result
// Print the result

const orderCoffee = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("coffe is ready");
    }, 2000);
});
async function getCoffee() {
    const result = await orderCoffee;
    console.log(result);
    
}

// calling the fcunction
getCoffee();

// Task 3: Sequential Async Execution
// Create an async function testFlow:
// Step 1: Wait 1 sec → print "Open browser"
// Step 2: Wait 1 sec → print "Open page"
// Step 3: Wait 1 sec → print "Login success"
// Note: use await with setTimeout wrapped in Promise

function delay(ms, message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(message);
        }, ms);
    });
}

async function testFlow() {
    const step1 = await delay(1000, "open browser");
    console.log(step1);
    const step2 = await delay(1000, "open page");
    console.log(step2);
    const step3 = await delay(1000, "login success");
    console.log(step3);
}
testFlow();


// Task 4: Error Handling with async/await
// Create an async function fetchData:
// Inside try, await a promise that rejects
// Catch the error and print "API failed"


const apiCall = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject("error: server returned 500 error message0");
    }, 1000);
});

async function fetchData() {
    try {
        const data = await apiCall;
        console.log(data);
    } catch (error) {
        console.log("API failed");
        console.log("Error details:", error );
    }
    
}
fetchData();