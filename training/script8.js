const form = document.getElementById('form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log('form is submitted');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  console.log(email.value, password.value);
  const data = {
    email: email.value,
    password: password.value,
  };
  console.log(data);
});

const btn  = document.getElementById('btn');
btn.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')){
        btn.textContent = 'light';
    } else{
        btn.textContent='dark';
    }
});

//asyn code:
console.log('1');
setTimeout(()=>{
    console.log('settimeout is running')
},4000);
console.log(window)

//asyn code:
const intervalId = setInterval(()=>{
    console.log('this will run after each 2 sec')
},2000);

//ASYNC CODE PATTERN => CALLBACK,PROMISES,SETTIMEOUT,SETINTERVAL
//PROMISE STATES = PENDING,FULLFILLED AND REJECT
//HOW TO CREATE A PROMISE:
const promise=new Promise((resolve,reject)=>{
let success;
if(success){
    resolve('data')
 } else{
        reject('not found')
}
});
promise.then((data)=>console.log(data)).catch((err)=>console.log(err)).finally(()=>console.log('this will run for both fulfilled and rejected'));

//fetch
const result = fetch('https://jsonplaceholder.typicode.com/todos');

result
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
    data.forEach((el) => {
      const h1 = document.createElement('h1');
      h1.textContent = el.title;
      const h4 = document.createElement('h4');
      h4.textContent = el.completed;
      if (el.completed) {
        h4.style.backgroundColor = 'green';
      } else {
        h4.style.backgroundColor = 'red';
      }
      document.body.appendChild(h1);
      document.body.appendChild(h4);
    });
  });

  //data fetching
  fetch('https://randomuser.me/api/')
  .then((res)=>res.json())
  .then((data)=>console.log(data));