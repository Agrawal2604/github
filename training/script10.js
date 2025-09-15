//ES6 classes:
//1way class declaration:
class Person {
    constructor(name) {
        this.name = name;
    }
    intro1() {
        console.log(this.name)
    }
}
const rahul = new Person('rahul');
const ram = new Person('ram');
console.log(rahul);
console.log(ram);

//private properties and method:
//class Person1 {
//  #age;
//constructor(name, age) {
//  this.name = name;
//this.#age = age;
//}
//intro1() {
//  console.log(this.name)
//}
//}
//const Rahul = new Person1('Rahul', 24);
//const Ram = new Person1('Ram');
//console.log(Rahul.#age);
//console.log(Ram);

//INHERITANCE:
class Parent {
    constructor(name) {
        this.name = name;
    }
    accessName() {
        console.log('this is child method')
    }
}
class Child extends Parent {
    constructor(name, age) {
        super(name)
        this.age = age;
    }
}

const newChildInstance = new Child('test', 24);
console.log(newChildInstance)
console.log(newChildInstance.accessName());

//create a movie class with methods like add movie delete and search for particular movie using inheritance:
class Movies {
    #movies = []; //private field
    addmovie(name) {
        this.#movies.push(name);
    }
    getmovie() {
        return this.#movies;
    }
    deleteMovie(id) {
        const index = this.#movies.findIndex((movie) => movie.id === id);
        this.#movies.splice(index, 1);
    }
}
const movies = new Movies();
console.log(movies);
console.log(movies.addmovie({ id: 1, name: 'batman', year: 2008 }));
console.log(movies.deleteMovie(1));
console.log(movies.getmovie());

//GETTERS AND SETTERS:
//GETTERS => READ OPERATION
//SETTERS => WRITE OOPERATION
//BOTH ARE DEFINED LIKE METHOD BUT WE CALL BOTH AS A PROPERTY:

class RandomUser {
    constructor(name) {
        this.name = name;
    }
    //defining static method in the class 
    static runOnClass() {
        console.log('hello')
    }
    get getname() {
        return this.name.split(' ').reverse().join(' ')
    }
    set setname(name) {
        if (name.length > 5) {
            this.name = name;
        } else {
            console.log('please enter name longer that 5 character');
        }
    }
}
const test = new RandomUser('TEST KUMAR');
console.log(test);
console.log(test.getname);
test.setname = 'KUMAR TEST'
console.log(RandomUser.runOnClass())

//INSTANCE METHOD AND STATIC METHOD:
//Date.now
//array.now

//SCOPE CHAINING:
function outer(){
const a = 5;
function inner(){
    function innernested()
    {
        console.log(a);

    }
    innernested();
}
inner();
}
outer();

//CLOSER FUNCTION
function newdemo()
{
    const a=5;
    return function(){
        console.log(a)
    }
}
const fn = newdemo()
fn()

