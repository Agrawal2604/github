let firstName ='test';
//variable shadowing
function greet(){
    let firstName = 'test1';
    console.log(firstName)
}
greet();


//NOTE WINDOW OBJECT :
//alert('hello')
var course = 'mern' //all the variables declared with the var keyword automatically becomes the part of the window object(we also call variable declared with var => global variables)
let product = 'phone'
console.log(window) //not a js part it comes with browser


//NOTE THIS KEYWORD :

//NOTE GLOBAL SCOPE ;
console.log(this.course)//point to window object

//NOTE FUNCTION
function test(){
    console.log(this)

}
test();

//NOTE IN THE OJECT 
// NOTE POINTS TO THE OBJECT ITSELF
    const car = {
        brand : "honda",
        color : "white",
        getDetails : function(){         //getDetails : () => {
        console.log(this)                // console.log(this.course) }
        }
    }
    car.getDetails();


 //NOTE HOISTING :

//lifting the function declaration and variable to the top of the scope ;

//it will create a key value pair in the window object ;
 console.log(b);
 var b;

 test2()
 function test2(){
    console.log('test2 is running')
 }
 

// console.log(c) //tdz start from here
 let c = 4; //tdz end here
 console.log(c)

 //NOTE DOM(DOCUMENT OBJECT MODEL)
 console.log(document)//complete html file
console.log(document.body)

 //NOTE SELECT
 //NOTE 5 METHODS
 //NOTE document.getElementsByTagName() ;
 //NOTE returns an htmlcollection it looks like an array but its originally not an array
 const heading = document.getElementsByTagName('h1');
 console.log(heading[0]);
 console.log(heading[1]);
 console.log(heading);

 //return htmlcollection
 const para = document.getElementsByClassName('para');
 console.log(para);

const newParaUsingQuerySelectAll = document.querySelectorAll('.para')
console.log(newParaUsingQuerySelectAll);
newParaUsingQuerySelectAll.forEach((el)=>{
    console.log(el)
})

//READING THE CONTENT AND UPDATE:
console.log(document.body.textContent)
console.log(document.body.innerText)
console.log(document.body.innerHTML)

const container = document.getElementById('container');
console.log(container)
console.log(container.textContent)
console.log(container.innerText)
console.log(container.innerHTML)
container.innerHTML = `<span>hello</span>`

//UPDATE HREF
const anchorLink = document.getElementById('link');
console.dir(anchorLink)
//anchorLink.href ='https://www.hotstar.com/in/explore?search_query=horror'
//anchorLink.innerText='HOTSTAR'
