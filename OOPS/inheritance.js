// // class Student{
// //     stdName(){
// //         console.log("Sundar")
// //     }
// // }

// // //object creation
// // // let variableName/referencename = new Classname();

// // let call = new Student;
// // call.stdName();

// //multilevel inheritance

// class Student{
//     stdName(){
//         console.log("std Name: ", "Jhon");
//     }

// }
// class Staff extends Student{
//     stfDetails(){
//         console.log("Staff Name: ", "Peter");
//     }

// }

// class Locker extends Staff{
//     Secure(){
//         console.log("Grant");
//     }
// }

// let obj2 = new Locker;
// obj2.stdName();
// obj2.stfDetails();
// obj2.Secure();

// // single in heritance
// class Animal{
//     aniName(){
//         console.log("Animal Name: ", "dog");
    
//     }
// }
// class Bird extends Animal{
//     brdName(){
//         console.log("Bird Name: ", "Ostrich");
//     }
// }
// let x = new Bird();
// x.aniName();
// x.brdName();

// //multiple inheritance

// class Mobile{
//     mobName(){
//         console.log("Mobile Name: ", "iPhone");
//     }
// }
// class Tablet extends Mobile{
//     tabName(){
//         console.log("Tablet Name:L ", "Samsung");
//     }

    
// }
// class Laptop extends Tablet{
//     lapName(){
//         console.log("Laptop Name: ", "Asus Tuf");
//     }
// }
// let v = new Laptop();
// v.mobName();
// v.tabName();
// v.lapName();


// hierarchial inhertance

class HiringManager{
    approve(){
        console.log("Steve Jobs");
    }
}

class Jhon extends HiringManager{
    jhoninfo(){
        console.log("Approved!..");
    }
}
class Sundar extends HiringManager{
    sundarinfo(){
        console.log("Approved!..")
    }
}
let obj3 = new Sundar;
obj3.sundarinfo();
obj3.approve();
