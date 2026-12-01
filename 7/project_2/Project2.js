const form = document.querySelector('form');

form.addEventListener('submit',(e)=>{
  e.preventDefault();

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const result = document.querySelector('#results');
  const result2 = document.querySelector('#result2');

  const bmi =  (weight / ((height * height)/10000)).toFixed(2);
  result.innerHTML=`<span>${bmi}</span>`;

  if(bmi < 18.6){
    result2.innerHTML=`<span>Under Weight</span>`;
  }
  if(bmi >= 18.6 && bmi<=24.9){
    result2.innerHTML=`<span>Normal</span>`;
  }
  if(bmi >24.9){
    result2.innerHTML=`<span>Over Weight</span>`;
  }
  }
);