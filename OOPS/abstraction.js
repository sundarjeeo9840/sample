class car{
    start(){
        this.#engineStart();
    }
    // # private /**
    //  * 
    //  */
   #engineStart(){
    console.log("Engine started successfully");

        
    }
}
let obj1 = new car;
obj1.start();


class mobile{
    unlock(){
        this.#mobileunlock();
    }
    #mobileunlock(){
        console.log("Mobile unlocked with valid OTP");
    }
}
let obj2 = new mobile;
obj2.unlock();


class Bankaccount{
    withdraw(amount){
        if(this.#validatePIN()){
            console.log(`${amount} withdrawn successfully`);
        }
        else{
            console.log("Invalid PIN. Transaction failed");
        }
    }
    #validatePIN(){
        return true;
    }
}
let account = new Bankaccount();
account.withdraw(2000);