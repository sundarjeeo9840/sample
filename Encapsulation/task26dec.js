// Task 1: Student Marks (Private Variable)

// Requirements :

// Create a class Student
// Use a private variable #marks
// Create methods:
// setMarks(m)
// getMarks()
// Do not allow marks less than 0 or greater than 100

class Student{
    #Marks; //private variable
     
    constructor(initialmarks){
        this.setmarks(initialmarks);
    }
    setmarks(m){
        if (m>=0 && m<=100){
            this.#Marks = m;
            console.log('Marks updated to: ${this.#Marks}');

        }
        else{
            console.log("Invalid entry: Marks must be between 0 and 100");
        }

    }
    getMarks(){
        return this.#Marks;
    }
}
let Student1 = new Student(85);
Student1.setmarks(120);
Student1.setmarks(-5);
Student1.setmarks(92);
console.log("final marks: ", Student1.getMarks());


//Task 2: Mobile Phone Lock System

// Requirements :
// Create class Mobile
// Private variable #pin
// Methods:
// unlock(pin)
// changePin(oldPin, newPin)
// Direct access to #pin should be not allowed

class Mobile{
    #pin;
    constructor(initialPin){
        this.#pin = initialPin;
    
    }
    unlock(pin){
        if (pin == this.#pin){
            console.log("Mobile unlocked successfully");
        }
        else{
            console.log("Wrong PIN");
        }


    }

changePin(oldPin, newPin){
    if (oldPin == this.#pin){
        this.#pin =  newPin;
        console.log("Pin changed")
    }
    else{
        console.log("Pin incorrect")
    }

}
}
let myPhone = new Mobile(1234);

myPhone.unlock(1234);        // Mobile unlocked successfully
myPhone.unlock(1111);        // Incorrect PIN

myPhone.changePin(1234, 5678); // PIN changed successfully
myPhone.unlock(5678);        // Mobile unlocked successfully
