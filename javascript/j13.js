/*function swap(a, b) {
    a = a + b;
    b = a - b;
    a = a - b;
    return [a, b];
}
let result = swap(5, 10);
console.log("After swap:");
console.log("a =", result[0]);
console.log("b =", result[1]);*/

/*const prompt = require("prompt-sync")();
function isPalindrome(str) {
    let reversed = str.split('').reverse().join('');
    return str==reversed;
}
let word = prompt("Enter a word: ");
if (isPalindrome(word)) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}*/

/*function fibonacci(n) {
    let a = 0, b = 1;
    console.log("Fibonacci series:");
    for (let i = 0; i < n; i++) {
        console.log(a);
        let next = a + b;
        a = b;
        b = next;
    }}
fibonacci(7);*/

/*function sortArray(arr) {
    arr.sort((a, b) => a - b);
    console.log("Sorted array:", arr);
}
sortArray([5, 2, 9, 1, 3]);*/

/*function findDuplicates(arr) {
    let seen = {};
    let duplicates = [];
    for (let i = 0; i < arr.length; i++) {
        if (seen[arr[i]]) {
            if (!duplicates.includes(arr[i])) {
                duplicates.push(arr[i]);
            }
        } else {
            seen[arr[i]] = true;
        }}
    console.log("Duplicates:", duplicates);
}
findDuplicates([1, 2, 3, 2, 4, 5, 1]);*/

/*function removeDuplicates(arr) {
    let unique = [...new Set(arr)];
    console.log("Without duplicates:", unique);
}
removeDuplicates([1, 2, 2, 3, 4, 4, 5]);*/

/*function countWords(sentence) {
    let words = sentence.trim().split(/\s+/);
    console.log("Word count:", words.length);
}
countWords("Hello world this is JavaScript");*/

/*function celsiusToFahrenheit(c) {
    let f = (c * 9/5) + 32;
    console.log("Fahrenheit:", f);
}
celsiusToFahrenheit(25);*/

/*function findLargest(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }}
    console.log("Largest element:", max);
}
findLargest([10, 45, 2, 99, 23]);*/

/*function mergeArrays(arr1, arr2) {
    let merged = arr1.concat(arr2);
    console.log("Merged array:", merged);
}
mergeArrays([1, 2, 3], [4, 5, 6]);*/