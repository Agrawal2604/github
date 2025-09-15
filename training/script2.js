console.log(printname("Himanshi"));
function printname(name) {
    return `my name is ${name}`;
}
//console.log(sum());
const sum = function(a, b) {
    return a + b;
}
const subs = (a,b) => {
    return b-a;
}
const greet = name =>  `my name is ${name}`;
//    const a = 5
console.log(greet("Himanshi"));
const multiply = (a, b) => {
    const c = 5;
    return b - a;
}
let user = null;
if(user){
console.log('hello');
}
let use = null;
if(1){
    console.log('hello');
}
const username = prompt('Enter username')
const isloggedIn = confirm('is you want to login?')
if(username === 'himanshi26')
{
    alert('login successful')
}
//const accessname = prompt('Enter access name')
//const isadminAccess = confirm('is you want to login as admin?')
//if(isadminAccess && accessname === 'admin123')
//{
  //  alert(' is admin allow all access')
//}
//const iseditingAccess = confirm('is you want to login as editor?')
//if(iseditingAccess && accessname === 'editor123')
//{
   // alert('editor login successful')
//}


user? console.log('show user'): console.log('show spinner')
const action='login'
switch(action){
    case 'login':
        console.log('user is login');
        break;
    case 'logout':
        console.log('user is logout');
    case 'buying':
        console.log('user is buying something');
        break;
        default:
            console.log('enter correct action');
}
const emoji = 'laugh';
switch(emoji){
    case 'laugh':
        case 'happy':
            console.log('user is happy and laughing');
}
const test = () => 'test'
const jsArry = ['phone',0,null,undefined,true,'test'];
console.log(jsArry[0]);
console.log(jsArry[jsArry.length -1]);
console.log(jsArry.length);
console.log(typeof jsArry); 

const details = {
    firstname : 'TEST' ,
    age : 20,
    friends : ['test1','test2'],
    address : {
        pincode : 123456,
        city : 'JAIPUR'         
    }
};
alert(details.firstname)
console.log(details.firstname);
console.log(details.age);
console.log(details.friends[details.friends.length - 1])
details.firstname = 'HIMANSHI';
console.log(details);
const a = 'age';
console.log(details[a]);

const hasProperty = (obj, prop) => {
    return obj.hasOwnProperty(prop);
};
const person = { name: "Alice", age: 30 };
console.log(hasProperty(person, "name")); // true
console.log(hasProperty(person, "gender")); // false
