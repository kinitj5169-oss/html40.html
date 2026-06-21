/*let arr = [12, 90, 30, 40, 70, 61, 11, 10, 50];
let reversed = [];
for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
}
console.log(reversed);*/

/*let arr1 = [12,90,30,40,70,61,11,10,50,69,84,39];
let arr2 = [13,91,31,40,72,62,13,14,55,90,79,39];
let result = [];
for (let i = 0; i < arr1.length; i++) {
    if (!arr2.includes(arr1[i])) {
        result.push(arr1[i]);
    }}
console.log(result);*/

/*let st = "Ashutosh Parashar";
let n = st.length;
for (let i=0;i<n;i++) {
    console.log(st[i] + "character present at"+i+"index and " (i-n)+" index");
    }*/

/*let st = "Samayak Computer Classes";
let count = 0;
for (let i = 0; i < st.length; i++) {
    if (st[i] === 'a') {
        console.log("a found at index:", i);
        count++;
    }}
console.log("Total occurrences of 'a':", count);*/

/*let st = "abababcdcdcdefcdcdabab";
let newStr = "";
let countA = 0;
let countD = 0;
for (let i = 0; i < st.length; i++) {
    if (st[i] == 'a') {
        newStr += 'e';
        countA++;
    } 
    else if (st[i] == 'd') {
        newStr += 'f';
        countD++;
    } 
    else {
        newStr += st[i];
    }}
console.log("Original String:", st);
console.log("New String:", newStr);
console.log("Total count of a:", countA);
console.log("Total count of d:", countD);*/

/*let arr = ['A', 'B', 'T', 'i', 'O', 'u', 'P', 'q', 'r', 'I', 'a'];
let consonants = [];
let upperCaseConsonants = [];
let lowerCaseConsonants = [];
for (let i = 0; i < arr.length; i++) {
    let ch = arr[i];
    if (
        ch >= 'A' && ch <= 'Z' &&
        ch !== 'A' &&
        ch !== 'E' &&
        ch !== 'I' &&
        ch !== 'O' &&
        ch !== 'U'){
        consonants.push(ch);
        upperCaseConsonants.push(ch);
    }
    else if (
        ch >= 'a' && ch <= 'z' &&
        ch !== 'a' &&
        ch !== 'e' &&
        ch !== 'i' &&
        ch !== 'o' &&
        ch !== 'u'){
        consonants.push(ch);
        lowerCaseConsonants.push(ch);}}
console.log("Original Array:", arr);
console.log("All Consonants:", consonants);
console.log("Uppercase Consonants:", upperCaseConsonants);
console.log("Lowercase Consonants:", lowerCaseConsonants);*/

//Q.8 Ek shop me chocolates milti hain:
//₹5 = 1 chocolate
//₹10 = 2 chocolates
//₹20 = 4 chocolates
//Ek array diya gaya hai  let arr = [5,5,10,5,5,20,5,10,5];?
/*let arr = [5,5,10,5,5,20,5,10,5];
let chocolates = 0;
for(let i = 0; i < arr.length; i++) {
    if(arr[i] == 5) {
        chocolates += 1;}
    else if(arr[i] == 10) {
        chocolates += 2;}
    else if(arr[i] == 20) {
        chocolates += 4;}}
console.log("Total chocolates = " + chocolates);*/

