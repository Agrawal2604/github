const form = document.getElementById('form');
const searchInput = document.getElementById('search');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const searchQuery = searchInput.value;
    console.log(searchQuery);
    fetch(`http://www.omdbapi.com/?s=${searchQuery}&apikey=b3722428`)
        .then((res) => {
            return res.json();
        })
        .then((data) => console.log(data))
        .catch((err) => console.log(err))
        .finally(() => {
            btn.textContent = 'Search';
        });
});

async function fetchData() {
    const res = await fetch('https://randomuser.me/api/');
    const data = await res.json();
    console.log(data);
    fetchData();
}

console.log('1');
Promise.resolve('hello').then((data) => {
    console.log(data)
})
setTimeout(() => {
    console.log('timer');
}, 0);
console.log('2');


//event loop,callback queue,microstask queue,callstack;
//OOPs CONCEPT
const side = 4
function generateSquare(side) {
 console.log(`square has ${side}`);
}

generateSquare(side);

//side value =>

const obj = {
  side: 4,
  generateSquare: function () {
    console.log(`square has ${this.side}`);
  },
};

//factory function 
function genrateNewsquare(side){
return {
    side : side ,
    generateSquare: function () {
        console.log(`square has ${this.side}`);
      },
}
}
console.log(genrateNewsquare(1));
console.log(genrateNewsquare(2));


///constructor function
// IMP:what is imp of new keyword in constructor
function Person(firstName)
{
    this.firstName = firstName
}
const test = new Person('himanshi');
console.log(test);


function Student(name, rollNo, department) {
  this.name = name;
  this.rollNo = rollNo;
  this.department = department;
  this.intro = function () {
    console.log(
      `my name is ${this.name} roll no ${this.rollNo} departement ${this.department}`
    );
  };
}
const Aman = new Student('Aman', '3424cs', 'CSE');
const Rahul = new Student('Rahul','3524ec','EC');
console.log(Rahul);
console.log(Aman);
console.log(Aman.intro());
Student.prototype.test = function () {
  console.log(
    'this is test set on prototype which going to share for each student instance'
  );
};
Aman.test();
Rahul.test();
// const newarr = new Array(1,2,3);
// console.log(newarr)

//adding a new method on the array prototype
Array.prototype.hi = function(){
    console.log('this is random method hi');

}
console.log([1,2,3].hi())


const obj2 ={
    age:'24'
}
const obj1 = {
    firstName : 'test',
    __proto__:obj2
}
console.log(obj1);
console.log(obj1.age);

const ob1 = {
    firstName : 'test'
}
const ob2 ={
    age:'24',
    __proto__:ob1
}
console.log(ob2);
console.log(ob2.firstName);

class Person1{
    constructor(name,age){
        this.name=name,
        this.age=age
    }
}
const Ram = new Person1('Ram','34')
console.log(Ram);

const firstname = 'himanshi';

const obj3 = {
  firstname, //if key and value have same name we can use directly
  intro: function () {
    console.log(this.firstname);
  },
  intro1() {
    console.log(this.firstname);
  }, //new way of writing method in the object
};
console.log(obj3);

