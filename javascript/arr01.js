// let arr=[23,45,68,90,99,89.70,55.20,"str","lsd"]
// console.log(arr)
// console.log(arr[2])
// console.log(arr.length)
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i])
// }
/*

for in loop :-
 for(let variablename in arrayname){
 st;
 }

for of loop :-
 for(let variablename of arrayname){
 st;
 }

 Q. diff b/w for in loop and for of loop ?
*/
// console.log("<--------------- for in loop ------------------->/n/n")
// for(let ele in arr){
//     console.log(ele)
// }
// console.log("<--------------- for of loop ------------------->/n/n")
// for(let ele of arr){
//     console.log(ele)
// }

// forEach(function(ele,index,arr){code})
// console.log("<-----------------  forEach method ---------------->")
// arr.forEach(function(ele,index,arr){
//     console.log(`${ele} element present at ${index} index in an [${arr}] array`)
// })

//push():- add the element at the last of an array
//unshift():- add the element at the begining of an array
//pop():- remove and return the last element of an array
//shift():- remove and return the first element of an array


// let arr=[23,45,68,90,99,89.70,55.20,"str",23,"lsd"]
// arr.push(34)
// console.log(arr)
// arr.push(59,89)
// console.log(arr)
// arr.unshift(31,38)
// console.log(arr)
// console.log(arr.pop())
// console.log(arr.pop())
// console.log(arr.pop())
// console.log(arr)
// console.log(arr.shift())
// console.log(arr.shift())
// console.log(arr)
// // indexof()
// console.log(arr.indexOf(23))
// console.log(arr.lastIndexOf(23))
// console.log(arr.indexOf(13))

// let arr=[]
// console.log(arr)

// let month=['jan','feb','mar','may','jana','july','Aug']
// // splice(index,0/1,ele) :- add,update,delete
// // add
// month.splice(3,0,'apr')
// console.log(month)
// //update
// month.splice(5,1,'june')
// console.log(month)
// //delete
// month.splice(7,1)
// console.log(month)


// map(function(ele,index,arr){code})      filter(function(ele,index,arr){code})     reduce(function(accum,ele,index,arr){code}) :- accum :- point to previous value  , ele :- point to next value

// let arr=[12,9,3,4,7,6,11,10,5]
// let arr1=arr.map((ele)=>{
//     return ele*2
// }).filter((ele)=>{
//     return ele>10
// }).reduce((accum,ele)=>{
//     return accum+ele
// })
// console.log(arr1)

// given an array make a new array which is reverse of given array ? don't use reverse method
// let arr=[12,90,30,40,70,61,11,10,50]
// arr.reverse()
// console.log(arr)
// arr.sort()
// console.log(arr)

// given 2 arrays make a new array which all elements from arr1 but not from arr2

// let arr1=[12,90,30,40,70,61,11,10,50,69,84,39]
// let arr2=[13,91,31,40,72,62,13,14,55,90,79,39]