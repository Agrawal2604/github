//ARRAY METHODS

//SLICE(startINDEX , endINDEX)(to extract the part of an array from startINDEX to endINDEX):
const number = [1,2,3,4,5,6,7,8,9,10];
const slicedOutput = number.slice(2, 5);
console.log(number.slice(1))
console.log(number.slice(-1))
console.log(slicedOutput);
console.log(number);

//SPLICE (INDEX,DELETECOUN,newelement,newelement...)
//ALWAYS MODIFY THE ORIGINAL ARRAY:
const evenNumbers = [2,4,6,8,10,12]
const splicedOutput = evenNumbers.splice(4,0,16);
console.log('returned by splice', splicedOutput)
console.log('original array',evenNumbers);

// in these arr=[2,3,4,5,75,65,4,4,5,6,7,54,4,4] remove all 4 using splice and also modify in original array
const arr = [2,3,4,5,75,65,4,4,5,6,7,54,4,4];
for(let i = 0; i < arr.length; i++) {
    if(arr[i] === 4) {
        arr.splice(i, 1);
        i--;
    }
}
console.log('modified array', arr);

//JOIN CONVERT ARRAY TO STRING
const intro = ['my', 'name', 'is', 'HIMANSHI'];
const joined = intro.join(' - ');
console.log(joined);

//CONCATE concate two array's
const frontend = ['HTML', 'CSS', 'JavaScript'];
const backend = ['Node.js', 'Express', 'MongoDB'];
const output = frontend.concat(backend);
console.log(output);
console.log(frontend,backend);

//indexof ;
console.log(frontend.indexOf('CS'));

//FLAT NESTED ARRAY FLATTEN;
const nestedArray = [1, 2, [3, 4, [5, 6]], 7, 8];
console.log(nestedArray.flat(2));

//HIGH ORDER FUNCTIONS
function sayHi(){
    console.log('hi')
}
function greet(callback)
{
    console.log('callback fn sayHI',callback)
callback();
}
greet(sayHi);

//for each
const odd=[1,3,5,7,9];
const forEachOutput = odd.forEach((el) => {
    console.log(el);
});

//MAP***
const nm = [2,4,6,8,10];
const mappedOutput = nm.map((el) => {
    return el * 2;
});
console.log(mappedOutput);

//FILLTER
const product = [{name:'FRIDGE',category:'ELECTRONICS'},
    {name:'iPHONE',category:'mobile'},
    {name:'S24 ultra',category:'mobile'},
];
const filteredOutput = product.filter(el => el.category === 'mobile');
console.log(filteredOutput);
const findOutput = product.find(el => el.category === 'mobile')
console.log(findOutput)
 
//FINDINDEX:
const oddNumber = [3,5,7,9];
const findIndexOutput = oddNumber.findIndex((el) => {
    return el>5;
})
console.log(findIndexOutput)

//REDUCE(REDUCE A ARRAY INTO SINGLE VALUED):
const arrNUM = [1,2,3,4,5,6];
const reduceOutput = arrNUM.reduce((acc,el)=>{
    console.log(acc,'iterating el',el)
    return acc + el
},0)
console.log(reduceOutput)
