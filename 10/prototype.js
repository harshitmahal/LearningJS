let myHeros = ["thor", "spiderman"];

let heroPower = {
  thor:"Hammer",
  spiderman:"sling",

  getSpiderPower : function(){
    console.log(`Spidy power is ${this.spiderman}`);
  }
}
// heroPower.getSpiderPower();

Object.prototype.harshit =function(){
    console.log("Hi From Harshit");
}
// heroPower.harshit();
// myHeros.harshit();

Array.prototype.ssupHarshit = function(){
  console.log("Wassup guys");
}

// myHeros.ssupHarshit();

//INHERITANCE

const user = {
  name:"Harshit",
  email:"abc@google.com"
}

const Teacher = {
  makeVideo : true
}

const TeachingSupport = {
  isAvailable : false
}

const TAsupport = {
    makeAssignment : "JS assignment",
    fullTime : true,
    __proto__: TeachingSupport

}
Teacher.__proto__ = user;

//Modern Syntax
Object.setPrototypeOf(TeachingSupport,Teacher);

let userName = "Harshit   ";

String.prototype.trueLenght = function(){
  console.log(`${this}`);
  console.log(`True lenght is:${this.trim().length}`);
}

userName.trueLenght();

"Vansh  ".trueLenght();