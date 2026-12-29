class User{
  constructor(username){
    this.username = username;
  }

  logMe(){
      console.log(`Username is ${this.username}`)
  }
}
class Teacher extends User{
  constructor(username,email,password){
      
      super(username);
      this.email = email;
      this.password = password;
  }
  addCourse(){
    console.log(`A new course was added by ${this.username}`);
    
  }
}

const vansh = new Teacher("Harshit Mahal","harshit@google.com","1234567");
// vansh.addCourse();
// const tea = new User("masalaTea");
// tea.logMe();
// vansh.logMe();
console.log(vansh instanceof Teacher);
