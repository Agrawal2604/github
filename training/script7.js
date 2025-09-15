const headingFirst = document.getElementById('heading');
console.log(headingFirst);
console.log(headingFirst.className);
//headingFirst.className = 'new_heading'
console.log(headingFirst.classList);
headingFirst.classList.add('new_heading');

headingFirst.classList.remove('head')
console.log(headingFirst.classList)

//get attribute ;
console.log(headingFirst.getAttribute('class'));

//set attribute ;
headingFirst.setAttribute('title', 'this is a heading')

//remove atrribute ;
headingFirst.removeAttribute('title')

//applying style
headingFirst.style.color = 'red';;
headingFirst.style.backgroundColor = 'black';

const styles=[
    { propertyName:  'color',value:'red'},
   {propertyName:'backgroundcolor',value:'blue'}
];
styles.forEach(({propertyName,value})=>{
    console.log()
})

const container = document.createElement('div');
console.log(container)
container.textContent = 'lorem'
container.innerHTML=  `<p><span>hello</span></p>`
console.log(container)
document.body.append(container);

// const cardData = [{name : ''}]

const userData = [
  {
    name: 'test1',
    email: 'test1@gmail.com',
    designation: 'Support Engineer',
    profileUrl: 'https://myprofile.in',
    avatar : 'https://placehold.co/100x100'
  },
  {
    name: 'test2',
    email: 'test2@gmail.com',
    designation: 'Mern stack engineer',
    profileUrl: 'https://profile.in',
        avatar : 'https://placehold.co/100x100'
  },
];

//userData.forEach((el)=>{
    //const container = document.createElement("div");
    //container.innerHTML = `<h1 id = 'heading'>${el.name}</h1> <p>${el.email}</p>`
    //wrapperDiv.append(container);
//})

//const list = document.getElementById('list');
//const listItem = document.getElementById('li_third');
//const newli = document.createElement('li');
//newli.textContent = 'item2';
//console.log(newli);
//list.insertBefore(newli,listItem)
//list.removeChild(listItem)
//headingFirst.remove()

function buttonclick()
{
    if(document.body.style.backgroundColor = 'blue'){
        document.body.style.backgroundColor = '';
    }else{
        document.body.style.backgroundColor = 'red'
    }
}
const btn=document.getElementById('btn');
console.log(btn.onclick)

const firstName = document.getElementById('firstName');
console.log(firstName);

firstName.addEventListener('focus',function()
{
    console.log('input is focused');
    this.style.border='2px solid red';
    this.style.outline = 'none';
});

//blur add attributes:
firstName.addEventListener('blur',function()
{
    this.setAttributes('disabled','')
    console.log('blur is running')
    this.style.border='1px solid grey'
    this.setAttributes('placeholder','field is disabled')
});

firstName.addEventListener('input',function(event){
    console.log(event.target.value);
    const key = event.target.name;
    const data = {
    [key]:event.target.value,
    };
    console.log(data);
})

//create a password field if the password length is smalller than 8 character show password must be 8 character long use input event:
// Password field validation
password.addEventListener('input', function(event) {
    const value = event.target.value;
    if (value.length < 8) {
        password.textContent = 'Password must be 8 characters long';
    } else {
        password.textContent = '';
    }
    const key = event.target.name;
    const data = {
        [key]: value,
    };
    console.log(data);
});
