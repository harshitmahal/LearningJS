class User{
  constructor(username,email,password){
    this.username = username;
    this.email = email;
    this.password = password;
  }

  // User(username,email,password){
  //   this.username = username;
  //   this.email = email;
  //   this.password = password;
  // }

  encryptPassword(){
    return `${this.password}abc`;
  }

  changeUsername(){
    return `${this.username.toUpperCase()}`
  }
}
const Harshit = new User("Harshit Mahal","harshit@google.com","1234567");

console.log(Harshit);
console.log(Harshit.encryptPassword());
console.log(Harshit.changeUsername());

