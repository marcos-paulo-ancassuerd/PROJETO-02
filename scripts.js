
function  generateNumber(){

 const min = Math.ceil(document.querySelector('.input-min').value);
    const max = Math.floor(document.querySelector('.input-max').value);

const resutl = Math.floor(Math.random() * (max - min + 1)) + min;

alert(resutl);


console.log(min, max);

}
   

