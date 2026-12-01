const buttons  = document.querySelectorAll(".color");
const body = document.querySelector("body");

buttons.forEach((color)=>{
  color.addEventListener('click',(e)=>{
    console.log(e.target);

    
    // if(e.target.id === 'gray'){
    //   body.style.backgroundColor = e.target.id;
    // }
    // else if(e.target.id === 'white'){
    //   body.style.backgroundColor = e.target.id;
    // }
    // else if(e.target.id === 'yellow'){
    //   body.style.backgroundColor = e.target.id;
    // }
    // if(e.target.id === 'blue'){
    //   body.style.backgroundColor = e.target.id;
    // }

    switch(e.target.id){
      case 'gray':
        body.style.backgroundColor = e.target.id;
        break;
      case 'white':
        body.style.backgroundColor = e.target.id;
        break; 
      case 'blue':
          body.style.backgroundColor = e.target.id;
          break;
      case 'yellow':
            body.style.backgroundColor = e.target.id;
            break;     
      default:      
          
      }
  });
  
})