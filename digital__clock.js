const clock = document.getElementById('clock');
//const clock =document.querySelector('#clock');
const date = document.getElementById('date');

setInterval(function(){
    let time = new Date();
    let current_date = new Date();
    clock.innerHTML = time.toLocaleTimeString();
    date.innerHTML = current_date.toLocaleDateString();
},1000);