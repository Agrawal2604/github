// Nested switch case for country and state selection
function getRegionInfo(country, state) {
    switch (country) {
        case 'USA':
            switch (state) {
                case 'California':
                    return 'West Coast';
                case 'New York':
                    return 'East Coast';
                default:
                    return 'Other state in USA';
            }
        case 'India':
            switch (state) {
                case 'Maharashtra':
                    return 'Western India';
                case 'West Bengal':
                    return 'Eastern India';
                default:
                    return 'Other state in India';
            }
        default:
            return 'Country not listed';
    }
}
function getRegionInfo(country, state) {
    switch (country) {
        case 'USA':
            switch (state) {
                case 'California':
                    return 'West Coast';
                case 'New York':
                    return 'East Coast';
                default:
                    return 'Other state in USA';
            }
        case 'India':
            switch (state) {
                case 'Maharashtra':
                    return 'Western India';
                case 'West Bengal':
                    return 'Eastern India';
                default:
                    return 'Other state in India';
            }
        default:
            return 'Country not listed';
    }
}
  //FOR LOOP:
for(let i=0;i<10;i++){
 console.log(i);
}
//TRAVSERAL ARRAY :
const arr = [1,2,3,4,5,6];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}
//FIND THE SUM OF ELEMENTS IN AN array
let sum = 0;
for(let i=0;i<arr.length;i++){
    sum += arr[i];
}
console.log("Sum:", sum);
//FIND THE MAXIMUM NUMBER IN AN ARRAY
let max = arr[0];
for(let i=1;i<arr.length;i++){
    if(arr[i] > max){
        max = arr[i];
    }
}
console.log("Max:", max);
//CREATE A FUNCTION TO COUNT AN ELEMENT OCCURANCE IN AN ARRAY countOCCURANCE(arr, target)
function countOCCURANCE(arr, target) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            count++;
        }
    }
    return count;
}
console.log(countOCCURANCE([1, 2, 3, 4, 5], 4));
//CREATE A FUNCTION TO PRINT THE TABLE FOR GIVEN NUMBER TILL 10
function printTable(num) {  
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}
console.log(printTable(10));
//CREATE A FUNCTION TO PRINT THE TABLE FOR GIVEN NUMBER TILL 20
function printTable(num) {
    for (let i = 1; i <= 20; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}
console.log(printTable(20));
//REVERSE AN ARRAY USING FOR LOOP
function reverseArray(arr) {
    let reversed = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }
    return reversed;
}
console.log(reverseArray([1, 2, 3, 4, 5]));
//FIND THE INDEX OF THE TARGET ELEMENT FINDINDEX(arr, target)return -1 if not found
function findIndex(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}
console.log(findIndex([1, 2, 3, 4, 5], 3));

//nested loop
for(let i=1;i>5;i++){
    for(let j=1;j<5;j++){
        console.log(`${i} -- ${j}`);
    }
}

function printTable(num = 1,max = 20)
{
    for (let i = 1; i <= max; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}
console.log(printTable(1));

for(let i=1;i<=5;i++){
    let pattern ='';
    for(let j=1;j<=i;j++){
        pattern += '*';
    }
    console.log(pattern);
}

let j=1
do{
    console.log(`j:${j}`)
    j++;
}
while(j<10)

    //FOR OF AND FOR OF:
    const products = ['mobile', 'laptop', 'tablet'];
    for (let product of products) {
        console.log(product);
    }
    for(let i in products)
    {
        console.log(i);
    }

    const car= {
        name: 'Tesla',
        color : 'Red'
    }
    for(let key in car)
    {
        console.log(key);
        console.log(`${key} : ${car[key]}`);
    }
    //ARRAY METHOD___BUILTIN;
    //PUSH(ADD ELEMENTS IN LAST:
    const colors = ['red', 'green'];
    const pushOutput = colors.push('blue');
    console.log(pushOutput);
    
