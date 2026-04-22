//operators(•	Arithmetic Operators: +, -, *, /, % (modulus), ++ (increment), -- (decrement))
/*let a=20;
let b=10;
console.log(a+b);//30
console.log(a-b);//10
console.log(a/b);//2
console.log(a*b);//200
console.log(a%b);//0
console.log(a++);//20
console.log(++a);//22
console.log(a--);//22
console.log(--a);//20
console.log(a);//20 */

//•	Comparison Operators: ==, ===, !=, !==, >, <, >=, <=
/*let a=45;
let b="45";
console.log(a==b);//true
console.log(a===b);//false
console.log(a!=b); //false  
console.log(a!==b); //true
console.log(a>b); //false
console.log(a<b); //false
console.log(a>=b); //true
console.log(a<=b); //true */
//assignment operators: =, +=, -=, *=, /=, %=  
/*let a=10;
a+=5; // a = a + 5
console.log(a);
a-=3; // a = a - 3
console.log(a);
a*=2; // a = a * 2
console.log(a);
a/=4; // a = a / 4
console.log(a);
a%=3; // a = a % 3      
console.log(a);*/
//logical operators: && (AND), || (OR), ! (NOT)
/*let a=24;
let b=30;
console.log(a<20 && b>25);
console.log(a<20 || b>25);
console.log(!(a<20));*/

//concatination operator: + (used to concatenate strings)
/*let str1="Hello";
let str2="World";
let result=str1 + " " + str2;
console.log(result); // Output: Hello World*/
//ternary operator: condition ? expressionIfTrue : expressionIfFalse
/*let age=18;
let message=age>=18 ? "You are an adult." : "You are a minor.";
console.log(message); // Output: You are an adult.*/
//condition:if ,else if...., else ,switch
/*if(condition){
    //code to be executed if condition is true
}else if(condition2){
    //code to be executed if condition2 is true
}else{
    //code to be executed if both condition and condition2 are false
}*/
let age=25;
if(age<18){
    console.log("You are a minor.");
}else{
    console.log("You are an adult.");
}

let x=10;
if(x>0){
    console.log("x is positive.");
}else if(x<0){
    console.log("x is negative.");
}else{
    console.log("x is zero.");
}

let day=3;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day number");
}