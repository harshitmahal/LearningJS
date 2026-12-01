// document.querySelector('#clock');

//Another way of doing this is =>

  const clock = document.getElementById('clock');


  setInterval(function(){
    let date = new Date();
  // console.log(date.toLocaleTimeString());
  clock.innerHTML = date.toLocaleTimeString();

  },1000);
  