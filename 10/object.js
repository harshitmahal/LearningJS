function multiplyby5(num){
  return num*5;
}
// console.log(multiplyby5(5));
// console.log(multiplyby5.prototype);

function createUser(name,price){
  this.name = name;
  this.price = price;
}

createUser.prototype.increment = function(){
  return this.price++;
}

createUser.prototype.printMe = function(){
  console.log(`Price is ${this.price}`);
}

const chai = new createUser("chai", 25);
const Tea = new createUser("tea", 250);

chai.printMe();


