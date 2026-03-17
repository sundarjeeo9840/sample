// class RBI{

//  approve(){
// console.log("Approved")
// }

// }

// class Axis extends RBI{
//     bankInfo(){
//         console.log("Axis Here........");
//     }
//     bankInfo(duplicate){
//         console.log("Axis Here!", duplicate)
//     }

// }

// class SBI extends Axis{
// bankInfo(){
//     super.bankInfo("Hey Parameter!....");
//     super.bankInfo("Error");
//     super.bankInfo("SBI Here");
// }
// }
// let obj = new SBI;
// obj.bankInfo();
// obj.approve();


// class HiringManager{
//     approve(){
//         console.log("Steve Jobs");
//     }
// }

// class Jhon extends HiringManager{
//     Empinfo(){
//         console.log("Jhon Here!..");
//     }
// }
// class Sundar extends HiringManager{
//     Empinfo(){
//         super.Empinfo("Sundar Here....");
        
//     }
// }
// let obj3 = new Sundar;
// obj3.Empinfo();
// obj3.approve();

class HiringManager {
    approve() {
        console.log("Approved by Hiring Manager");
    }
}

class Jhon extends HiringManager {
    approve() {
        console.log("Approved by Jhon");
    }
}

class Sundar extends HiringManager {
    approve() {
        super.approve(); // calls parent method
        console.log("Approved by Sundar");
    }
}

let obj3 = new Sundar();
obj3.approve();