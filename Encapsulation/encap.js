// class BankAccount{

//     #balanace; //Private Variable

//     constructor(amount){
//         this.#balanace = amount;
//     }

//     deposit(amount){
//       this.#balanace += amount;
//     }
//     withDraw(amount){
//         this.#balanace -= amount;
//     }

//     getBalance(){
//         return this.#balanace;
//     }

// }

// let obj1 = new BankAccount(1000);
// obj1.deposit(500);
// obj1.withDraw(1000);
// console.log(obj1.getBalance());


// class Products{
//     #balance;
   

//     constructor(quantity){
//         this.#balance = quantity;
//         //this.#history.push('Your account is opened with $${amount}');
//     }
//     newBooks(quantity){
//         this.#balance += quantity;
//         //this.#history.push('Deposited to your account: $${amount}'); 
//     }
//     removeoldBooks(quantity){
//         if (this.#balance >= quantity){
//         this.#balance -= quantity;
//         //this.#history.push('withdrew amount from your account : $${amount}');
//     }
// }
// showStatement(){
//     return this.#balance;
// }
// }
// let obj2 = new Products(1000);
// obj2.newBooks(5000);
// obj2.removeoldBooks(1500);
// console.log(obj2.showStatement());


class Products {
    #quantity;
    #lowStockThreshold = 500; // Warning level

    constructor(initialQuantity) {
        this.#quantity = initialQuantity;
    }

    // Restock the warehouse
    newBooks(amount) {
        this.#quantity += amount;
        console.log(`Restocked: +${amount} units.`);
    }

    // Sell or remove damaged books
    removeOldBooks(amount) {
        if (this.#quantity >= amount) {
            this.#quantity -= amount;
            console.log(`Removed: -${amount} units.`);
            
            // Check if we are running low
            if (this.#quantity < this.#lowStockThreshold) {
                console.warn("ALERT: Low stock! Please reorder soon.");
            }
        } else {
            console.error("Error: Not enough stock to fulfill this request!");
        }
    }

    // Get current stock level
    showStatement() {
        return `Current Inventory: ${this.#quantity} units`;
    }
}

let warehouse = new Products(1000);
warehouse.newBooks(500);         // Stock is 1500
warehouse.removeOldBooks(1200);  // Stock becomes 300 (Triggers Low Stock Alert)

console.log(warehouse.showStatement());

