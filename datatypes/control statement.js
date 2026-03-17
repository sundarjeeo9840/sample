// conditional statement -> <, >, <=, >=, ==, !=

// let age=17;
// if (age>=18){
//     console.log("eligible");
// }
// else{
//     console.log("not eligible");
// }

// let mark=74;
// if (mark>=90 && mark<=100){
//     console.log("Grade A+");
// }
// else if(mark>=80 && mark<=89){
//     console.log("Grade A");
// }
// else if(mark>=70 && mark<=79){
//     console.log("Grade B");
// }
// else if(mark>=60 && mark<=69){
//     console.log("Grade C");
// }
// else if(mark>=50 && mark<=59){
//     console.log("Grade D");
// }
// else if(mark>=40 && mark<=49){
//     console.log("Grade E");
// }
// else{
//     console.log("fail");
// }

let customeramount = 800;
let MRPamount = 100;


let balanceamount = MRPamount - customeramount;
if (customeramount < MRPamount){
    
    console.log("You need to pay " +balanceamount +" to collect the product")
}
else if(customeramount > MRPamount){
    if (balanceamount)
    console.log("Kindly get back your " +balanceamount +" rs")
}
else if(customeramount == MRPamount){                                                                                                                                                                                                                                                              

                                                                                                                                                                                                                                                                                                                         
    console.log("get your product delivered")
}

// let CustAmt = 500;
// let MRP=100;

// if ( CustAmt>MRP)
// {
//     k=CustAmt-MRP;
//     console.log("Kindly get your balance",k);
// }
// else if (MRP>CustAmt)
// {
//     k=MRP-CustAmt;
    
//     console.log("You need to pay",k,"balance to collect the product");

// }
// else if (CustAmt==MRP)
// {
//     console.log("product delivered");
// }
// else
//     {
//     console.log("ERROR");
// }

// let CustomerAmt = 500;
// let Mrp = 100;

// // Calculate the difference/balance
// let balance = Mrp - CustomerAmt; // Positive for deficit, Negative for surplus (change)

// if (CustomerAmt === Mrp) {
//     // Case 1: Amount paid is exactly equal to the price.
//     console.log("product delivered");

// } else if (CustomerAmt < Mrp) {
//     // Case 2: Customer paid less than the MRP (Deficit)

//     if (balance === 10) {
//         // Specific case mentioned in the comments
//         console.log(`u need to pay bal ${balance} rs to collect the product`);
//     } else {
//         // General deficit message
//         console.log(`u need to pay bal ${balance} rs to collect the product`);
//     }

// } else { // CustomerAmt > Mrp
//     // Case 3: Customer paid more than the MRP (Surplus/Change)
//     let change = CustomerAmt - Mrp;

//     if (change === 200) {
//         // Specific case mentioned in the comments
//         console.log(`kindly get u bal amt ${change} rs`);
//     } else {
//         // General change message
//         console.log(`kindly get u bal amt ${change} rs`);
//     }
// }