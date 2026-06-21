/*let num=6;
let i=1;
let sum=0;
let result= "";
while (i<num) {
    if (num%i==0){
        sum+=i;
        if(result==""){
            result=i;
        }else{
            result=result+"+"+i;
        }}
    i++;}
if (sum==num){
    console.log(result+"="+num+"(Perfect Number)");
}else{
    console.log(result+"="+sum+"(Not a Perfect Number)");
}*/

/*const prompt = require("prompt-sync")();
let num = parseInt(prompt("Enter a number: "));
console.log("You entered: " + num);
let check = num + 1;
let i = 1;
let found = false;
while (i * i <= check) {
    if (i * i == check) {
        console.log("Perfect square hai");
        console.log("Square root = " + i);
        found = true;
        break;
    }
    i++;
}
if (!found) {
    console.log("Perfect square nahi hai");
}*/

/*let num=1;
while (num<=500){
    let sum=0;
    let i=1;
    while(i<num){
        if (num%i==0){
            sum+=i;
        }
        i++;
    }
    if (sum==num && num!==0){
        console.log(num);
    }
    num++;
}*/

/*let num = 469;
let max = 0;
let min = 9;
while (num > 0) {
    let digit = num % 10;
    if (digit > max) {
        max = digit;
    }
    if (digit < min) {
        min = digit;
    }
    num = parseInt(num / 10); 
}
console.log("Max =", max);
console.log("Min =", min);*/

/*function reverseNumber() {
    const prompt = require("prompt-sync")(); 
    let n = parseInt(prompt("Enter a number: "));
    let rev = 0;
    let temp = n;
    while (temp !== 0) {
        rev = rev * 10 + (temp % 10);
        temp = parseInt(temp / 10); 
    }
    console.log("Reversed number:", rev);
reverseNumber();}*/

/*function checkPalindrome() {
    const prompt = require("prompt-sync")();
    let n = parseInt(prompt("Enter a number: "));
    let temp = n;
    let rev = 0;
    while (temp !== 0) {
        rev = rev * 10 + (temp % 10);
        temp = parseInt(temp / 10); 
    }
    if (rev==n){
        console.log(n + " is a Palindrome number.");
    } else {
        console.log(n + " is Not a Palindrome number.");
    }
checkPalindrome();}*/

/*function fibonacci() {
    const prompt = require("prompt-sync")();
    let n = parseInt(prompt("Enter number of terms: "));
    let a = 0, b = 1;
    let i = 1;
    console.log("Fibonacci Series:");
    while (i <= n) {
        console.log(a);
        let next = a + b;
        a = b;
        b = next;
        i++;
    }}
fibonacci();*/

