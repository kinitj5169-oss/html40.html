// let obj={
//     id:123,
//     fname:"Sam",
//     lname:"cam",
//     getData:function(){
//         let age=23;
//         console.log(`my name is ${obj.fname} ${obj.lname} and my age ${age}`)
//     }

// }
// console.log(obj)
// console.log(obj.id)
// console.log(obj.fname)
// console.log(obj.getData())


// nested object :- 
// let obj={
//     id:123,
//     fname:"Sam",
//     lname:{
//         llname:"cam",
//         data1:function(){
//             let salary=34500;
//             console.log(`my name is ${obj.fname} ${obj.lname.llname} and my salary is ${salary} `)
//         }
//     },
//     getData:function(){
//         let age=23;
//         console.log(`my name is ${obj.fname} ${obj.lname.llname} and my age ${age}`)
//     }

// }
// console.log(obj)

// console.log(obj.fname)
// console.log(obj.lname.data1())
// console.log(obj.getData())

// console.log(this)

// let ffname="lkj"
// function name(){
//     let fname="fgb"
//     console.log(this)
//     console.log(this.ffname)

// }
// name()

// let obj={
//     id:123,
//     fname:"Sam",
//     lname:"cam",
//     getData:function(){
//         let age=23;
//         console.log(`my name is ${this.fname} ${this.lname} and my age ${age}`)
//     }

// }
// console.log(obj)
// console.log(obj.id)
// console.log(obj.fname)
// console.log(obj.getData())




// let obj={
//     id:123,
//     fname:"Sam",
//     lname:{
//         llname:"cam",
//         data1:function(){
//             let salary=34500;
//             console.log(`my name is ${obj.fname} ${obj.lname.llname} and my salary is ${salary} `)
//         }
//     },
//     getData:function(){
//         let age=23;
//         console.log(`my name is ${this.fname} ${this.lname.llname} and my age ${age}`)
//     }

// }
// console.log(obj)

// console.log(obj.fname)
// console.log(obj.lname.data1())
// console.log(obj.getData())

/*const obj = {
    str1: "ASHUTOSH",
    str2: "PARASHAR"
};
let result = "";
let i = 0;
while (obj.str1[i] || obj.str2[i]) {
    if (obj.str1[i]) {
        result += obj.str1[i];}
    if (obj.str2[i]) {
        result += obj.str2[i];}
    i++;
}
console.log(result);*/


// Array Destructing  :-   

// let arr=["xyz",23,500]
// let fname=arr[0]
// let age=arr[1]
// let salary=arr[2]
// console.log(fname,age,salary)

// let [fname,age,salary]=arr
// console.log(fname,age,salary)


// object Destructing

// let obj={fname:"xyz",age:23,salary:900}
// // let fname=obj.fname
// // let age=obj.age
// // let salary=obj.salary
// // console.log(fname,age,salary)


// let {fname,age,salary}=obj
// console.log(fname,age,salary)

// dynamic property on object

// let obj={fname:"sam",
//     lname:"cam",
//     23:"is my age"
// }
// console.log(obj)

// let obj={fname:"sam",
//     lname:"cam",
//     [23+2]:"is my age"
// }
// console.log(obj)


// spread operator

// let mycolors=['red','blue','green','yellow']
// let colors=[...mycolors,'pink','white','black','darkgray']
// console.log(colors)
