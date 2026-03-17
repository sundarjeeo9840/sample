// Task 1
// Create an object person with a property name. Add a method showName that prints the name using this.

const person = {
    name : "Sundar", // property of the object
    showName: function(){ // showname - method
        console.log(this.name); // object name
    }


}
person.showName();

// Task 2
// Create an object phone with properties brand and price. Add a method showDetails that prints both properties using this.

const phone = {
    brand : "iPhone",
    price : 79999,
    showDetails: function(){
        console.log("Brand:", this.brand);
        console.log("Price:", this.brand);

    } 
};
phone.showDetails();

// Task 3
// Create two objects student1 and student2 with a property name. Both should have a method display that prints the name using this. Call the method 
// for both objects.

const student1 = {

    name : "Vin",
    display: function(){
        console.log(this.name);

    }


}
const student2 = {
    name: "disel",
    display: function(){
        console.log(this.name);
    }
}
student1.display();
student2.display();

// Task 4
// Create an object car with property model. Assign its method showModel to a variable and call it. Observe what this refers to.

const car = {
    model : "Corolla Altis", 
    showModel : function(){
        console.log(this.model);
    }
}
const show = car.showModel;
show.call(car);

// Task 5
// Create an object book with a property title and a method showTitle. Inside this method, create a normal nested function that tries to print title using 
// this.

const book = {

    title : "A Creepy Woods!......",
    showTitle : function(){
        const self = this;
        function nestedFunction(){
            console.log(self.title);

        }
        nestedFunction();
    }

}
book.showTitle();
// Task 6
// Repeat Task 5, but use an arrow function inside the method to print title using this.

const book2 = {
    title: "A Creepy Woods!.......",
    showTitle: function() {
        const nestedFunction = () => {
            console.log(this.title); 
        };
        nestedFunction();
    }
};

book2.showTitle();


// Task 7
// Create an object counter with property count = 0 and a method increment that increases count using this. Call the method multiple times and print count.


const counter = {
    count: 0,
    increment: function() {
        this.count++;
    }
};


counter.increment();
counter.increment();
counter.increment();

console.log(counter.count); 


counter.increment();
counter.increment();

console.log(counter.count);

// Task 8
// Create a Car object with properties brand and speed. Add methods accelerate and brake that change speed using this. Call the methods and print 
// the updated speed.

const Car = {
    brand: "Toyota",
    speed: 0,
    accelerate: function() {
        this.speed += 10;
        console.log(`Accelerating... Current speed: ${this.speed} km/h`);
    },
    brake: function() {
        this.speed -= 10;
        if (this.speed < 0) {
            this.speed = 0; 
        }
        console.log(`Braking... Current speed: ${this.speed} km/h`);
    }
};


console.log(`Initial speed: ${Car.speed} km/h`);

Car.accelerate(); 
Car.accelerate();
Car.accelerate(); 

console.log(`Current speed: ${Car.speed} km/h`); // 
Car.brake();
Car.brake(); 

console.log(`Final speed: ${Car.speed} km/h`); 