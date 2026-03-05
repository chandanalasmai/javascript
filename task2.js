// SECTION 1
//1
console.log(25+4);
console.log(25-4);
console.log(25*4);
console.log(25/4);
//2
console.log(100%30);
//3
console.log(7**2);
//4
console.log(2**5);
//5
let a1=50
console.log(a1/5);
//6
console.log(45%6);
//7
console.log(0.5*8);
//8
console.log(75-200);
//9
console.log(10+20+30);
//10
console.log(9%2);

//SECTION 2

let a=5
console.log(a++);
console.log(a);

let b=5
console.log(++b);
console.log(b);

let c1=10
let c2=c1++
console.log(c1,c2);

let d1=10
let d2=++d1
console.log(d1,d2);

let e1=1
let e2=e1++ + e1++
console.log(e1,e2);

let f1=11
let f2=++f1 + ++f1
console.log(f1,f2);

let g=3
g=g++
console.log(g);

let h=3
h=++h
console.log(h);

let i=5
let i1=--i
console.log(i,i1);

let j=5
let j1=j--
console.log(j,j1);

let k=2
let k1=k++ + ++k + k++
console.log(k,k1);

let l=4
let l1=--l + l-- + --l
console.log(l,l1);

let m=1
let m1=++m + m++ + ++m
console.log(m,m1);

let n=5
let n1=n++ + n++ + k++
console.log(n,n1);

let x=10
x = x++
console.log(x);

//SECTION 3

num1=10
num2=5
console.log(num1+=num2);

num3=20
num4=8
console.log(num3-=num4);

num5=7
num6=3
console.log(num5*=num6);

num7=40
num8=5
console.log(num7/=num8);

num9=25
num10=4
console.log(num1%=num2);

let number1=5
number1+=3
number1*=2
console.log(number1);

let number2=10
number2-=2
number2/=4
console.log(number2);

let number3=8
number3%=3
console.log(number3);

let number4=6
number4+=number4
console.log(number4);

let number5=2
number5*=number5+=3
console.log(number5);

//SECTION 4

console.log(5=="5");
console.log(5==="5");
console.log(0==false);
console.log(0===false);
console.log(null==undefined);
console.log(null===undefined);
console.log("10">5);
console.log("2">"10");
console.log(true==1);
console.log(true===1);

//SECTION 5
console.log(true && false);
console.log(true || false);
console.log(false && false);
console.log(!true);
console.log(!(5>2));
console.log(5>3 && 10>5);
console.log(5>3 && 10<5);
console.log(5<3 || 10<5);
console.log(5<3 || 10>5);
console.log((5>2 && 3>1) || (10<2));

//SECTION 6
//1
let age = prompt("Enter your age:") 
let result = (age >= 18) ? "Adult" : "Minor"
console.log(result);
//2
let marks = prompt("Enter your marks:")
let tmarks = (marks >= 50) ? "pass" : "fail"
console.log(tmarks);
//3
let number = prompt("Enter your number:")
let numbertype = (number % 2==0) ? "even" : "odd"
console.log(numbertype);

//4
let exammarks = prompt("Enter your exammarks:");
let grade = (marks >= 90) ? "A" : (marks >= 75) ? "B" :(marks >= 50) ? "C" :"Fail";
console.log("Grade:", grade);

//5
let value = Number(prompt("Enter a number:"));
let valuetype = (value > 0)  ? "Positive" 
    : (value < 0) ? "Negative" 
    : "Zero";
console.log(valuetype);

//SECTION 7
//1
let y = "hello" + "world";
console.log(y);

//2
let firstName = "Chandana";
let lastName = "Lasmai";
let fullName = firstName + " " + lastName;
console.log(fullName);

//3
let fName = "Chandana";
let lName = "Lasmai";

let f_Name = (`${firstName} ${lastName}`);

console.log(f_Name);s

//4
console.log("10" + 5);
//5
console.log(5 + "10");

//SECTION 8
console.log(typeof("5"+2));
console.log(typeof("5"-2));
console.log(typeof("5"*2));
console.log(typeof(true+2));
console.log(typeof(false + "1"));

//SECTION 9
console.log(typeof(Number("123")));
console.log(typeof(Number("abc")));
console.log(typeof(Number(true)));



