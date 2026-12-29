function setUsername(username){
  this.username = username;
  console.log("called");
  
}

function createUser(username,email,password){

  
  setUsername.call(this,username);
  
  this.email = email;
  this.password = password;
}

const User1 = new createUser("Harshit","harshit@abc.com","12345");

console.log(User1);
