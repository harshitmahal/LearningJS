// const PromiseOne = new Promise(function(resolve,reject){
//   setTimeout(function(){
//     console.log("Async Task Completed");
//     resolve();
//       },1000);
// })
// PromiseOne.then(function(){
//   console.log("Promise Consumed");
// });

// new Promise(function(resolve,reject){
//   setTimeout(function(){
//     console.log("Async Task 2 Completed");
//     resolve();
//   },1000);

// }).then(function(){
//   console.log("Async 2 resolved");
// })

// const PromiseThree = new Promise(function(resolve,reject){
//   setTimeout(function(){
//     resolve({username:"Harshit Mahal", age : 21, nationality:"Indian"})
//   },1000);
// });
// PromiseThree.then(function(user){
// console.log(user);

// });

// const PromiseFour = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     let error = true;
//     if (!error) {
//       resolve({ username: "Vansh", password: "1234" });
//     } else {
//       reject("ERROR:Something went wrong");
//     }
//   }, 1000);
// });

// PromiseFour.then(function (user) {
//   console.log(user);
//   return user.username;
// })
//   .then((username) => {
//     console.log(username);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(()=>{console.log("PromiseFour is either resolved or rejected")});

// const promiseFive = new Promise(function(resolve,reject){
//   setTimeout(function(){
//     let error = true;
//     if(!error){
//       resolve({username:"Harshit_Mahal",password:"Nothing@123"});
//     }
//     else{
//       reject("ERROR:Something went wrong");
//     }

//   },1000);
// })

// async function consumePromiseFive(){
//       try {
//         const response = await promiseFive;
//         console.log(response);
//       } catch (error) {
//         console.log(error);
        
//       }
// }
// consumePromiseFive();

// async function getAllUsers(){
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");  
//   const data = await response.json();
//   console.log(data);
    
//   } catch (error) {
//     console.log("Error: ",error);
    
//   }

// }
// getAllUsers();


fetch("https://jsonplaceholder.typicode.com/users")
.then((response)=>{
  return response.json()
})
.then((data)=>{
  console.log(data);
  
})
.catch((error)=>{console.log(error)})