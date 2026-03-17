// class payment{
//     constructor(mode1, mode2){
//     //     console.log("Default constructor or non paramaterized constructor");
//     this.mode1 = mode1;
//     this.mode2 = mode2;
//     // }

// }
// //let obj1 =  new PaymentAddress;

// }
// let obj1 = new payment("gpay", "debit card");
// console.log(obj1.mode1);

// class student{
//     constructor(stdname, stdage){ //parameter 
//         console.log("Parameterized constuctor");
//         console.log(stdname, stdage);
//         this.stdAddress();  // this keyword is used to call and refer the object inside a class
//     }
//     stdAddress(){
//         console.log("Chennai");
//     }
// }
// new student("Sundar", 29); //parameter values , new will allocate memory

// class payment{
//     constructor(mode1, mode2){
//         console.log("Payment Method");
//         console.log(mode1, mode2);
//         this.mode1 = mode1;
//         this.mode2 = mode2;
//         this.paymentLocation();
//     }
//     paymentLocation(){
//         console.log("Payment Completed in Chennai");
//     }

// }
// new payment("Gpay", "Card");


class Electronics {
    constructor(brand, price) {   // parameters
        console.log("Parameterized constructor");
        console.log("Brand:", brand, "Price:", price);

        this.brand = brand;
        this.price = price;

        this.warrantyDetails();   
    }

    warrantyDetails() {
        console.log("1 Year Warranty");
    }
}


new Electronics("Samsung", 45000);


