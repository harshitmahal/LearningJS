class user{
  constructor(username){
    this.username = username;
  }
  logMe(){
    console.log(`${this.username}`);
  }

 static createId(){
    return `123`;
  }
}

const harshit = new user("Harshit");
// console.log(harshit.createId());

class Teacher extends user{
  constructor(username,email){
     super(username);
     this.email = email;
  }
}
const mobile = new Teacher("iphone","iphone@google.com");
mobile.logMe();
