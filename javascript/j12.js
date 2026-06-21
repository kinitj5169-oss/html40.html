/*function checkAnagram(str1, str2) {
    str1 = str1.replace(/s/g).toLowerCase();
    str2 = str2.replace(/s/g).toLowerCase();
    if (str1.length !== str2.length) {
        return ("Not Anagram");
    }
    let alphabet = ("abcdefghijklmnopqrstuvwxyz");
    let count = new Array(26).fill(0);
    for (let i = 0; i < str1.length; i++) {
        let index1 = alphabet.indexOf(str1[i]);
        let index2 = alphabet.indexOf(str2[i]);
        count[index1]++;
        count[index2]--;}
    for (let i = 0; i < 26; i++) {
        if (count[i] !== 0) {
            return ("Not Anagram");
        }}
    return ("Anagram");
}
console.log(checkAnagram("listen", "silent"));*/

/*function checkPalindrome(arr) {
    let result = [];
    let j = 0; 
    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];
        let original = num;
        let reverse = 0;
        while (num > 0) {
            let digit = num % 10;
            reverse = reverse * 10 + digit;
            num = (num - digit) / 10;
        }
        if (original == reverse) {
            result[j] = original; 
            j++;
        }}
    return result;
}
let l1 = [19, 14, 121, 16, 102, 202, 124, 192, 11];
let output = checkPalindrome(l1);
console.log("Palindrome numbers:", output);*/

/*let votes = { A: 0, B: 0, C: 0 };
let usedIds = {};
function vote(id, choice, count) {
    if (usedIds[id]) {
        return "ID already used";
    }
    if (choice !== "A" && choice !== "B" && choice !== "C") {
        return "Invalid candidate";
    }
    votes[choice] += count;
    usedIds[id] = true;
    return "Vote given to " + choice +
           "\nCurrent Votes: A=" + votes.A +", B=" + votes.B +", C=" + votes.C;}
console.log("Initial Votes: A=" + votes.A + ", B=" + votes.B + ", C=" + votes.C);
console.log(vote(101, "A", 2));
console.log(vote(102, "B", 1));
console.log(vote(103, "C", 3));                         
console.log(vote(101, "A", 1));*/

/*const prompt = require("prompt-sync")();
// let A = 0, B = 0, C = 0;
// let voters = Number(prompt("How many users will vote? "));
// for (let i = 1; i <= voters; i++) {
//     let choice = prompt("User " + i + ", vote (A/B/C): ").toUpperCase();
//     if (choice=="A") A++;
//     else if (choice=="B") B++;
//     else if (choice=="C") C++;
//     else console.log("Invalid vote, skipped");
// }
// console.log("\nFinal Results:");
// console.log("A = " + A + ", B = " + B + ", C = " + C);*/




