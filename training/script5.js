const detail ={
    firstName : "test",
    age : 34,
}

//const{age , firstName} = detail;
const {age : agee , firstName:fname}=detail
console.log(agee , fname)

//function destructing in the case the function argument is an array
const getRoles = ([Role1,Role2]) => 
    console.log(Role1,Role2);
getRoles(['admin','user'])

//ARRAY:
const number = [1,2,3,4,5];
console.log(...number);

//USES CASES
const evenNumber = [2,4,6,8];
const evNumber = evenNumber;
console.log(evNumber,evenNumber)
evNumber[0] = 10;
console.log(evNumber,evenNumber)

//SHALLOW COPY USING SPREAD OPERATOR
const oddNumber = [1,3,5,7];
const odNO = [...oddNumber];
console.log(odNO,oddNumber);
odNO[0]=19;
console.log(odNO,oddNumber);

//concat;
const frontend = ['HTML','CSS'];
const backend = ['NODE','express'];
const mernSTACK=[...frontend,...backend];
console.log(mernSTACK);
const updatedFrontend = ['FIGMA',...frontend,'Reactjs'];
console.log(updatedFrontend);

const products = ['AC','TV','FRIGE','MOBILE'];
const[a,...rest]=products;
console.log(a,rest)

//USE THE SPREAD OPERATOR FOR OBJECT FOR SIMILAR USE CASES: POINT TO NOTE if you are merging two object use similar properties on both the subject then notice which property replace which one:
// Example: Merging objects with spread operator
const obj1 = { name: 'Alice', age: 25, city: 'Delhi' };
const obj2 = { age: 30, city: 'Mumbai', country: 'India' };
const mergedObj = { ...obj1, ...obj2 };
console.log(mergedObj); 
const mergedObjReverse = { ...obj2, ...obj1 };
console.log(mergedObjReverse); 

//update a key value using spread:
const car = {
    brand: 'HYUNDAI',
    color: 'white'
}
console.log({...car,color:"black"})

function test (a,...rest)
{
    console.log(a,rest);
    rest.forEach((el)=> console.log(el))
}
test(1,2,3,4,5,6)

console.log(Math.floor(4.8));
console.log(Math.ceil(4.8));
console.log(Math.floor((Math.random()*10)+1));

//TIMESTAMP
const TimeStamp = Date.now();
console.log(TimeStamp);
const timeAndDate = new Date(TimeStamp);
console.log(timeAndDate);
console.log(timeAndDate.setMonth(4));
console.log(timeAndDate)

//SCOPES : GLOBAL,BLOCK,FUNCTION SCOPE : 
const lastName = 'test';
if(true){
    console.log(lastName)
}
function test2()
{
    console.log(lastName)
}
test2()

//block
if(true)
{
    const a = 'hello';
    let b = 'hi';
    var c = 'bye';
}
console.log(c)

//FUNCTION SCOPE
function greet()
{
    const firstName = 'test';
    let lastName = 'test2';
var age = 34;
}
greet();
console.log(lastName)