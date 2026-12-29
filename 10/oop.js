const user = {
  username: "Harshit Mahal",
  id: 412,
  isSignedIn: true,

  // getUserDetails(){
  //   console.log(`Username is ${this.username} and the ID is ${this.id}`);
  // }

  getUserDetails: function () {
    console.log(`Username is ${this.username} and the ID is ${this.id}`);
  },
};

// console.log(user.getUserDetails());

function User(username, id, isSignedIn) {
  this.username = username;
  this.id = id;
  this.isSignedIn = isSignedIn;

  return this;
}
const userOne = new User("Harshit", 412, true);
const userTwo = new User("Vansh", 4, false);

console.log(userOne);
console.log(userTwo);
