// All these things allow in js

// Both are string
// let name = shubham
// name = Ideon

// Number 

// name = 1157

// but in ts this is not valid  in ts

let num: number
num = 1157

num = 17

// num = "shubham" It show erro beacuse type is alredy defiend

let Name: string = "shubhm"
// console.log(Name)

let isOnline: boolean = true
isOnline = false
// isOnline = 1 it show error

let arr: number[] = [10, 20, 30, 40]
// console.log(arr)

let arrOfString: string[] = ["shubham", "yadav"]
// console.log(arrOfString)

//Tuple -> strict array (immutable)

let tuple: [boolean, number, string] = [true, 1157, "shubham"]
// console.log(tuple)


//Any -> it can change it's type like js

let x: any
x = "shubahm"
// console.log(x)
x = 17
// console.log(x)
x = true
// console.log(x)
x = [12, 45, 29]
// console.log(x)


// function

function sh(a: number, b: number) {
    return a + b
}

// console.log(sh(2,8))


function shu(a: number, b: string) {
    // returning object(dictonary)
    return {
        "number": a,
        "text": b
    }

}
let ans = shu(17, "shubahm");
// console.log(ans.text)
// console.log(ans["text"]);

//Function return type

function sum(a: number, b: number): number {
    return a + b
}

const s = sum(9, 7)
// const s:number = sum(9,7)

// console.log(s)


//No error no return 
// function no(a:number):void{

// }


// It show error 
// function no(a:number):number{

// }

//By default value(seting default value)
function give(a: number, b: string = "shubahm") {
    return {
        "num": a,
        "name": b
    }

}

// console.log(give(7).name)
// console.log(give(7,"IdeOn").name)



//Type infrance(ts khud apan aap type samsaz lagi)

// let b Its type any


let a = 19

// a = "shubham" it show erro beacue a assuming the type of a is number


//Type aliaes(khud ka type define karna: custome type)

type myType = number | string// my myType may be number or string

let l: myType = 12
l = "shubahm"// Now it is valid

// Giving value(only 3 values are allowed)
type status = "success" | "error" | "pending"

let progress: status = "success"
progress = "pending"
// progress = "noNo"  Now it show error


//Object in ts(declaring type in object)


type user = {
    nane: string,
    age: number

}

let myObj = {
    name: "shubham",
    age: 18
}

// let e:user = 11 It show error

// let e :user={
//     name:"aarohi",
//     age:18
// }


// Making optional feild by- ?

type mathFun = (a: number, b: number) => number;


const add: mathFun = (a, b) => {
    return a + b;
};


//interface(only for object)

// interface entry {
//     id: number
//     name: string,
//     phoneNumber?: number,
//     email: string
// }

// let account: entry = {
//     id: 2,
//     name: "aarohi",
//     email: "aarohi@gmail.com"
// }



// Combaining type

// type p = {name:string}
// type q = {age:number}
// type pq = p & q

// let c :pq ={
//     name:"aayu",
//     age:17
// }


//Combining interfaces

interface p { name: string }
interface q extends p { age: number }


let k: q = {
    name: "aayu",
    age: 17
}


//Genreics -when we call then we deside type
function hello<T>(a:T,b:T):T{
    return a
}

//const Ans = hello(11,19)// Now type of T  become = number
// const Ans = hello("shubham","yadav") //Now typw of T become string

// let Ans  = hello<boolean>(true,false)


interface entry <T>{
    id: number
    name: string,
    phoneNumber?: number,
    email: T
}
