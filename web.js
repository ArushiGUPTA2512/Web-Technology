// var x = 10;
// console.log("Test", x);

let x= 12;
{
    let x=13;
}
console.log("x =", x);

const pi = 3.14
console.log("PI = ", pi);

const arr = [10,20,30]
arr.push(40)
arr[4]= 50;
console.log(arr);

// var user = "admin";
// function showUser(){
//     console.log("user from file1 ", user)
// }
// showUser();

//------------------------------------------------------------------------------------------------------------

(function tAbhi(){
    console.log("IIFE")
})();

let show1 = function(){
    console.log("Anonymous function")
}

//Single Line anonymous
let show2 = ()=>console.log("Arrow....")
let add = (a,b)=> a+b;

//Multiple line anonymous
let sum = (a,b=50) => {
    let result = 0;
    result = a+b;
    return result;
}

show1()
show2()
console.log(add(10,20))
console.log(add(10,40))
console.log(sum(45))

let aru = ()=>({Name: "Test"})
console.log(aru())

class Student {
    constructor(name, marks){
        this.name = name;
        this.marks = marks;
    }
}

const s1 = new Student("Aryan", 85);
const s2 = new Student("Riya", 92);
const s3 = new Student("Kabir", 78);
const s4 = new Student("Neha", 79);
const s5 = new Student("Ravi", 50);
const s6 = new Student("Abhi", 66);

const students = [s1, s2, s3, s4, s5, s6];
students.sort((a, b) => b.marks - a.marks);

// 4th highest → index 3
const fourthHighest = students[3];

console.log("4th highest student:", fourthHighest.name);
console.log("Marks:", fourthHighest.marks);

//WAP in JS to find odd/even
/*function OE(){
    let x = 10;
    if(x%2 ==0)
        console.log("Even");
    else
        console.log("Odd");
}
OE()*/

const OE = () => {
    let x = 10;
    if (x % 2 === 0)
        console.log("Even");
    else
        console.log("Odd");
};

OE();

// WAP in JS to find the greater between two number
/*const greater = (a,b) => {
    let max = (a>b)? a:b;
    console.log(max + " is greatest");
};
greater(10,20);

// WAP in JS to find the greater between three number
const greatest = (a, b, c) => {
    let max = (a>b)? ((a>c)?a:c): ((b>c? b:c)); 
    console.log(max + " is greatest");
};
greatest(10, 25, 15);*/

// WAP to male a simple calculator
/*const calculator = (a, b, op) => {
    switch (op) {
        case '+':
            console.log("Addition =", a + b);
            break;
        case '-':
            console.log("Subtraction =", a - b);
            break;
        case '*':
            console.log("Multiplication =", a * b);
            break;
        case '/':
            console.log("Division =", a / b);
            break;
        default:
            console.log("Invalid operator");
    }
};

// Function call
calculator(10, 5, '+');
calculator(10, 5, '-');
calculator(10, 5, '*');
calculator(10, 5, '/');*/


/*const user = {
    name: "Abhishek",
    age: 40,
    welcome: function()
    {
        console.log(`${this.name}, welcome to ES6`)
        console.log(this)
    }
};
user.welcome()
user.name = "Test"
user.welcome()
console.log(this.name)*/

const user = {
    name: "Arushi",
    date: "5-3-26",
    salary: 600000,
    welcome: function()
    {
        console.log(`${this.name}, welcome to Office`)
        console.log(this)
    }
};
user.welcome()
user.name = "Aditi"
user.welcome()
console.log(this.name)

/*function outer(){
    let x = 10;
    function inner(){
        console.log("inner:", x);
    }
    inner();
    console.log("outer:", x);
}
outer();*/

/*let a=5;
function outer(){
    let b= 10;
    function inner(){
        let c=15;
        console.log(a, b, c);
    }
    inner();
}
outer();*/

/*let abc = {
    name: "Abhishek",
    outer: function()
    {
        console.log("here in log", this.name),
        function inner()
        {
            console.log("in inner", this.name)
        }
        inner();
    }
}
abc.outer()*/

//-----LEXICAL USING ARROW
let abc={
    name :"Arushi",
    outer: function()
    {
        console.log("Here in log", this.name),
        inner = ()=>{
            console.log("in inner", this.name)
        }
        inner();
    }
}
abc.outer()

//------------Destructuring of array----
/*let numbers = [10, 20, 30];
let [a, b, c] = numbers;
console.log("a = ",a);
console.log(b);
console.log(c);*/

// EXTRA ARRAY VALUES ARE IGNORED
let values = [1, 2, 3]
let [g,y] = values;
console.log("g:", g);
console.log("y: ",y);

//----------------------REST OPERATOR---------------------------------
const ar = [10,20,30]
const[a,b,c,d] = ar
const[x1,...y1] = ar
console.log(a,b,c,d)
console.log(y1)

// Object clone == to learn about the changing values in object
let myObj={
    name : "Arushi",
    age: 19,
    key: "XYZ"
}
 let duplicate = {...myObj, key: "SBC"}; //Default values
 let duplicates = {...myObj.name};
duplicate['Address'] = "GZB"
console.log("myObj: ",myObj)
console.log("duplicate: ", duplicate)
console.log("duplicates: ", duplicates)

let myObj1={
    name : "Arushi",
    age: 19,
    key: "XYZ"
}
myObj1.name = "Abhishek";
let {name, age:CurrentAge}= myObj1;
console.log(name)
console.log(CurrentAge)


/* function bakeCake()
{
    console.log("1. Baking Cake");
    setTimeout(() =>{
        let flag = true;
        if(flag)
            myResolve("2. Cake is ready");
        else
            myReject("3. Cake is burnt")
    }, 2000)
}
bakeCake(() =>{
    console.log("3. Now I can eat the cake")
})
 */ 

// WAP to check whether you can go to Kashmir or not if petrol is 100L otherwise no using PROMISE
function checkKashmirTrip(petrol) {
    return new Promise((resolve, reject) => {
        if (petrol >= 100) {
            resolve("You can go to Kashmir 🏔️");
        } else {
            reject("You cannot go to Kashmir ⛽ Petrol is not enough");
        }
    });
}

// Example usage
let petrol = 100;

checkKashmirTrip(petrol)
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });
